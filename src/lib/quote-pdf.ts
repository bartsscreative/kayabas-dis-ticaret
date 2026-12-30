import fontkit from '@pdf-lib/fontkit';
import { PDFDocument, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import { publicPath } from '@/config/public-path';

type Row = readonly [label: string, value: string];
const pageWidth = 595.28;
const pageHeight = 841.89;
const margin = 49;
const lineWidth = pageWidth - 2 * margin;
const ink = rgb(41 / 255, 44 / 255, 48 / 255);
const muted = rgb(81 / 255, 85 / 255, 90 / 255);
const oxide = rgb(158 / 255, 56 / 255, 44 / 255);
const segments = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

async function fontBytes(file: string) {
  const response = await fetch(publicPath(`/fonts/pdf-manrope-${file}.ttf`));
  if (!response.ok) throw new Error('Unable to load the PDF font.');
  return response.arrayBuffer();
}

function splitLines(text: string, width: (value: string) => number) {
  const lines: string[] = [];
  for (const paragraph of text.split(/\r\n|\r|\n/)) {
    let line = '';
    for (const token of paragraph.match(/\S+|\s+/gu) ?? []) {
      if (width(line + token) <= lineWidth) { line += token; continue; }
      if (line.trimEnd()) lines.push(line.trimEnd());
      line = '';
      if (!token.trim()) continue;
      if (width(token) <= lineWidth) { line = token; continue; }
      for (const { segment } of segments.segment(token)) {
        if (line && width(line + segment) > lineWidth) {
          lines.push(line);
          line = '';
        }
        line += segment;
      }
    }
    lines.push(line.trimEnd());
  }
  return lines;
}

export async function createQuotePdf(brand: string, title: string, status: string, rows: readonly Row[]) {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const fontFiles = await Promise.all([fontBytes('latin'), fontBytes('latin-ext')]);
  const fonts = await Promise.all(fontFiles.map((bytes) => pdf.embedFont(bytes, { subset: true, features: { liga: false } })));
  const glyphs = fonts.map((font) => new Set(font.getCharacterSet()));
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  await document.fonts.ready;
  pdf.setTitle(title);
  pdf.setAuthor(brand);

  function runs(text: string) {
    const groups: { text: string; font: PDFFont }[] = [];
    for (const character of text.normalize('NFC')) {
      const index = glyphs.findIndex((set) => set.has(character.codePointAt(0)!));
      if (index === -1) return null;
      const last = groups.at(-1);
      if (last?.font === fonts[index]) last.text += character;
      else groups.push({ text: character, font: fonts[index] });
    }
    return groups;
  }

  function measure(text: string, size: number) {
    const groups = runs(text);
    if (groups) return groups.reduce((width, group) => width + group.font.widthOfTextAtSize(group.text, size), 0);
    if (!ctx) throw new Error('Text rendering is unavailable.');
    ctx.font = `${size}px Manrope, system-ui, sans-serif`;
    return ctx.measureText(text).width;
  }

  async function draw(page: PDFPage, text: string, x: number, y: number, size: number, color = ink) {
    if (!text) return;
    const groups = runs(text);
    if (groups) {
      for (const group of groups) {
        page.drawText(group.text, { x, y, size, color, font: group.font });
        x += group.font.widthOfTextAtSize(group.text, size);
      }
      return;
    }
    // Browser font fallback preserves scripts outside the existing Manrope subsets.
    if (!ctx) throw new Error('Text rendering is unavailable.');
    const width = Math.ceil(measure(text, size)) + 4;
    const height = Math.ceil(size * 1.65);
    canvas.width = width * 3;
    canvas.height = height * 3;
    ctx.scale(3, 3);
    ctx.font = `${size}px Manrope, system-ui, sans-serif`;
    ctx.fillStyle = '#292C30';
    ctx.fillText(text, 1, size + 2);
    const image = await pdf.embedPng(canvas.toDataURL('image/png'));
    page.drawImage(image, { x, y: y - (height - size - 2), width, height });
  }

  async function newPage() {
    const page = pdf.addPage([pageWidth, pageHeight]);
    await draw(page, brand, margin, pageHeight - 54, 12, muted);
    await draw(page, title, margin, pageHeight - 92, 24);
    page.drawLine({ start: { x: margin, y: pageHeight - 106 }, end: { x: pageWidth - margin, y: pageHeight - 106 }, color: oxide, thickness: 1.6 });
    await draw(page, status, margin, pageHeight - 127, 9, muted);
    return page;
  }

  let page = await newPage();
  let y = pageHeight - 160;
  for (const [label, value] of rows) {
    if (y < 100) { page = await newPage(); y = pageHeight - 160; }
    await draw(page, label, margin, y, 9.5, muted);
    y -= 18;
    for (const line of splitLines(value, (text) => measure(text, 11))) {
      if (y < 63) { page = await newPage(); y = pageHeight - 160; }
      await draw(page, line, margin, y, 11);
      y -= 16;
    }
    y -= 13;
  }
  for (const [index, sheet] of pdf.getPages().entries()) {
    await draw(sheet, (index + 1) + ' / ' + pdf.getPageCount(), pageWidth - margin - 24, 32, 9, muted);
  }
  return pdf.save();
}

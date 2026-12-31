"""Render web photographs from the Continental archive without changing the JPEGs."""

import argparse
import csv
import hashlib
import io
from pathlib import Path

from PIL import Image, ImageCms, ImageOps

# Each entry gives the desktop ratio, desktop focal point and mobile focal point.
# All mobile crops use 4:3 for portfolio slots or 8:5 for editorial slots.
CROPS = {
    '01_Hero_Architecture.jpg': ((4, 5), (0.42, 0.50), (0.47, 0.47), (4, 3)),
    '02_Global_Commerce.jpg': ((8, 5), (0.54, 0.56), (0.57, 0.58), (8, 5)),
    '03_Industrial_Products.jpg': ((2, 1), (0.61, 0.57), (0.68, 0.55), (4, 3)),
    '04_Metal_Materials.jpg': ((2, 1), (0.50, 0.49), (0.54, 0.49), (4, 3)),
    '05_Agricultural_Products.jpg': ((2, 1), (0.57, 0.47), (0.58, 0.46), (4, 3)),
    '06_Textile_Products.jpg': ((2, 1), (0.51, 0.52), (0.52, 0.49), (4, 3)),
    '07_Raw_Materials.jpg': ((2, 1), (0.53, 0.47), (0.55, 0.46), (4, 3)),
    '08_Construction_Materials.jpg': ((2, 1), (0.60, 0.58), (0.61, 0.59), (4, 3)),
    '09_Strategic_Sourcing.jpg': ((8, 5), (0.53, 0.64), (0.53, 0.64), (8, 5)),
    '10_Quality_Control.jpg': ((8, 5), (0.56, 0.54), (0.58, 0.51), (8, 5)),
    '11_Business_Partnership.jpg': ((8, 5), (0.50, 0.58), (0.52, 0.57), (8, 5)),
    '12_Trade_Operations.jpg': ((8, 5), (0.53, 0.55), (0.53, 0.55), (8, 5)),
    '13_Contact_Architecture.jpg': ((5, 6), (0.49, 0.52), (0.51, 0.52), (8, 5)),
}


def render(image, width, ratio, focus):
    height = round(width * ratio[1] / ratio[0])
    scale = min(image.width / width, image.height / height)
    crop_width, crop_height = width * scale, height * scale
    left = min(max(image.width * focus[0] - crop_width / 2, 0), image.width - crop_width)
    top = min(max(image.height * focus[1] - crop_height / 2, 0), image.height - crop_height)
    return image.resize(
        (width, height), Image.Resampling.LANCZOS,
        box=(left, top, left + crop_width, top + crop_height),
    )


def save(image, output, stem):
    image.save(output / (stem + '.webp'), quality=83, method=6)
    image.save(output / (stem + '.avif'), quality=67, speed=6)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path)
    args = parser.parse_args()
    archive = args.archive.resolve()
    output = Path(__file__).resolve().parents[1] / 'public/media/continental'
    if archive == output or output in archive.parents:
        raise ValueError('Use a separate source archive')
    with (archive / '_documentation/continental-v2.2-fotograf-envanteri.csv').open(
        encoding='utf-8-sig', newline='',
    ) as inventory:
        records = {row['filename']: row for row in csv.DictReader(inventory)}
    if records.keys() != CROPS.keys():
        raise ValueError('The archive must match the 13 Continental photography slots')
    for filename, entry in records.items():
        data = (archive / filename).read_bytes()
        if hashlib.sha256(data).hexdigest() != entry['sha256']:
            raise ValueError(f'Original checksum mismatch for {filename}')
        with Image.open(io.BytesIO(data)) as source:
            if source.format != 'JPEG' or source.size != (
                int(entry['original_width']), int(entry['original_height'])
            ):
                raise ValueError(f'Original size or format mismatch for {filename}')

    output.mkdir(parents=True, exist_ok=True)
    srgb = ImageCms.createProfile('sRGB')
    for filename, (desktop_ratio, desktop_focus, mobile_focus, mobile_ratio) in CROPS.items():
        stem = Path(filename).stem.lower().replace('_', '-')
        with Image.open(archive / filename) as source:
            image = ImageOps.exif_transpose(source)
            if profile := image.info.get('icc_profile'):
                image = ImageCms.profileToProfile(image, io.BytesIO(profile), srgb, outputMode='RGB')
            else:
                image = image.convert('RGB')
            image.info.clear()
            for device, ratio, focus, widths in (
                ('desktop', desktop_ratio, desktop_focus, (640, 1280)),
                ('mobile', mobile_ratio, mobile_focus, (480, 832)),
            ):
                for width in widths:
                    save(render(image, width, ratio, focus), output, f'{stem}-{device}-{width}')
            if filename == '01_Hero_Architecture.jpg':
                save(render(image, 1200, (16, 9), (0.49, 0.44)), output, stem + '-wide-1200')
            if filename in ('02_Global_Commerce.jpg', '11_Business_Partnership.jpg'):
                save(render(image, 1920, (16, 9), desktop_focus), output, stem + '-wide-1920')
                for width in (480, 832):
                    save(render(image, width, (5, 8), mobile_focus), output, f'{stem}-portrait-{width}')
        print(filename, flush=True)


if __name__ == '__main__':
    main()

import { sourcingSteps } from '@/data/sourcing';
import { local } from '@/i18n/interior';
import type { Locale } from '@/i18n/locales';
import { Icon } from '../icons';

export function SourcingProcess({ locale }: { locale: Locale }) {
  return (
    <ol className="sourcing-process">
      {sourcingSteps.map(({ title, detail }, index) => (
        <li key={title[0]} data-reveal>
          <details name="sourcing-steps" open={index === 0}>
            <summary>
              <span className="process-number" aria-hidden="true">0{index + 1}</span>
              <span>{local(locale, title)}</span>
              <Icon name="plus" />
            </summary>
            <p>{local(locale, detail)}</p>
          </details>
        </li>
      ))}
    </ol>
  );
}

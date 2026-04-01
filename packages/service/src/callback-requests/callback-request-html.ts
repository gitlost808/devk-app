import {
  type CreateCallbackRequestDto,
  ContactTimePreference,
  InsuranceCategory,
} from './dto/create-callback-request.dto';
import { type CallbackRequestLocale } from './callback-request-locale';

const localizedCopy = {
  en: {
    lang: 'en',
    titlePrefix: 'Callback request',
    eyebrow: 'DEVK online callback request',
    title: 'New callback request',
    intro: 'This file is stored for later processing by the phone-based sales team.',
    storedAt: 'Stored at',
    customerStatus: 'Customer status',
    existingCustomer: 'Existing DEVK customer',
    newProspect: 'New prospect',
    coreDetails: 'Core details',
    customerNumber: 'Customer number',
    preferredContactTime: 'Preferred contact time',
    phoneNumber: 'Phone number',
    emailAddress: 'Email address',
    privacyAccepted: 'Privacy policy accepted',
    yes: 'Yes',
    no: 'No',
    personalDetails: 'Personal details',
    firstName: 'First name',
    lastName: 'Last name',
    postalCode: 'Postal code',
    city: 'City',
    profession: 'Profession',
    employer: 'Employer',
    insuranceInterests: 'Insurance interests',
    comment: 'Comment',
    notProvided: 'Not provided',
    contactTimeLabels: {
      [ContactTimePreference.MORNING]: 'Morning (08:00-11:00)',
      [ContactTimePreference.MIDDAY]: 'Midday (11:00-14:00)',
      [ContactTimePreference.AFTERNOON]: 'Afternoon (14:00-17:00)',
      [ContactTimePreference.EVENING]: 'Evening (17:00-20:00)',
      [ContactTimePreference.FLEXIBLE]: 'Flexible',
    },
    insuranceCategoryLabels: {
      [InsuranceCategory.CAR]: 'Car insurance',
      [InsuranceCategory.HOME]: 'Home insurance',
      [InsuranceCategory.LIABILITY]: 'Personal liability',
      [InsuranceCategory.HEALTH]: 'Health insurance',
      [InsuranceCategory.LEGAL]: 'Legal protection',
      [InsuranceCategory.LIFE]: 'Life insurance',
    },
  },
  de: {
    lang: 'de',
    titlePrefix: 'Rückrufanfrage',
    eyebrow: 'DEVK Online-Rückrufanfrage',
    title: 'Neue Rückrufanfrage',
    intro:
      'Diese Datei wurde für die spätere Bearbeitung durch das telefonische Vertriebsteam gespeichert.',
    storedAt: 'Gespeichert am',
    customerStatus: 'Kundenstatus',
    existingCustomer: 'Bestehender DEVK Kunde',
    newProspect: 'Neuer Interessent',
    coreDetails: 'Kerndaten',
    customerNumber: 'Kundennummer',
    preferredContactTime: 'Bevorzugte Kontaktzeit',
    phoneNumber: 'Telefonnummer',
    emailAddress: 'E-Mail-Adresse',
    privacyAccepted: 'Datenschutzerklärung akzeptiert',
    yes: 'Ja',
    no: 'Nein',
    personalDetails: 'Persönliche Daten',
    firstName: 'Vorname',
    lastName: 'Nachname',
    postalCode: 'PLZ',
    city: 'Wohnort',
    profession: 'Beruf',
    employer: 'Arbeitgeber',
    insuranceInterests: 'Versicherungsinteressen',
    comment: 'Kommentar',
    notProvided: 'Nicht angegeben',
    contactTimeLabels: {
      [ContactTimePreference.MORNING]: 'Vormittag (08:00-11:00)',
      [ContactTimePreference.MIDDAY]: 'Mittagszeit (11:00-14:00)',
      [ContactTimePreference.AFTERNOON]: 'Nachmittag (14:00-17:00)',
      [ContactTimePreference.EVENING]: 'Abend (17:00-20:00)',
      [ContactTimePreference.FLEXIBLE]: 'Flexibel',
    },
    insuranceCategoryLabels: {
      [InsuranceCategory.CAR]: 'Kfz-Versicherung',
      [InsuranceCategory.HOME]: 'Hausratversicherung',
      [InsuranceCategory.LIABILITY]: 'Privathaftpflicht',
      [InsuranceCategory.HEALTH]: 'Krankenversicherung',
      [InsuranceCategory.LEGAL]: 'Rechtsschutz',
      [InsuranceCategory.LIFE]: 'Lebensversicherung',
    },
  },
} as const;

type HtmlMeta = {
  fileName: string;
  storedAt: Date;
  locale: CallbackRequestLocale;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderValue(value: string | undefined, emptyLabel: string): string {
  if (!value) {
    return `<span class="empty">${escapeHtml(emptyLabel)}</span>`;
  }

  return escapeHtml(value);
}

function renderList(values: string[]): string {
  return values.map((value) => `<li>${escapeHtml(value)}</li>`).join('');
}

export function buildCallbackRequestHtml(
  dto: CreateCallbackRequestDto,
  meta: HtmlMeta,
): string {
  const copy = localizedCopy[meta.locale];
  const categories = dto.insuranceCategories.map(
    (category) => copy.insuranceCategoryLabels[category],
  );

  return `<!DOCTYPE html>
<html lang="${copy.lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(copy.titlePrefix)} ${escapeHtml(meta.fileName)}</title>
    <style>
      :root {
        color-scheme: light;
        font-family: "Segoe UI", Arial, sans-serif;
      }
      body {
        margin: 0;
        background: #f4f7fb;
        color: #0f172a;
      }
      main {
        max-width: 860px;
        margin: 32px auto;
        padding: 32px;
        background: #ffffff;
        border: 1px solid #dbe4f0;
        border-radius: 24px;
        box-shadow: 0 24px 48px rgba(15, 23, 42, 0.08);
      }
      h1, h2, p {
        margin-top: 0;
      }
      .meta {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 16px;
        margin-bottom: 24px;
      }
      .meta-card,
      .section {
        border: 1px solid #dbe4f0;
        border-radius: 18px;
        padding: 20px;
        background: #fbfdff;
      }
      .section + .section {
        margin-top: 16px;
      }
      dl {
        display: grid;
        grid-template-columns: minmax(180px, 220px) 1fr;
        gap: 12px 16px;
        margin: 0;
      }
      dt {
        font-weight: 700;
      }
      dd {
        margin: 0;
      }
      ul {
        margin: 0;
        padding-left: 20px;
      }
      .eyebrow {
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #475569;
        margin-bottom: 8px;
      }
      .empty {
        color: #64748b;
        font-style: italic;
      }
      @media (max-width: 640px) {
        main {
          margin: 0;
          border-radius: 0;
          padding: 24px;
        }
        dl {
          grid-template-columns: 1fr;
        }
      }
    </style>
  </head>
  <body>
    <main>
      <p class="eyebrow">${escapeHtml(copy.eyebrow)}</p>
      <h1>${escapeHtml(copy.title)}</h1>
      <p>${escapeHtml(copy.intro)}</p>

      <section class="meta">
        <div class="meta-card">
          <p class="eyebrow">${escapeHtml(copy.storedAt)}</p>
          <p>${escapeHtml(meta.storedAt.toISOString())}</p>
        </div>
        <div class="meta-card">
          <p class="eyebrow">${escapeHtml(copy.customerStatus)}</p>
          <p>${dto.isExistingCustomer ? escapeHtml(copy.existingCustomer) : escapeHtml(copy.newProspect)}</p>
        </div>
      </section>

      <section class="section">
        <p class="eyebrow">${escapeHtml(copy.coreDetails)}</p>
        <dl>
          <dt>${escapeHtml(copy.customerNumber)}</dt>
          <dd>${renderValue(dto.customerNumber, copy.notProvided)}</dd>
          <dt>${escapeHtml(copy.preferredContactTime)}</dt>
          <dd>${escapeHtml(copy.contactTimeLabels[dto.preferredContactTime])}</dd>
          <dt>${escapeHtml(copy.phoneNumber)}</dt>
          <dd>${renderValue(dto.phoneNumber, copy.notProvided)}</dd>
          <dt>${escapeHtml(copy.emailAddress)}</dt>
          <dd>${renderValue(dto.email, copy.notProvided)}</dd>
          <dt>${escapeHtml(copy.privacyAccepted)}</dt>
          <dd>${dto.acceptPrivacyPolicy ? escapeHtml(copy.yes) : escapeHtml(copy.no)}</dd>
        </dl>
      </section>

      <section class="section">
        <p class="eyebrow">${escapeHtml(copy.personalDetails)}</p>
        <dl>
          <dt>${escapeHtml(copy.firstName)}</dt>
          <dd>${renderValue(dto.firstName, copy.notProvided)}</dd>
          <dt>${escapeHtml(copy.lastName)}</dt>
          <dd>${renderValue(dto.lastName, copy.notProvided)}</dd>
          <dt>${escapeHtml(copy.postalCode)}</dt>
          <dd>${renderValue(dto.postalCode, copy.notProvided)}</dd>
          <dt>${escapeHtml(copy.city)}</dt>
          <dd>${renderValue(dto.city, copy.notProvided)}</dd>
          <dt>${escapeHtml(copy.profession)}</dt>
          <dd>${renderValue(dto.profession, copy.notProvided)}</dd>
          <dt>${escapeHtml(copy.employer)}</dt>
          <dd>${renderValue(dto.employer, copy.notProvided)}</dd>
        </dl>
      </section>

      <section class="section">
        <p class="eyebrow">${escapeHtml(copy.insuranceInterests)}</p>
        <ul>${renderList(categories)}</ul>
      </section>

      <section class="section">
        <p class="eyebrow">${escapeHtml(copy.comment)}</p>
        <p>${renderValue(dto.comment, copy.notProvided)}</p>
      </section>
    </main>
  </body>
</html>`;
}

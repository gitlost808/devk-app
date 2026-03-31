import {
  type CreateCallbackRequestDto,
  ContactTimePreference,
  InsuranceCategory,
} from './dto/create-callback-request.dto';

const contactTimeLabels: Record<ContactTimePreference, string> = {
  [ContactTimePreference.MORNING]: 'Morning (08:00-11:00)',
  [ContactTimePreference.MIDDAY]: 'Midday (11:00-14:00)',
  [ContactTimePreference.AFTERNOON]: 'Afternoon (14:00-17:00)',
  [ContactTimePreference.EVENING]: 'Evening (17:00-20:00)',
  [ContactTimePreference.FLEXIBLE]: 'Flexible',
};

const insuranceCategoryLabels: Record<InsuranceCategory, string> = {
  [InsuranceCategory.CAR]: 'Car insurance',
  [InsuranceCategory.HOME]: 'Home insurance',
  [InsuranceCategory.LIABILITY]: 'Personal liability',
  [InsuranceCategory.HEALTH]: 'Health insurance',
  [InsuranceCategory.LEGAL]: 'Legal protection',
  [InsuranceCategory.LIFE]: 'Life insurance',
};

type HtmlMeta = {
  fileName: string;
  storedAt: Date;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderValue(value: string | undefined): string {
  if (!value) {
    return '<span class="empty">Not provided</span>';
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
  const categories = dto.insuranceCategories.map(
    (category) => insuranceCategoryLabels[category],
  );

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Callback request ${escapeHtml(meta.fileName)}</title>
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
      <p class="eyebrow">DEVK online callback request</p>
      <h1>New callback request</h1>
      <p>This file is stored for later processing by the phone-based sales team.</p>

      <section class="meta">
        <div class="meta-card">
          <p class="eyebrow">Stored at</p>
          <p>${escapeHtml(meta.storedAt.toISOString())}</p>
        </div>
        <div class="meta-card">
          <p class="eyebrow">Customer status</p>
          <p>${dto.isExistingCustomer ? 'Existing DEVK customer' : 'New prospect'}</p>
        </div>
      </section>

      <section class="section">
        <p class="eyebrow">Core details</p>
        <dl>
          <dt>Customer number</dt>
          <dd>${renderValue(dto.customerNumber)}</dd>
          <dt>Preferred contact time</dt>
          <dd>${escapeHtml(contactTimeLabels[dto.preferredContactTime])}</dd>
          <dt>Email address</dt>
          <dd>${renderValue(dto.email)}</dd>
          <dt>Privacy policy accepted</dt>
          <dd>${dto.acceptPrivacyPolicy ? 'Yes' : 'No'}</dd>
        </dl>
      </section>

      <section class="section">
        <p class="eyebrow">Personal details</p>
        <dl>
          <dt>First name</dt>
          <dd>${renderValue(dto.firstName)}</dd>
          <dt>Last name</dt>
          <dd>${renderValue(dto.lastName)}</dd>
          <dt>Postal code</dt>
          <dd>${renderValue(dto.postalCode)}</dd>
          <dt>City</dt>
          <dd>${renderValue(dto.city)}</dd>
          <dt>Profession</dt>
          <dd>${renderValue(dto.profession)}</dd>
          <dt>Employer</dt>
          <dd>${renderValue(dto.employer)}</dd>
        </dl>
      </section>

      <section class="section">
        <p class="eyebrow">Insurance interests</p>
        <ul>${renderList(categories)}</ul>
      </section>

      <section class="section">
        <p class="eyebrow">Comment</p>
        <p>${renderValue(dto.comment)}</p>
      </section>
    </main>
  </body>
</html>`;
}

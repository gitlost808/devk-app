<template>
  <div class="callback-page d-flex flex-column ga-6">
    <section class="hero">
      <div class="hero-copy">
        <p class="text-overline mb-2 text-white">{{ t('callback.heroEyebrow') }}</p>
        <h1 class="text-h3 font-weight-bold text-white">{{ t('callback.heroTitle') }}</h1>
        <p class="text-body-1 text-blue-grey-lighten-4 mt-3">
          {{ t('callback.heroBody') }}
        </p>
        <div class="hero-highlights mt-6">
          <div class="hero-chip">
            <span class="hero-chip-label">{{ t('callback.highlights.handoverLabel') }}</span>
            <span class="hero-chip-value">{{ t('callback.highlights.handoverValue') }}</span>
          </div>
          <div class="hero-chip">
            <span class="hero-chip-label">{{ t('callback.highlights.validationLabel') }}</span>
            <span class="hero-chip-value">{{ t('callback.highlights.validationValue') }}</span>
          </div>
        </div>
      </div>
      <v-card class="hero-panel" elevation="0">
        <v-card-text class="pa-6">
          <p class="text-overline mb-2">{{ t('callback.howItWorks') }}</p>
          <ol class="hero-steps">
            <li>{{ t('callback.steps.one') }}</li>
            <li>{{ t('callback.steps.two') }}</li>
            <li>{{ t('callback.steps.three') }}</li>
            <li>{{ t('callback.steps.four') }}</li>
          </ol>
        </v-card-text>
      </v-card>
    </section>

    <v-row>
      <v-col cols="12" lg="8">
        <v-card class="form-card" elevation="0">
          <v-card-text class="pa-6 pa-md-8">
            <div class="d-flex flex-column ga-2 mb-6">
              <p class="text-overline">{{ t('callback.formEyebrow') }}</p>
              <h2 class="text-h5 font-weight-bold">{{ t('callback.formTitle') }}</h2>
              <p class="text-body-2 text-medium-emphasis">
                {{ t('callback.formBody') }}
              </p>
            </div>

            <v-alert
              v-if="submitError"
              class="mb-6"
              type="error"
              variant="tonal"
              :title="t('callback.submitFailed')"
              :text="submitError"
            />

            <v-alert
              v-if="submitSuccess"
              class="mb-6"
              type="success"
              variant="tonal"
              :title="t('callback.submitStored')"
              :text="submitSuccessBody"
            />

            <v-form @submit.prevent="handleSubmit">
              <div class="section-grid mb-8">
                <div class="section-heading">
                  <p class="text-overline">{{ t('callback.sections.customerStatus.eyebrow') }}</p>
                  <h3 class="text-h6">{{ t('callback.sections.customerStatus.title') }}</h3>
                </div>

                <v-radio-group
                  v-model="form.isExistingCustomer"
                  color="primary"
                  hide-details
                  inline
                  :label="t('callback.sections.customerStatus.label')"
                >
                  <v-radio :value="true" :label="t('callback.sections.customerStatus.yes')" />
                  <v-radio :value="false" :label="t('callback.sections.customerStatus.no')" />
                </v-radio-group>

                <v-text-field
                  v-if="form.isExistingCustomer"
                  v-model="form.customerNumber"
                  :label="t('callback.sections.customerStatus.customerNumber')"
                  :placeholder="t('callback.sections.customerStatus.customerNumberPlaceholder')"
                  :error-messages="errors.customerNumber"
                  required
                />
              </div>

              <div v-if="!form.isExistingCustomer" class="section-grid mb-8">
                <div class="section-heading">
                  <p class="text-overline">{{ t('callback.sections.personalDetails.eyebrow') }}</p>
                  <h3 class="text-h6">{{ t('callback.sections.personalDetails.title') }}</h3>
                </div>

                <v-row>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="form.firstName"
                      :label="t('callback.sections.personalDetails.firstName')"
                      :error-messages="errors.firstName"
                      required
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="form.lastName"
                      :label="t('callback.sections.personalDetails.lastName')"
                      :error-messages="errors.lastName"
                      required
                    />
                  </v-col>
                  <v-col cols="12" md="4">
                    <v-text-field
                      v-model="form.postalCode"
                      :label="t('callback.sections.personalDetails.postalCode')"
                      maxlength="5"
                      :error-messages="errors.postalCode"
                      required
                    />
                  </v-col>
                  <v-col cols="12" md="8">
                    <v-text-field
                      v-model="form.city"
                      :label="t('callback.sections.personalDetails.city')"
                      :error-messages="errors.city"
                      required
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="form.profession"
                      :label="t('callback.sections.personalDetails.profession')"
                      :error-messages="errors.profession"
                      required
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="form.employer"
                      :label="t('callback.sections.personalDetails.employer')"
                      :error-messages="errors.employer"
                      required
                    />
                  </v-col>
                </v-row>
              </div>

              <div class="section-grid mb-8">
                <div class="section-heading">
                  <p class="text-overline">{{ t('callback.sections.contact.eyebrow') }}</p>
                  <h3 class="text-h6">{{ t('callback.sections.contact.title') }}</h3>
                </div>

                <v-row>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="form.email"
                      :label="t('callback.sections.contact.email')"
                      type="email"
                      :error-messages="errors.email"
                      required
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-select
                      v-model="form.preferredContactTime"
                      :items="contactTimeOptions"
                      item-title="label"
                      item-value="value"
                      :label="t('callback.sections.contact.preferredContactTime')"
                      :error-messages="errors.preferredContactTime"
                      required
                    />
                  </v-col>
                  <v-col cols="12">
                    <v-select
                      v-model="form.insuranceCategories"
                      :items="insuranceCategoryOptions"
                      chips
                      closable-chips
                      item-title="label"
                      item-value="value"
                      :label="t('callback.sections.contact.insuranceCategories')"
                      multiple
                      :error-messages="errors.insuranceCategories"
                      required
                    />
                  </v-col>
                  <v-col cols="12">
                    <v-textarea
                      v-model="form.comment"
                      auto-grow
                      counter="2000"
                      :label="t('callback.sections.contact.comment')"
                      :placeholder="t('callback.sections.contact.commentPlaceholder')"
                      :error-messages="errors.comment"
                      rows="4"
                    />
                  </v-col>
                </v-row>
              </div>

              <div class="section-grid">
                <div class="section-heading">
                  <p class="text-overline">{{ t('callback.sections.privacy.eyebrow') }}</p>
                  <h3 class="text-h6">{{ t('callback.sections.privacy.title') }}</h3>
                </div>

                <v-checkbox
                  v-model="form.acceptPrivacyPolicy"
                  color="primary"
                  :error-messages="errors.acceptPrivacyPolicy"
                >
                  <template #label>
                    {{ t('callback.sections.privacy.checkbox') }}
                  </template>
                </v-checkbox>
              </div>

              <div class="d-flex justify-space-between align-center flex-wrap ga-4 mt-8">
                <p class="text-body-2 text-medium-emphasis">
                  {{ t('callback.footer') }}
                </p>
                <div class="d-flex ga-3">
                  <v-btn variant="text" @click="resetForm">{{ t('callback.reset') }}</v-btn>
                  <v-btn
                    color="primary"
                    :disabled="!canSubmit"
                    :loading="submitMutation.isPending.value"
                    type="submit"
                  >
                    {{ t('callback.submit') }}
                  </v-btn>
                </div>
              </div>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" lg="4">
        <div class="d-flex flex-column ga-4 sticky-col">
          <v-card class="side-card" elevation="0">
            <v-card-text class="pa-6">
              <p class="text-overline mb-2">{{ t('callback.sidebar.rulesTitle') }}</p>
              <ul class="side-list">
                <li>{{ t('callback.sidebar.rules.one') }}</li>
                <li>{{ t('callback.sidebar.rules.two') }}</li>
                <li>{{ t('callback.sidebar.rules.three') }}</li>
                <li>{{ t('callback.sidebar.rules.four') }}</li>
              </ul>
            </v-card-text>
          </v-card>

          <v-card class="side-card" elevation="0">
            <v-card-text class="pa-6">
              <p class="text-overline mb-2">{{ t('callback.sidebar.storageTitle') }}</p>
              <p class="text-body-2 mb-0">
                {{ t('callback.sidebar.storageBody') }}
              </p>
            </v-card-text>
          </v-card>
        </div>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { ApiError } from '@/api/client';
import { useSubmitCallbackRequestMutation } from '@/composables/queries/useCallbackRequests';

type ContactTimeValue =
  | 'MORNING'
  | 'MIDDAY'
  | 'AFTERNOON'
  | 'EVENING'
  | 'FLEXIBLE';

type InsuranceCategoryValue =
  | 'CAR'
  | 'HOME'
  | 'LIABILITY'
  | 'HEALTH'
  | 'LEGAL'
  | 'LIFE';

type FormState = {
  isExistingCustomer: boolean;
  customerNumber: string;
  firstName: string;
  lastName: string;
  postalCode: string;
  city: string;
  profession: string;
  employer: string;
  email: string;
  preferredContactTime: ContactTimeValue | null;
  insuranceCategories: InsuranceCategoryValue[];
  comment: string;
  acceptPrivacyPolicy: boolean;
};

type ValidationErrors = Record<keyof FormState, string[]>;

const { t, locale } = useI18n();
const submitMutation = useSubmitCallbackRequestMutation();

const contactTimeOptions = computed<Array<{ label: string; value: ContactTimeValue }>>(() => [
  { label: t('callback.contactTimes.MORNING'), value: 'MORNING' },
  { label: t('callback.contactTimes.MIDDAY'), value: 'MIDDAY' },
  { label: t('callback.contactTimes.AFTERNOON'), value: 'AFTERNOON' },
  { label: t('callback.contactTimes.EVENING'), value: 'EVENING' },
  { label: t('callback.contactTimes.FLEXIBLE'), value: 'FLEXIBLE' },
]);

const insuranceCategoryOptions = computed<
  Array<{ label: string; value: InsuranceCategoryValue }>
>(() => [
  { label: t('callback.insuranceCategories.CAR'), value: 'CAR' },
  { label: t('callback.insuranceCategories.HOME'), value: 'HOME' },
  { label: t('callback.insuranceCategories.LIABILITY'), value: 'LIABILITY' },
  { label: t('callback.insuranceCategories.HEALTH'), value: 'HEALTH' },
  { label: t('callback.insuranceCategories.LEGAL'), value: 'LEGAL' },
  { label: t('callback.insuranceCategories.LIFE'), value: 'LIFE' },
]);

function createInitialFormState(): FormState {
  return {
    isExistingCustomer: false,
    customerNumber: '',
    firstName: '',
    lastName: '',
    postalCode: '',
    city: '',
    profession: '',
    employer: '',
    email: '',
    preferredContactTime: null,
    insuranceCategories: [],
    comment: '',
    acceptPrivacyPolicy: false,
  };
}

function createEmptyErrors(): ValidationErrors {
  return {
    isExistingCustomer: [],
    customerNumber: [],
    firstName: [],
    lastName: [],
    postalCode: [],
    city: [],
    profession: [],
    employer: [],
    email: [],
    preferredContactTime: [],
    insuranceCategories: [],
    comment: [],
    acceptPrivacyPolicy: [],
  };
}

const form = reactive(createInitialFormState());
const errors = ref<ValidationErrors>(createEmptyErrors());
const submitSuccess = ref<{
  fileName: string;
  storedAt: string;
} | null>(null);

const submitSuccessBody = computed(() => {
  if (!submitSuccess.value) {
    return '';
  }

  return t('callback.submitStoredBody', {
    fileName: submitSuccess.value.fileName,
    storedAt: formatStoredAt(submitSuccess.value.storedAt),
  });
});

const submitError = computed(() => {
  const error = submitMutation.error.value;
  if (!error) {
    return '';
  }

  if (error instanceof ApiError && error.details && typeof error.details === 'object') {
    const message = Reflect.get(error.details, 'message');
    if (Array.isArray(message)) {
      return message.join(' ');
    }

    if (typeof message === 'string') {
      return message;
    }
  }

  return error.message;
});

const canSubmit = computed(() => {
  return form.acceptPrivacyPolicy && !submitMutation.isPending.value;
});

watch(
  () => form.isExistingCustomer,
  (isExistingCustomer) => {
    errors.value = createEmptyErrors();
    submitSuccess.value = null;

    if (isExistingCustomer) {
      form.firstName = '';
      form.lastName = '';
      form.postalCode = '';
      form.city = '';
      form.profession = '';
      form.employer = '';
      return;
    }

    form.customerNumber = '';
  },
);

function addError(
  nextErrors: ValidationErrors,
  field: keyof ValidationErrors,
  message: string,
) {
  nextErrors[field].push(message);
}

function validateForm(state: FormState): ValidationErrors {
  const nextErrors = createEmptyErrors();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const trimmedEmail = state.email.trim();

  if (state.isExistingCustomer && !state.customerNumber.trim()) {
    addError(nextErrors, 'customerNumber', t('callback.validation.customerNumberRequired'));
  }

  if (!state.isExistingCustomer) {
    if (!state.firstName.trim()) {
      addError(nextErrors, 'firstName', t('callback.validation.firstNameRequired'));
    }
    if (!state.lastName.trim()) {
      addError(nextErrors, 'lastName', t('callback.validation.lastNameRequired'));
    }
    if (!/^\d{5}$/.test(state.postalCode.trim())) {
      addError(nextErrors, 'postalCode', t('callback.validation.postalCodeInvalid'));
    }
    if (!state.city.trim()) {
      addError(nextErrors, 'city', t('callback.validation.cityRequired'));
    }
    if (!state.profession.trim()) {
      addError(nextErrors, 'profession', t('callback.validation.professionRequired'));
    }
    if (!state.employer.trim()) {
      addError(nextErrors, 'employer', t('callback.validation.employerRequired'));
    }
  }

  if (!trimmedEmail) {
    addError(nextErrors, 'email', t('callback.validation.emailRequired'));
  } else if (!emailPattern.test(trimmedEmail)) {
    addError(nextErrors, 'email', t('callback.validation.emailInvalid'));
  }

  if (!state.preferredContactTime) {
    addError(
      nextErrors,
      'preferredContactTime',
      t('callback.validation.preferredContactTimeRequired'),
    );
  }

  if (!state.insuranceCategories.length) {
    addError(
      nextErrors,
      'insuranceCategories',
      t('callback.validation.insuranceCategoriesRequired'),
    );
  }

  if (state.comment.length > 2000) {
    addError(nextErrors, 'comment', t('callback.validation.commentTooLong'));
  }

  if (!state.acceptPrivacyPolicy) {
    addError(
      nextErrors,
      'acceptPrivacyPolicy',
      t('callback.validation.privacyRequired'),
    );
  }

  return nextErrors;
}

function hasErrors(validationErrors: ValidationErrors): boolean {
  return Object.values(validationErrors).some((fieldErrors) => fieldErrors.length > 0);
}

function resetForm() {
  Object.assign(form, createInitialFormState());
  errors.value = createEmptyErrors();
  submitSuccess.value = null;
  submitMutation.reset();
}

async function handleSubmit() {
  submitSuccess.value = null;
  const nextErrors = validateForm(form);
  errors.value = nextErrors;

  if (hasErrors(nextErrors) || !form.preferredContactTime) {
    return;
  }

  submitMutation.reset();

  try {
    const receipt = await submitMutation.mutateAsync({
      locale: locale.value,
      input: {
        isExistingCustomer: form.isExistingCustomer,
        customerNumber: form.isExistingCustomer
          ? form.customerNumber.trim()
          : undefined,
        firstName: form.isExistingCustomer ? undefined : form.firstName.trim(),
        lastName: form.isExistingCustomer ? undefined : form.lastName.trim(),
        postalCode: form.isExistingCustomer ? undefined : form.postalCode.trim(),
        city: form.isExistingCustomer ? undefined : form.city.trim(),
        profession: form.isExistingCustomer ? undefined : form.profession.trim(),
        employer: form.isExistingCustomer ? undefined : form.employer.trim(),
        email: form.email.trim(),
        preferredContactTime: form.preferredContactTime,
        insuranceCategories: [...form.insuranceCategories],
        comment: form.comment.trim() || undefined,
        acceptPrivacyPolicy: true,
      },
    });

    submitSuccess.value = {
      fileName: receipt.fileName,
      storedAt: receipt.storedAt,
    };
  } catch {
    // The mutation state already exposes the backend error for rendering.
  }
}

function formatStoredAt(value: string): string {
  return new Date(value).toLocaleString(locale.value);
}
</script>

<style scoped>
.callback-page {
  padding-bottom: 32px;
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(300px, 0.8fr);
  gap: 24px;
  align-items: stretch;
}

.hero-copy {
  padding: 32px;
  border-radius: 28px;
  background:
    radial-gradient(circle at top right, rgba(255, 255, 255, 0.22), transparent 32%),
    linear-gradient(135deg, #0f3d73 0%, #1667a8 45%, #6fb6d9 100%);
}

.hero-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero-chip {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 220px;
  padding: 14px 16px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.08);
}

.hero-chip-label {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.75);
}

.hero-chip-value {
  color: #ffffff;
}

.hero-panel,
.form-card,
.side-card {
  border: 1px solid rgba(15, 61, 115, 0.08);
  border-radius: 28px;
  background: linear-gradient(180deg, #ffffff 0%, #f9fbfd 100%);
}

.hero-steps,
.side-list {
  margin: 0;
  padding-left: 20px;
  display: grid;
  gap: 12px;
}

.section-grid {
  display: grid;
  gap: 20px;
}

.section-heading {
  display: grid;
  gap: 4px;
}

.sticky-col {
  position: sticky;
  top: 88px;
}

@media (max-width: 1279px) {
  .sticky-col {
    position: static;
  }
}

@media (max-width: 960px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .hero-copy {
    padding: 24px;
  }
}
</style>

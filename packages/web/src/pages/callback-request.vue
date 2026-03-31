<template>
  <div class="callback-page d-flex flex-column ga-6">
    <section class="hero">
      <div class="hero-copy">
        <p class="text-overline mb-2 text-white">DEVK online tariff calculator</p>
        <h1 class="text-h3 font-weight-bold text-white">Request a personal callback</h1>
        <p class="text-body-1 text-blue-grey-lighten-4 mt-3">
          Share a few details and the sales team can pick up the conversation later.
          Existing DEVK customers can submit with their customer number only.
        </p>
        <div class="hero-highlights mt-6">
          <div class="hero-chip">
            <span class="hero-chip-label">Fast handover</span>
            <span class="hero-chip-value">Stored as HTML for downstream processing</span>
          </div>
          <div class="hero-chip">
            <span class="hero-chip-label">Validation</span>
            <span class="hero-chip-value">Client and server rules stay aligned</span>
          </div>
        </div>
      </div>
      <v-card class="hero-panel" elevation="0">
        <v-card-text class="pa-6">
          <p class="text-overline mb-2">How it works</p>
          <ol class="hero-steps">
            <li>Choose whether you are already a DEVK customer.</li>
            <li>Provide either your customer number or your personal details.</li>
            <li>Pick insurance interests and a preferred callback window.</li>
            <li>Accept the privacy policy and submit the request.</li>
          </ol>
        </v-card-text>
      </v-card>
    </section>

    <v-row>
      <v-col cols="12" lg="8">
        <v-card class="form-card" elevation="0">
          <v-card-text class="pa-6 pa-md-8">
            <div class="d-flex flex-column ga-2 mb-6">
              <p class="text-overline">Callback form</p>
              <h2 class="text-h5 font-weight-bold">Tell us how to reach you</h2>
              <p class="text-body-2 text-medium-emphasis">
                Fields update automatically based on your customer status.
              </p>
            </div>

            <v-alert
              v-if="submitError"
              class="mb-6"
              type="error"
              variant="tonal"
              title="Submission failed"
              :text="submitError"
            />

            <v-alert
              v-if="submitSuccess"
              class="mb-6"
              type="success"
              variant="tonal"
              title="Request stored"
            >
              Your callback request was stored as
              <strong>{{ submitSuccess.fileName }}</strong>
              at
              <strong>{{ formatStoredAt(submitSuccess.storedAt) }}</strong>.
            </v-alert>

            <v-form @submit.prevent="handleSubmit">
              <div class="section-grid mb-8">
                <div class="section-heading">
                  <p class="text-overline">Customer status</p>
                  <h3 class="text-h6">Who is requesting the callback?</h3>
                </div>

                <v-radio-group
                  v-model="form.isExistingCustomer"
                  color="primary"
                  hide-details
                  inline
                  label="Are you already a DEVK customer?"
                >
                  <v-radio :value="true" label="Yes, I already have a contract" />
                  <v-radio :value="false" label="No, I am interested in a new contract" />
                </v-radio-group>

                <v-text-field
                  v-if="form.isExistingCustomer"
                  v-model="form.customerNumber"
                  label="Customer number"
                  placeholder="Enter your DEVK customer number"
                  :error-messages="errors.customerNumber"
                  required
                />
              </div>

              <div v-if="!form.isExistingCustomer" class="section-grid mb-8">
                <div class="section-heading">
                  <p class="text-overline">Personal details</p>
                  <h3 class="text-h6">Prospect information</h3>
                </div>

                <v-row>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="form.firstName"
                      label="First name"
                      :error-messages="errors.firstName"
                      required
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="form.lastName"
                      label="Last name"
                      :error-messages="errors.lastName"
                      required
                    />
                  </v-col>
                  <v-col cols="12" md="4">
                    <v-text-field
                      v-model="form.postalCode"
                      label="Postal code"
                      maxlength="5"
                      :error-messages="errors.postalCode"
                      required
                    />
                  </v-col>
                  <v-col cols="12" md="8">
                    <v-text-field
                      v-model="form.city"
                      label="City"
                      :error-messages="errors.city"
                      required
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="form.profession"
                      label="Profession"
                      :error-messages="errors.profession"
                      required
                    />
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="form.employer"
                      label="Employer"
                      :error-messages="errors.employer"
                      required
                    />
                  </v-col>
                </v-row>
              </div>

              <div class="section-grid mb-8">
                <div class="section-heading">
                  <p class="text-overline">Contact setup</p>
                  <h3 class="text-h6">How should the team prepare?</h3>
                </div>

                <v-row>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="form.email"
                      label="Email address"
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
                      label="Preferred contact time"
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
                      label="Insurance categories of interest"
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
                      label="Comment"
                      placeholder="Optional context for the sales team"
                      :error-messages="errors.comment"
                      rows="4"
                    />
                  </v-col>
                </v-row>
              </div>

              <div class="section-grid">
                <div class="section-heading">
                  <p class="text-overline">Privacy</p>
                  <h3 class="text-h6">Consent is required</h3>
                </div>

                <v-checkbox
                  v-model="form.acceptPrivacyPolicy"
                  color="primary"
                  :error-messages="errors.acceptPrivacyPolicy"
                >
                  <template #label>
                    I accept the privacy policy and agree that DEVK may process my
                    request for callback coordination.
                  </template>
                </v-checkbox>
              </div>

              <div class="d-flex justify-space-between align-center flex-wrap ga-4 mt-8">
                <p class="text-body-2 text-medium-emphasis">
                  Submission writes a server-side HTML file. No email is sent here.
                </p>
                <div class="d-flex ga-3">
                  <v-btn variant="text" @click="resetForm">Reset</v-btn>
                  <v-btn
                    color="primary"
                    :disabled="!canSubmit"
                    :loading="submitMutation.isPending.value"
                    type="submit"
                  >
                    Store callback request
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
              <p class="text-overline mb-2">Rule summary</p>
              <ul class="side-list">
                <li>Existing customers only need customer number, email, callback time, and interests.</li>
                <li>New prospects must provide full personal and contact details.</li>
                <li>German postal code validation uses a simple five-digit check.</li>
                <li>Privacy acceptance blocks submission until explicitly checked.</li>
              </ul>
            </v-card-text>
          </v-card>

          <v-card class="side-card" elevation="0">
            <v-card-text class="pa-6">
              <p class="text-overline mb-2">Storage target</p>
              <p class="text-body-2 mb-0">
                Files are written by the Nest service to
                <code>packages/service/storage/callback-requests</code> by default,
                or to <code>CALLBACK_REQUEST_STORAGE_DIR</code> if configured.
              </p>
            </v-card-text>
          </v-card>
        </div>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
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

const submitMutation = useSubmitCallbackRequestMutation();

const contactTimeOptions: Array<{ label: string; value: ContactTimeValue }> = [
  { label: 'Morning (08:00-11:00)', value: 'MORNING' },
  { label: 'Midday (11:00-14:00)', value: 'MIDDAY' },
  { label: 'Afternoon (14:00-17:00)', value: 'AFTERNOON' },
  { label: 'Evening (17:00-20:00)', value: 'EVENING' },
  { label: 'Flexible', value: 'FLEXIBLE' },
];

const insuranceCategoryOptions: Array<{
  label: string;
  value: InsuranceCategoryValue;
}> = [
  { label: 'Car insurance', value: 'CAR' },
  { label: 'Home insurance', value: 'HOME' },
  { label: 'Personal liability', value: 'LIABILITY' },
  { label: 'Health insurance', value: 'HEALTH' },
  { label: 'Legal protection', value: 'LEGAL' },
  { label: 'Life insurance', value: 'LIFE' },
];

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
    addError(nextErrors, 'customerNumber', 'Customer number is required.');
  }

  if (!state.isExistingCustomer) {
    if (!state.firstName.trim()) {
      addError(nextErrors, 'firstName', 'First name is required.');
    }
    if (!state.lastName.trim()) {
      addError(nextErrors, 'lastName', 'Last name is required.');
    }
    if (!/^\d{5}$/.test(state.postalCode.trim())) {
      addError(nextErrors, 'postalCode', 'Enter a valid five-digit postal code.');
    }
    if (!state.city.trim()) {
      addError(nextErrors, 'city', 'City is required.');
    }
    if (!state.profession.trim()) {
      addError(nextErrors, 'profession', 'Profession is required.');
    }
    if (!state.employer.trim()) {
      addError(nextErrors, 'employer', 'Employer is required.');
    }
  }

  if (!trimmedEmail) {
    addError(nextErrors, 'email', 'Email address is required.');
  } else if (!emailPattern.test(trimmedEmail)) {
    addError(nextErrors, 'email', 'Enter a valid email address.');
  }

  if (!state.preferredContactTime) {
    addError(
      nextErrors,
      'preferredContactTime',
      'Preferred contact time is required.',
    );
  }

  if (!state.insuranceCategories.length) {
    addError(
      nextErrors,
      'insuranceCategories',
      'Select at least one insurance category.',
    );
  }

  if (state.comment.length > 2000) {
    addError(nextErrors, 'comment', 'Comment must not exceed 2000 characters.');
  }

  if (!state.acceptPrivacyPolicy) {
    addError(
      nextErrors,
      'acceptPrivacyPolicy',
      'You must accept the privacy policy before submitting.',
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
  return new Date(value).toLocaleString();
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

import type { components } from '@shared-api';
import { apiRequest } from './client';

export type CallbackRequestInput =
  components['schemas']['CreateCallbackRequestDto'];

export type CallbackRequestReceipt =
  components['schemas']['CallbackRequestReceiptDto'];

export function submitCallbackRequest(
  input: CallbackRequestInput,
  locale: string,
): Promise<CallbackRequestReceipt> {
  return apiRequest<CallbackRequestReceipt>('/api/callback-requests', {
    method: 'POST',
    headers: {
      'Accept-Language': locale,
    },
    body: input,
  });
}

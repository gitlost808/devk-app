import { useMutation } from '@tanstack/vue-query';
import {
  submitCallbackRequest,
  type CallbackRequestInput,
} from '@/api/callbackRequests';

export function useSubmitCallbackRequestMutation() {
  return useMutation({
    mutationFn: (input: CallbackRequestInput) => submitCallbackRequest(input),
  });
}

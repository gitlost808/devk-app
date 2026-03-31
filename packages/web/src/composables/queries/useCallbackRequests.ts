import { useMutation } from '@tanstack/vue-query';
import {
  submitCallbackRequest,
  type CallbackRequestInput,
} from '@/api/callbackRequests';

export type SubmitCallbackRequestArgs = {
  input: CallbackRequestInput;
  locale: string;
};

export function useSubmitCallbackRequestMutation() {
  return useMutation({
    mutationFn: ({ input, locale }: SubmitCallbackRequestArgs) =>
      submitCallbackRequest(input, locale),
  });
}

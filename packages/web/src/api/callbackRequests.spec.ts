import { beforeEach, describe, expect, it, vi } from 'vitest';
import { submitCallbackRequest } from './callbackRequests';

describe('callback requests api', () => {
  beforeEach(() => {
    vi.spyOn(window, 'fetch');
  });

  it('posts callback request payloads to the callback endpoint', async () => {
    vi.mocked(window.fetch).mockResolvedValue(
      new Response(
        JSON.stringify({
          message: 'Callback request stored successfully.',
          fileName: 'callback-request-test.html',
          storedAt: '2026-03-29T10:00:00.000Z',
        }),
        {
          status: 201,
          headers: { 'Content-Type': 'application/json' },
        },
      ),
    );

    await submitCallbackRequest({
      isExistingCustomer: true,
      customerNumber: '47110815',
      phoneNumber: '+49 221 1234567',
      email: 'anna@example.com',
      preferredContactTime: 'AFTERNOON',
      insuranceCategories: ['CAR'],
      acceptPrivacyPolicy: true,
    }, 'de');

    expect(window.fetch).toHaveBeenCalledWith(
      'http://localhost:3000/api/callback-requests',
      expect.objectContaining({
        method: 'POST',
        headers: expect.any(Headers),
        body: JSON.stringify({
          isExistingCustomer: true,
          customerNumber: '47110815',
          phoneNumber: '+49 221 1234567',
          email: 'anna@example.com',
          preferredContactTime: 'AFTERNOON',
          insuranceCategories: ['CAR'],
          acceptPrivacyPolicy: true,
        }),
      }),
    );
    expect(
      (vi.mocked(window.fetch).mock.calls[0]?.[1] as RequestInit).headers,
    ).toEqual(expect.any(Headers));
    expect(
      ((vi.mocked(window.fetch).mock.calls[0]?.[1] as RequestInit).headers as Headers).get(
        'Accept-Language',
      ),
    ).toBe('de');
  });
});

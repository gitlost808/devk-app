import { describe, expect, it, vi } from 'vitest';
import { CallbackRequestsService } from './callback-requests.service';
import {
  ContactTimePreference,
  InsuranceCategory,
  type CreateCallbackRequestDto,
} from './dto/create-callback-request.dto';

describe('CallbackRequestsService', () => {
  it('renders and stores an html file for a callback request', async () => {
    const storage = {
      createFileName: vi.fn().mockReturnValue('callback-request-test.html'),
      store: vi.fn().mockResolvedValue(undefined),
    };
    const service = new CallbackRequestsService(storage as never);

    const dto: CreateCallbackRequestDto = {
      isExistingCustomer: false,
      firstName: 'Anna',
      lastName: 'Schmidt',
      postalCode: '50667',
      city: 'Cologne',
      profession: 'Engineer',
      employer: 'Example Corp',
      email: 'anna@example.com',
      preferredContactTime: ContactTimePreference.AFTERNOON,
      insuranceCategories: [InsuranceCategory.CAR, InsuranceCategory.LIABILITY],
      comment: 'Please call after 17:00.',
      acceptPrivacyPolicy: true,
    };

    const receipt = await service.create(dto);

    expect(storage.createFileName).toHaveBeenCalledTimes(1);
    expect(storage.store).toHaveBeenCalledWith(
      'callback-request-test.html',
      expect.stringContaining('Anna'),
    );
    expect(storage.store).toHaveBeenCalledWith(
      'callback-request-test.html',
      expect.stringContaining('Car insurance'),
    );
    expect(receipt).toMatchObject({
      message: 'Callback request stored successfully.',
      fileName: 'callback-request-test.html',
    });
    expect(receipt.storedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });
});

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
      phoneNumber: '+49 221 1234567',
      email: 'anna@example.com',
      preferredContactTime: ContactTimePreference.AFTERNOON,
      insuranceCategories: [InsuranceCategory.CAR, InsuranceCategory.LIABILITY],
      comment: 'Please call after 17:00.',
      acceptPrivacyPolicy: true,
    };

    const receipt = await service.create(dto, 'en-US,en;q=0.9');

    expect(storage.createFileName).toHaveBeenCalledTimes(1);
    expect(storage.store).toHaveBeenCalledWith(
      'callback-request-test.html',
      expect.stringContaining('Anna'),
    );
    expect(storage.store).toHaveBeenCalledWith(
      'callback-request-test.html',
      expect.stringContaining('Car insurance'),
    );
    expect(storage.store).toHaveBeenCalledWith(
      'callback-request-test.html',
      expect.stringContaining('+49 221 1234567'),
    );
    expect(receipt).toMatchObject({
      message: 'Callback request stored successfully.',
      fileName: 'callback-request-test.html',
    });
    expect(receipt.storedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it('uses the request locale for generated copy', async () => {
    const storage = {
      createFileName: vi.fn().mockReturnValue('callback-request-test.html'),
      store: vi.fn().mockResolvedValue(undefined),
    };
    const service = new CallbackRequestsService(storage as never);

    const dto: CreateCallbackRequestDto = {
      isExistingCustomer: true,
      customerNumber: '47110815',
      phoneNumber: '+49 221 1234567',
      email: 'anna@example.com',
      preferredContactTime: ContactTimePreference.AFTERNOON,
      insuranceCategories: [InsuranceCategory.CAR],
      acceptPrivacyPolicy: true,
    };

    const receipt = await service.create(dto, 'de-DE,de;q=0.9,en;q=0.8');

    expect(storage.store).toHaveBeenCalledWith(
      'callback-request-test.html',
      expect.stringContaining('Neue Rückrufanfrage'),
    );
    expect(storage.store).toHaveBeenCalledWith(
      'callback-request-test.html',
      expect.stringContaining('Kfz-Versicherung'),
    );
    expect(receipt.message).toBe('Rückrufanfrage erfolgreich gespeichert.');
  });
});

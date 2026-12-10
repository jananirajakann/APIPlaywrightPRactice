import { test as base, expect } from '@playwright/test';
import { BookingApi } from '../pages/booking-api';

type ApiFixtures = {
  bookingApi: BookingApi;
};

export const test = base.extend<ApiFixtures>({
  bookingApi: async ({ request }, use) => {
    await use(new BookingApi(request));
  },
});

export { expect };

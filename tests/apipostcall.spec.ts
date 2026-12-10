import { test, expect } from '../fixtures/pom-fixture';
import { bookingPayload } from '../utils/booking-data';

test('POST /booking creates a booking', async ({ bookingApi }) => {
  const response = await bookingApi.createBooking(bookingPayload);

  expect(response.status()).toBe(200);
  const result = await response.json();
  expect(result.bookingid).toBeGreaterThan(0);
  expect(result.booking).toMatchObject({ ...bookingPayload });
});

import { test, expect } from '../fixtures/pom-fixture';

test('GET /booking returns a list', async ({ bookingApi }) => {
  const response = await bookingApi.getBookings();

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual(expect.any(Array));
});

test('GET /booking/{id} returns a booking', async ({ bookingApi }) => {
  const response = await bookingApi.getBooking(1);

  expect(response.status()).toBe(200);
  const booking = await response.json();
  expect(booking).toHaveProperty('firstname');
  expect(booking).toHaveProperty('lastname');
});

test('GET /booking supports name filters', async ({ bookingApi }) => {
  const response = await bookingApi.getBookings({
    firstname: 'Jim',
    lastname: 'Brown',
  });

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual(expect.any(Array));
});






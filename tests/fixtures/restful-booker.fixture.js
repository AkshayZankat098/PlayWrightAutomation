import { test as base } from '@playwright/test';
import bookingTemplate from '../../test-data/booking.json' with { type: 'json' };
import { RestfulBookerClient } from '../../utils/RestfulBookerClient.js';


export const test = base.extend({

  // API client fixture
  bookingApi: async ({ request }, use) => {

    const client = new RestfulBookerClient(request);

    await client.authenticate();

    await use(client);
  },

  // Create booking before the test
  bookingData: async ({ bookingApi }, use) => {

    const response = await bookingApi.createBooking(bookingTemplate);

    const booking = {
      id: response.bookingid,
      booking: response.booking,
    };

    await use(booking);

    // Delete booking after the test
    await bookingApi.deleteBooking(booking.id);
  },

});

import { test as base } from "@playwright/test";
import { randomUUID } from "node:crypto";
import bookingTemplate from "../../test-data/booking.json" with { type: "json" };
import { bookingSchema } from "../../utils/booking.schema.js";
import { RestfulBookerClient } from "../../utils/RestfulBookerClient.js";

export const test = base.extend({
  bookingApi: async ({ request }, use) => {
    const client = new RestfulBookerClient(request);
    await client.authenticate();
    await use(client);
  },

  bookingData: async ({ bookingApi }, use) => {
    const booking = bookingSchema.parse({
      ...bookingTemplate,
      lastname: `${bookingTemplate.lastname}-${randomUUID().slice(0, 8)}`,
    });
    const created = await bookingApi.createBooking(booking);
    let deleted = false;

    await use({
      id: created.bookingid,
      booking: created.booking,
      markDeleted: () => {
        deleted = true;
      },
    });

    if (!deleted) {
      const response = await bookingApi.deleteBooking(created.bookingid);
      if (response.status() !== 201 && response.status() !== 404) {
        throw new Error(
          `Booking cleanup failed for ${created.bookingid} with HTTP ${response.status()}.`,
        );
      }
    }
  },
});

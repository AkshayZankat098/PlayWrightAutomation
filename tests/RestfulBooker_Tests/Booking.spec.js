import { test, expect } from "../fixtures/restful-booker.fixture.js";
import { bookingSchema } from "../../utils/booking.schema.js";

test("Create, read, update, partially update, and delete a booking @regression", async ({
  bookingApi,
  bookingData,
}) => {
  const readResponse = await bookingApi.getBooking(bookingData.id);
  expect(readResponse.status()).toBe(200);
  expect(bookingSchema.parse(await readResponse.json())).toEqual(
    bookingData.booking,
  );

  const replacement = {
    ...bookingData.booking,
    firstname: "Updated",
    totalprice: 250,
  };
  const updateResponse = await bookingApi.updateBooking(
    bookingData.id,
    replacement,
  );
  expect(updateResponse.status()).toBe(200);
  expect(bookingSchema.parse(await updateResponse.json())).toEqual(replacement);

  const patchResponse = await bookingApi.patchBooking(bookingData.id, {
    firstname: "Patched",
  });
  expect(patchResponse.status()).toBe(200);
  expect(bookingSchema.parse(await patchResponse.json())).toMatchObject({
    firstname: "Patched",
    lastname: replacement.lastname,
  });

  const deleteResponse = await bookingApi.deleteBooking(bookingData.id);
  expect(deleteResponse.status()).toBe(201);
  bookingData.markDeleted();

  expect((await bookingApi.getBooking(bookingData.id)).status()).toBe(404);
});

test("Reject an invalid token and invalid booking payload @regression", async ({
  bookingApi,
  bookingData,
}) => {
  const invalidTokenResponse = await bookingApi.deleteBooking(
    bookingData.id,
    "invalid-token",
  );
  expect(invalidTokenResponse.status()).toBe(403);

  const invalidPayloadResponse = await bookingApi.createInvalidBooking();
  expect(invalidPayloadResponse.status()).toBe(500);
});

test("Return not found for a non-existent booking @regression", async ({
  bookingApi,
}) => {
  const response = await bookingApi.getBooking(2_000_000_000);

  expect(response.status()).toBe(404);
});

import { test, expect } from '@playwright/test';
import { Restful_Booker } from '../Fixtures/Restful_Booker.js';
import { apps } from '../../config/apps.js';
import { createBookingSchema, getBookingsSchema } from './bookingSchema.js';
import bookingData from '../../test-data/booking.json' with { type: 'json' };

let bookingId;

test.describe.configure({ mode: 'serial' });
test('Create Booking', async ({ request }) => {

    const response = await Restful_Booker.post(request,`${apps['restful-booker'].baseURL}/booking`, bookingData[0]);
    expect(response.status()).toBe(200);

    // Schema Validation
    const responseBody = await Restful_Booker.validateSchema(createBookingSchema,response);
    bookingId = responseBody.bookingid;
    // Compare the whole booking object
    expect(responseBody.booking).toEqual(bookingData[0]);

});


test('Get All Bookings', async ({ request }) => {

    const response = await Restful_Booker.get(request, `${apps['restful-booker'].baseURL}/booking`);
    expect(response.status()).toBe(200);

    // Checks it's a non-empty array and every bookingid is a number
    await Restful_Booker.validateSchema(getBookingsSchema, response);
});


test('Update Booking', async ({ request }) => {

    const token = await Restful_Booker.getToken(request);
    console.log(`Token: ${token}`);
    const response = await Restful_Booker.put(request,`${apps['restful-booker'].baseURL}/booking/${bookingId}`,bookingData[1],
        {
            headers: {
                Cookie: `token=${token}`
            }
        }
    );

    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody).toEqual(bookingData[1]);
});

test('Partial Update Booking', async ({ request }) => {

    const token = await Restful_Booker.getToken(request);
    const response = await Restful_Booker.patch(request,`${apps['restful-booker'].baseURL}/booking/${bookingId}`,bookingData[2],
        {
            headers: {
                Cookie: `token=${token}`
            }
        }
    );
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody).toMatchObject(bookingData[2]);
});


test('Delete Booking', async ({ request }) => {

    const token = await Restful_Booker.getToken(request);
    const response = await Restful_Booker.delete(request,`${apps['restful-booker'].baseURL}/booking/${bookingId}`,
        {
            headers: {
                Cookie: `token=${token}`
            }
        }
    );

    expect(response.status()).toBe(201);
    const responsetext = await response.text();
    expect(responsetext).toContain('Created');
});


/* Invalid Token 401 */
test('Update Booking - Invalid Token', async ({ request }) => {

    const response = await Restful_Booker.put(request,`${apps['restful-booker'].baseURL}/booking/${bookingId}`,bookingData[1],
        {
            headers: {
                Cookie: 'token=invalid_token'
            }
        }
    );
    expect([401, 403]).toContain(response.status());

});

/*Invalid Payload (400)*/
test('Create Booking - Invalid Payload', async ({ request }) => {

    const response = await Restful_Booker.post(request, `${apps['restful-booker'].baseURL}/booking`, bookingData[4]);
    expect([400, 422, 500]).toContain(response.status());

});


import { z } from 'zod';

export const createBookingSchema = z.object({
  bookingid: z.number(),
  booking: z.object({
    firstname: z.string(),
    lastname: z.string(),
    totalprice: z.number(),
    depositpaid: z.boolean(),
    bookingdates: z.object({
      checkin: z.string(),
      checkout: z.string(),
    }),
    additionalneeds: z.string().optional(),
  }),
});

export const getBookingsSchema = z.array(z.object({ bookingid: z.number() })).min(1);
export const bookingSchema = createBookingSchema.shape.booking;
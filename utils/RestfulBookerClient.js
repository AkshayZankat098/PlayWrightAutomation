import { authTokenSchema, createdBookingSchema } from "./booking.schema.js";

export class RestfulBookerClient {
  token;

  constructor(request) {
    this.request = request;
  }

  async authenticate() {
    const response = await this.request.post("/auth", {
      data: {
        username: process.env.RESTFUL_BOOKER_USERNAME || "admin",
        password: process.env.RESTFUL_BOOKER_PASSWORD || "password123",
      },
    });

    if (!response.ok()) {
      throw new Error(
        `Restful Booker authentication failed with HTTP ${response.status()}.`,
      );
    }

    const result = authTokenSchema.safeParse(await response.json());
    if (!result.success) {
      throw new Error(
        `Restful Booker returned an invalid auth response: ${result.error.message}`,
      );
    }

    this.token = result.data.token;
  }

  async createBooking(booking) {
    const response = await this.request.post("/booking", { data: booking });
    if (!response.ok()) {
      throw new Error(
        `Booking creation failed with HTTP ${response.status()}.`,
      );
    }

    const result = createdBookingSchema.safeParse(await response.json());
    if (!result.success) {
      throw new Error(
        `Restful Booker returned an invalid booking: ${result.error.message}`,
      );
    }

    return result.data;
  }

  getBooking(id) {
    return this.request.get(`/booking/${id}`);
  }

  updateBooking(id, booking) {
    return this.request.put(`/booking/${id}`, {
      headers: this.authHeaders(),
      data: booking,
    });
  }

  patchBooking(id, changes) {
    return this.request.patch(`/booking/${id}`, {
      headers: this.authHeaders(),
      data: changes,
    });
  }

  deleteBooking(id, token = this.token) {
    return this.request.delete(`/booking/${id}`, {
      headers: this.authHeaders(token),
    });
  }

  async createInvalidBooking() {
    return this.request.post("/booking", { data: { firstname: "Incomplete" } });
  }

  authHeaders(token = this.token) {
    if (!token) {
      throw new Error(
        "Authenticate before calling an authenticated Restful Booker endpoint.",
      );
    }

    return { Cookie: `token=${token}` };
  }
}

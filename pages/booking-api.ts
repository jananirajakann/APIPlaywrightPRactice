import type { APIRequestContext, APIResponse } from '@playwright/test';

export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface BookingInput {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds: string;
}

export interface BookingFilters {
  firstname?: string;
  lastname?: string;
}

export class BookingApi {
  constructor(private readonly request: APIRequestContext) {}

  getBookings(filters: BookingFilters = {}): Promise<APIResponse> {
    const params: Record<string, string> = {};
    if (filters.firstname !== undefined) {
      params.firstname = filters.firstname;
    }
    if (filters.lastname !== undefined) {
      params.lastname = filters.lastname;
    }
    return this.request.get('/booking', { params });
  }

  getBooking(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  createBooking(booking: BookingInput): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }
}

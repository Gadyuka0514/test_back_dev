export interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;
}

export interface Event {
  id: number;
  name: string;
  total_seats: number;
  available_seats: number;
  start_date: string;
  end_date: string;
  description?: string;
  location?: string;
  created_at: string;
  is_booked?: boolean;
  booking_date?: string;
}

export interface Booking {
  id: number;
  event_id: number;
  user_id: string;
  created_at: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface BookingRequest {
  event_id: number;
}

export interface UserEventsResponse {
  past: Event[];
  current: Event[];
  upcoming: Event[];
}

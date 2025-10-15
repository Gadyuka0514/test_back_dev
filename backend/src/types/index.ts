export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  created_at: Date;
}

export interface Event {
  id: number;
  name: string;
  total_seats: number;
  available_seats?: number;
  start_date: Date;
  end_date: Date;
  description?: string;
  location?: string;
  created_at: Date;
}

export interface Booking {
  id: number;
  event_id: number;
  user_id: string;
  created_at: Date;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends AuthRequest {
  name: string;
}

export interface BookingRequest {
  event_id: number;
  user_id: string;
}

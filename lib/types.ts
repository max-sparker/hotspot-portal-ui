// User types
export interface User {
  id: number;
  mac_address: string;
  phone: string | null;
  phone_verified: boolean;
  email: string | null;
  created_at: string;
}

// Location types
export interface Location {
  id: number;
  name: string;
  location_type: 'dorm' | 'cafe';
  is_paid: boolean;
  price_per_week: number;
  free_minutes: number;
  mikrotik_ip: string;
  created_at: string;
}

// Session types
export interface UserSession {
  id: number;
  user_id: number;
  location_id: number;
  start_time: string;
  paid_until: string | null;
  is_active: boolean;
  created_at: string;
}

// Auth response types
export interface AuthRequestResponse {
  status: 'authorized' | 'payment_required' | 'verification_required';
  user_id?: number;
  location?: Location;
  session?: UserSession;
  message: string;
}

export interface SmsRequestResponse {
  success: boolean;
  message: string;
}

export interface SmsVerifyResponse {
  success: boolean;
  session: UserSession;
  credentials: {
    username: string;
    password: string;
  };
  message: string;
}

// Payment types
export interface Payment {
  id: number;
  user_id: number;
  location_id: number;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  payment_id: string | null;
  yookassa_payment_id: string | null;
  created_at: string;
  completed_at: string | null;
}

export interface CreatePaymentResponse {
  success: boolean;
  payment_id: number;
  confirmation_url: string;
  amount: number;
}

export interface PaymentStatusResponse {
  payment_id: number;
  status: string;
  amount: number;
  created_at: string;
  completed_at: string | null;
}

// User status
export interface UserStatusResponse {
  user_id: number;
  mac_address: string;
  has_active_session: boolean;
  session: UserSession | null;
  radius_sessions: any[];
}

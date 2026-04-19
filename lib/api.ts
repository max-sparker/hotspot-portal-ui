import axios from 'axios';
import type {
  AuthRequestResponse,
  SmsRequestResponse,
  SmsVerifyResponse,
  CreatePaymentResponse,
  PaymentStatusResponse,
  UserStatusResponse,
} from './types';

// API Base URL - в production это будет тот же сервер
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth endpoints
export const authApi = {
  /**
   * Запрос авторизации
   */
  async requestAuth(mac_address: string, location_id: number): Promise<AuthRequestResponse> {
    const { data } = await api.post('/api/auth/request', {
      mac_address,
      location_id,
    });
    return data;
  },

  /**
   * Запрос SMS кода
   */
  async requestSms(phone: string, user_id: number): Promise<SmsRequestResponse> {
    const { data } = await api.post('/api/auth/request-sms', {
      phone,
      user_id,
    });
    return data;
  },

  /**
   * Верификация SMS кода
   */
  async verifySms(
    phone: string,
    code: string,
    user_id: number,
    location_id: number
  ): Promise<SmsVerifyResponse> {
    const { data } = await api.post('/api/auth/verify-sms', {
      phone,
      code,
      user_id,
      location_id,
    });
    return data;
  },

  /**
   * Выход
   */
  async logout(session_id?: number, username?: string): Promise<void> {
    await api.post('/api/auth/logout', {
      session_id,
      username,
    });
  },
};

// Payment endpoints
export const paymentApi = {
  /**
   * Создать платёж
   */
  async createPayment(user_id: number, location_id: number): Promise<CreatePaymentResponse> {
    const { data } = await api.post('/api/payment/create', {
      user_id,
      location_id,
    });
    return data;
  },

  /**
   * Получить статус платежа
   */
  async getPaymentStatus(payment_id: number): Promise<PaymentStatusResponse> {
    const { data } = await api.get(`/api/payment/status/${payment_id}`);
    return data;
  },
};

// User endpoints
export const userApi = {
  /**
   * Получить профиль
   */
  async getProfile(user_id: number) {
    const { data } = await api.get(`/api/user/profile/${user_id}`);
    return data;
  },

  /**
   * Получить статус
   */
  async getStatus(user_id: number, location_id: number): Promise<UserStatusResponse> {
    const { data } = await api.get(`/api/user/status/${user_id}/${location_id}`);
    return data;
  },

  /**
   * Получить сессии
   */
  async getSessions(user_id: number) {
    const { data } = await api.get(`/api/user/sessions/${user_id}`);
    return data;
  },

  /**
   * Получить статистику
   */
  async getStats(user_id: number) {
    const { data } = await api.get(`/api/user/stats/${user_id}`);
    return data;
  },
};

export default api;

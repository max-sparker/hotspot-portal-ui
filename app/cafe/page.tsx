'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Wifi, Clock, CheckCircle2, Loader2 } from 'lucide-react';
import { authApi } from '@/lib/api';
import { getMacAddress, formatTime, isValidPhone, normalizePhone } from '@/lib/utils';

export default function CafePage() {
  const [step, setStep] = useState<'loading' | 'phone' | 'code' | 'success'>('loading');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [userId, setUserId] = useState<number | null>(null);
  const [credentials, setCredentials] = useState<{ username: string; password: string } | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [macAddress, setMacAddress] = useState('');

  useEffect(() => {
    const mac = getMacAddress();
    setMacAddress(mac || '11:22:33:44:55:66'); // Fallback для тестирования
    
    checkAuthStatus(mac || '11:22:33:44:55:66');
  }, []);

  const checkAuthStatus = async (mac: string) => {
    try {
      const response = await authApi.requestAuth(mac, 2);
      
      if (response.status === 'authorized') {
        setStep('success');
      } else if (response.status === 'verification_required') {
        setUserId(response.user_id!);
        setStep('phone');
      }
    } catch (err) {
      console.error('Auth check failed:', err);
      setStep('phone');
    }
  };

  const handleRequestSms = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isValidPhone(phone)) {
      setError('Введите корректный номер телефона');
      return;
    }

    setLoading(true);

    try {
      const normalizedPhone = normalizePhone(phone);
      
      let currentUserId = userId;
      if (!currentUserId) {
        const authResponse = await authApi.requestAuth(macAddress, 2);
        currentUserId = authResponse.user_id!;
        setUserId(currentUserId);
      }

      await authApi.requestSms(normalizedPhone, currentUserId);
      setStep('code');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Ошибка отправки SMS');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (code.length !== 4) {
      setError('Введите 4-значный код');
      return;
    }

    setLoading(true);

    try {
      const normalizedPhone = normalizePhone(phone);
      const response = await authApi.verifySms(normalizedPhone, code, userId!, 2);
      
      setCredentials(response.credentials);
      setStep('success');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Неверный код');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-yellow-50">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-orange-500 mx-auto" />
          <p className="mt-4 text-gray-600">Проверка доступа...</p>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-yellow-50 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Доступ разрешён!</CardTitle>
            <CardDescription>
              Вы подключены к WiFi на 2 часа
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {credentials && (
              <Alert>
                <AlertDescription className="text-sm">
                  <div className="font-mono text-xs space-y-1">
                    <div><strong>Логин:</strong> {credentials.username}</div>
                    <div><strong>Пароль:</strong> {credentials.password}</div>
                  </div>
                </AlertDescription>
              </Alert>
            )}
            <div className="text-center text-sm text-gray-600">
              Можете закрыть это окно и пользоваться интернетом
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-yellow-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
            <Wifi className="h-10 w-10 text-orange-600" />
          </div>
          <CardTitle className="text-2xl">Бесплатный WiFi</CardTitle>
          <CardDescription className="flex items-center justify-center gap-2 mt-2">
            <Clock className="h-4 w-4" />
            {formatTime(120)} бесплатно
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === 'phone' && (
            <form onSubmit={handleRequestSms} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Номер телефона</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+7 (999) 123-45-67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={loading}
                />
                <p className="text-xs text-gray-500">
                  Мы отправим вам SMS с кодом подтверждения
                </p>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Отправка...
                  </>
                ) : (
                  'Получить код'
                )}
              </Button>
            </form>
          )}

          {step === 'code' && (
            <form onSubmit={handleVerifyCode} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="code">Код из SMS</Label>
                <Input
                  id="code"
                  type="text"
                  placeholder="1234"
                  maxLength={4}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  disabled={loading}
                  className="text-center text-2xl tracking-widest"
                />
                <p className="text-xs text-gray-500">
                  Введите 4-значный код из SMS на номер {phone}
                </p>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Проверка...
                  </>
                ) : (
                  'Подключиться'
                )}
              </Button>

              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => setStep('phone')}
                disabled={loading}
              >
                Изменить номер
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

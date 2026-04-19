'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Wifi, CreditCard, CheckCircle2, Loader2, Clock } from 'lucide-react';
import { authApi, paymentApi } from '@/lib/api';
import { getMacAddress, formatPrice } from '@/lib/utils';

export default function DormPage() {
  const [step, setStep] = useState<'loading' | 'payment' | 'authorized'>('loading');
  const [userId, setUserId] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [macAddress, setMacAddress] = useState('');
  const [price] = useState(30000); // 300 рублей

  useEffect(() => {
    const mac = getMacAddress();
    setMacAddress(mac || 'AA:BB:CC:DD:EE:FF'); // Fallback для тестирования
    
    checkAuthStatus(mac || 'AA:BB:CC:DD:EE:FF');
  }, []);

  const checkAuthStatus = async (mac: string) => {
    try {
      const response = await authApi.requestAuth(mac, 1); // location_id = 1 (Общежитие)
      
      if (response.status === 'authorized') {
        setStep('authorized');
      } else if (response.status === 'payment_required') {
        setUserId(response.user_id!);
        setStep('payment');
      }
    } catch (err) {
      console.error('Auth check failed:', err);
      setStep('payment');
    }
  };

  const handlePayment = async () => {
    if (!userId) {
      // Создаём пользователя если его нет
      try {
        const authResponse = await authApi.requestAuth(macAddress, 1);
        setUserId(authResponse.user_id!);
        
        if (authResponse.status === 'authorized') {
          setStep('authorized');
          return;
        }
        
        // Продолжаем с созданием платежа
        await createPayment(authResponse.user_id!);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Ошибка создания пользователя');
      }
      return;
    }

    await createPayment(userId);
  };

  const createPayment = async (uid: number) => {
    setLoading(true);
    setError('');

    try {
      const response = await paymentApi.createPayment(uid, 1);
      
      // Редиректим на страницу оплаты ЮКасса
      if (response.confirmation_url) {
        window.location.href = response.confirmation_url;
      } else {
        setError('Не удалось создать платёж');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Ошибка создания платежа');
      setLoading(false);
    }
  };

  if (step === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-500 mx-auto" />
          <p className="mt-4 text-gray-600">Проверка доступа...</p>
        </div>
      </div>
    );
  }

  if (step === 'authorized') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Доступ активен!</CardTitle>
            <CardDescription>
              У вас есть оплаченный доступ к WiFi
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-sm text-gray-600">
              Можете закрыть это окно и пользоваться интернетом
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <Wifi className="h-10 w-10 text-blue-600" />
          </div>
          <CardTitle className="text-2xl">WiFi в общежитии</CardTitle>
          <CardDescription className="flex items-center justify-center gap-2 mt-2">
            <Clock className="h-4 w-4" />
            Доступ на 7 дней
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {formatPrice(price)}
            </div>
            <div className="text-sm text-gray-600">
              за неделю безлимитного интернета
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Скорость</span>
              <span className="font-medium">До 100 Мбит/с</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Период</span>
              <span className="font-medium">7 дней</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Трафик</span>
              <span className="font-medium">Безлимитный</span>
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button 
            onClick={handlePayment} 
            className="w-full" 
            size="lg"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Создание платежа...
              </>
            ) : (
              <>
                <CreditCard className="mr-2 h-4 w-4" />
                Оплатить {formatPrice(price)}
              </>
            )}
          </Button>

          <p className="text-xs text-center text-gray-500">
            Безопасная оплата через ЮКасса
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

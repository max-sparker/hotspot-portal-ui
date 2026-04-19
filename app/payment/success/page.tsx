'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

export default function PaymentSuccessPage() {
  const router = useRouter();

  useEffect(() => {
    // Автоматический редирект через 5 секунд
    const timer = setTimeout(() => {
      router.push('/dorm');
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <CardTitle className="text-2xl">Оплата успешна!</CardTitle>
          <CardDescription>
            Доступ к WiFi активирован
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">
              Ваш платёж обработан успешно
            </p>
            <p className="text-sm text-gray-600">
              Теперь вы можете пользоваться интернетом в течение 7 дней
            </p>
          </div>

          <Button 
            onClick={() => router.push('/dorm')} 
            className="w-full"
          >
            Вернуться
          </Button>

          <p className="text-xs text-center text-gray-500">
            Автоматический переход через 5 секунд...
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

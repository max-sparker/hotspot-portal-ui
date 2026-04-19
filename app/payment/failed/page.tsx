'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { XCircle } from 'lucide-react';

export default function PaymentFailedPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-rose-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <XCircle className="h-10 w-10 text-red-600" />
          </div>
          <CardTitle className="text-2xl">Оплата не прошла</CardTitle>
          <CardDescription>
            Что-то пошло не так
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">
              Платёж не был завершён
            </p>
            <p className="text-sm text-gray-600">
              Пожалуйста, попробуйте ещё раз
            </p>
          </div>

          <Button 
            onClick={() => router.push('/dorm')} 
            className="w-full"
          >
            Попробовать снова
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

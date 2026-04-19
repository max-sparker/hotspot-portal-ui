'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getLocationId } from '@/lib/utils';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    // Определяем локацию и редиректим
    const locationId = getLocationId();
    
    // По умолчанию редиректим на страницу общежития
    // В продакшене это будет определяться по IP MikroTik или query параметрам
    if (locationId === 2) {
      router.push('/cafe');
    } else {
      router.push('/dorm');
    }
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-4 text-gray-600">Загрузка...</p>
      </div>
    </div>
  );
}

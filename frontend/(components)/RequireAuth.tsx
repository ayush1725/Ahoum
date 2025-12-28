"use client";
import { getUserFromToken } from '../app/jwt';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  useEffect(() => {
    const user = getUserFromToken();
    if (!user) {
      router.replace('/login');
    }
  }, [router]);
  return <>{children}</>;
}

"use client";
import { getUserFromToken } from '../jwt';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RequireRole({ role, children }: { role: string, children: React.ReactNode }) {
  const router = useRouter();
  useEffect(() => {
    const user = getUserFromToken();
    if (!user || user.role !== role) {
      router.replace('/login');
    }
  }, [role, router]);
  return <>{children}</>;
}

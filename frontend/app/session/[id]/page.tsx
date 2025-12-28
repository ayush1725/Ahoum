'use client';
import { useEffect, useState } from 'react';
import api from '../../api';
import BookingSection from '../../(components)/BookingForm';

export default function SessionPage({ params }: { params: { id: string } }) {
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    api.get(`/sessions/${params.id}/`).then(res => setSession(res.data));
  }, [params.id]);

  if (!session) return <p>Loading session...</p>;

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold">{session.title}</h1>
      <p className="mt-4 text-gray-600">{session.description}</p>
      <div className="mt-8">
        <BookingSection sessionId={session.id} price={session.price} />
      </div>
    </div>
  );
}
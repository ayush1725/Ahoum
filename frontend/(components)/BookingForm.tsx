'use client';
import { loadStripe } from '@stripe/stripe-js';
import { CardElement, useStripe, useElements, Elements } from '@stripe/react-stripe-js';
import api from '../app/api';
import { useState } from 'react';

// Load Stripe using your Publishable Key from .env
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");

function CheckoutForm({ sessionId, price }: { sessionId: number, price: number }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    try {
      // 1. Create a Booking on the backend
      const bookingRes = await api.post('/bookings/', { session: sessionId });
      const bookingId = bookingRes.data.id;

      // 2. Create a Stripe Token
      const cardElement = elements.getElement(CardElement);
      const { token, error } = await stripe.createToken(cardElement!);

      if (error) throw new Error(error.message);

      // 3. Confirm Payment to backend
      await api.post(`/bookings/${bookingId}/pay/`, { token: token.id });
      
      alert("Booking Successful!");
      window.location.href = '/dashboard';
    } catch (err: any) {
      alert(err.message || "Payment Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded shadow-md">
      <h3 className="text-lg font-bold mb-4">Confirm Booking (${price})</h3>
      <div className="p-2 border mb-4 bg-white">
        <CardElement options={{ style: { base: { fontSize: '16px' } } }} />
      </div>
      <button 
        type="submit" 
        disabled={!stripe || loading}
        className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700"
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </form>
  );
}

export default function BookingSection({ sessionId, price }: { sessionId: number, price: number }) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm sessionId={sessionId} price={price} />
    </Elements>
  );
}
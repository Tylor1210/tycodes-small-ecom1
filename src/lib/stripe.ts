import { loadStripe } from '@stripe/stripe-js';

const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

export const getStripe = () => {
  if (!stripePublishableKey) {
    console.warn('Stripe publishable key missing. Check VITE_STRIPE_PUBLISHABLE_KEY in .env.local');
  }
  return loadStripe(stripePublishableKey || 'pk_test_placeholder');
};

export const handleCheckout = async (priceId: string) => {
  // In a real Tier 3 app, this would call a Supabase Edge Function 
  // to create a Stripe Checkout Session and return the URL.
  try {
    const { data: { session }, error } = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ priceId }),
    }).then(res => res.json());

    if (error) throw error;

    const stripe = await getStripe();
    if (stripe && session?.id) {
      await stripe.redirectToCheckout({ sessionId: session.id });
    }
  } catch (err) {
    console.error('Checkout error:', err);
    alert('Checkout failed. Make sure your Edge Functions are deployed and keys are set.');
  }
};

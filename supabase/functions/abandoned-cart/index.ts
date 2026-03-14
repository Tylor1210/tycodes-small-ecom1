// Supabase Edge Function: Abandoned Cart
// Purpose: Check for checkout sessions older than 1 hour that haven't been completed

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

Deno.serve(async (req) => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  )

  // 1. Fetch incomplete orders/carts from last 24h
  // 2. Filter for those > 1h old
  // 3. Send email via Resend
  
  return new Response(JSON.stringify({ message: "Abandoned cart job processed" }), {
    headers: { "Content-Type": "application/json" },
  })
})

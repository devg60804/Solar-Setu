import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { supabaseAdmin } from '../utils/supabaseAdmin';
import { rateLimit } from '../utils/rateLimit';

const app = new Hono();

// Rate limiter: max 5 submissions per hour per IP
const limiter = rateLimit({
  interval: '1 hour',
  limit: 5,
});

// POST /submit-lead
app.post('/submit-lead', limiter, async (c) => {
  try {
    const body = await c.req.json();

    // Validate required fields based on source
    const {
      name, mobile, city, discom, monthlyBill,
      requirement, planType, source,
      ...extra
    } = body;

    // Validation
    if (!name || !mobile || !city || !discom || !monthlyBill || !requirement || !source) {
      return c.json({ error: 'Missing required fields' }, 400);
    }

    if (mobile.length < 10) {
      return c.json({ error: 'Invalid mobile number' }, 400);
    }

    if (monthlyBill <= 0) {
      return c.json({ error: 'Invalid monthly bill' }, 400);
    }

    // Check rate limit
    const rateCheck = await limiter.check(c.req.header('x-forwarded-for') || c.remoteAddress || '');
    if (!rateCheck.allowed) {
      return c.json({ error: 'Rate limit exceeded. Try again later.' }, 429);
    }

    // Determine discom and subsidy based on city
    const discomMap: Record<string, string> = {
      jaipur: 'JVVNL',
      kota: 'JDVVNL',
      gangapur: 'AVVNL'
    };

    const resolvedDiscom = discomMap[city.toLowerCase()] || discom;
    const subsidyAmount = calculateSubsidy(planType, monthlyBill);

    // Insert lead into database
    const { data, error } = await supabaseAdmin
      .from('leads')
      .insert({
        name,
        mobile,
        city,
        discom: resolvedDiscom,
        monthly_bill: monthlyBill,
        connected_load: extra.connectedLoad,
        requirement,
        plan_type: planType,
        source,
        subsidy_amount: subsidyAmount,
        status: 'new',
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase insert error:', error);
      return c.json({ error: 'Database error' }, 500);
    }

    return c.json({
      success: true,
      leadId: data.id,
      message: 'Lead submitted successfully'
    }, 201);

  } catch (err) {
    console.error('submit-lead error:', err);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

function calculateSubsidy(planType: string, monthlyBill: number): number | null {
  // Subsidy tiers: 1kW ₹30k, 2kW ₹60k, 3kW+ ₹78k
  // Estimate kW from monthly bill: kW = ceil(bill / 7) / 120
  const estimatedKW = Math.ceil(monthlyBill / 7) / 120;

  if (planType === 'subsidy-assisted') {
    if (estimatedKW <= 1) return 30000;
    if (estimatedKW <= 2) return 60000;
    return 78000;
  }
  // Premium Express has no subsidy
  return null;
}

export default app;
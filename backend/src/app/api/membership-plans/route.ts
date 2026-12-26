import { createClient } from '@/lib/supabase/server';
import { fail, ok } from '@/lib/http';

export async function GET() {
  try {
    const supabase = await createClient();

    const { data: plans, error } = await supabase
      .from('membership_plans')
      .select('*')
      .eq('is_active', true)
      .order('price', { ascending: true });

    if (error) {
      console.error('Membership plans error:', error);
      return fail('Unable to fetch membership plans.', 500);
    }

    return ok({
      count: plans.length,
      plans,
    });

  } catch (error) {
    console.error('Membership plans API:', error);
    return fail('Something went wrong.', 500);
  }
}
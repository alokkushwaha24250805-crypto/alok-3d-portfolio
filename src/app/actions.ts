'use server';

import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function submitContact(formData: FormData) {
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const subject = String(formData.get('subject') || '').trim();
  const message = String(formData.get('message') || '').trim();

  if (name.length < 2 || email.length < 5 || subject.length < 2 || message.length < 10) {
    return { success: false, error: 'Please fill all fields properly (message min 10 chars).' };
  }

  const { error } = await supabase
    .from('contact_submissions')
    .insert([{ name, email, subject, message }]);

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true };
}
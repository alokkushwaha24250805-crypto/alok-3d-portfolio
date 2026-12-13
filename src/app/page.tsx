import { createClient } from '@supabase/supabase-js';
import { connection } from 'next/server';
import PortfolioExperience from './PortfolioExperience';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
export const instant = false;
export default async function Home() {
  

  const [
    { data: profile },
    { data: projects },
    { data: skills },
    { data: timeline },
  ] = await Promise.all([
    supabase.from('profile_info').select('*').limit(1).single(),
    supabase.from('projects').select('*').order('sort_order', { ascending: true }),
    supabase.from('skills').select('*').order('sort_order', { ascending: true }),
    supabase.from('timeline_items').select('*').order('sort_order', { ascending: true }),
  ]);

  return (
    <PortfolioExperience
      profile={profile}
      projects={projects || []}
      skills={skills || []}
      timeline={timeline || []}
    />
  );
}
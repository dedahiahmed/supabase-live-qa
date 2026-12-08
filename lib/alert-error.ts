// Shows a Supabase error to the user. Handy on stage: you see the database say no.
export function alertError({ error }: { error: { message: string } | null }) {
  if (error) window.alert(error.message);
  return !error;
}

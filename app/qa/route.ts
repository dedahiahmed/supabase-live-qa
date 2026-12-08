import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Short link for the talk: /qa opens the most recent session.
export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("sessions")
    .select("code")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  return NextResponse.redirect(new URL(data ? `/s/${data.code}` : "/", request.url));
}

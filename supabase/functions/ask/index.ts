// Edge Function "ask": the only way to post a question.
// It runs on the server, holds the secret key, and checks the question first.
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

// A tiny word list for the demo. A real app would call a moderation service.
const BLOCKED_WORDS = ["merde", "putain", "connard", "idiot", "fuck", "shit", "غبي", "حمار", "كلب"];
const SECONDS_BETWEEN_QUESTIONS = 20;

export default {
  // auth: "user" = only signed-in users (anonymous ones included) can call it.
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    const { sessionId, body } = await req.json();
    const text = String(body ?? "").trim();
    const userId = ctx.userClaims!.id;

    // 1. Length
    if (text.length < 3 || text.length > 280) {
      return Response.json({ error: "Entre 3 et 280 caractères." }, { status: 400 });
    }

    // 2. Politeness: compare whole words, in any alphabet.
    const words = text.toLowerCase().split(/[^\p{L}\p{N}]+/u);
    if (words.some((word) => BLOCKED_WORDS.includes(word))) {
      return Response.json({ error: "Merci de rester poli 🙏" }, { status: 400 });
    }

    // 3. Anti-spam: one question every 20 seconds per person.
    const { data: last } = await ctx.supabaseAdmin
      .from("questions")
      .select("created_at")
      .eq("author_id", userId)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    const secondsSinceLast = last ? (Date.now() - Date.parse(last.created_at)) / 1000 : Infinity;
    if (secondsSinceLast < SECONDS_BETWEEN_QUESTIONS) {
      const wait = Math.ceil(SECONDS_BETWEEN_QUESTIONS - secondsSinceLast);
      return Response.json({ error: `Attendez ${wait} s avant la prochaine question.` }, { status: 429 });
    }

    // 4. Save it. supabaseAdmin uses the secret key and skips RLS,
    //    so we set the author ourselves, from the verified token.
    const { data, error } = await ctx.supabaseAdmin
      .from("questions")
      .insert({ session_id: sessionId, body: text, author_id: userId })
      .select()
      .single();

    if (error) return Response.json({ error: error.message }, { status: 400 });
    return Response.json(data, { status: 201 });
  }),
};

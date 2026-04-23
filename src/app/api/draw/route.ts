import { NextResponse } from "next/server";
import { isOrganizerAuthorized, ORGANIZER_HEADER } from "@/lib/organizer";
import { supabaseAdmin } from "@/lib/supabase";

type DrawBody = {
  count?: number;
};

const shuffle = <T,>(items: T[]) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

export async function POST(request: Request) {
  const passcode = request.headers.get(ORGANIZER_HEADER);
  if (!isOrganizerAuthorized(passcode)) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  let winnerCount = 1;
  try {
    const body = (await request.json()) as DrawBody;
    if (body.count && Number.isInteger(body.count) && body.count > 0) {
      winnerCount = body.count;
    }
  } catch {
    // Use the default winner count.
  }

  const { data, error } = await supabaseAdmin
    .from("participants")
    .select("id, first_name, last_name");

  if (error) {
    return NextResponse.json(
      { message: "Could not draw winners." },
      { status: 500 },
    );
  }

  if (!data || data.length === 0) {
    return NextResponse.json(
      { message: "No participants registered yet." },
      { status: 400 },
    );
  }

  const winners = shuffle(data).slice(0, Math.min(winnerCount, data.length));
  return NextResponse.json({ winners });
}

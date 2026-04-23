import { NextResponse } from "next/server";
import { isOrganizerAuthorized, ORGANIZER_HEADER } from "@/lib/organizer";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(request: Request) {
  const passcode = request.headers.get(ORGANIZER_HEADER);
  if (!isOrganizerAuthorized(passcode)) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const { data, error } = await supabaseAdmin
    .from("participants")
    .select("id, first_name, last_name, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { message: "Could not load participants." },
      { status: 500 },
    );
  }

  return NextResponse.json({ participants: data ?? [] });
}

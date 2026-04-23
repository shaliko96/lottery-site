import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

type RegisterBody = {
  firstName?: string;
  lastName?: string;
};

const cleanValue = (value: string | undefined) => value?.trim() ?? "";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RegisterBody;
    const firstName = cleanValue(body.firstName);
    const lastName = cleanValue(body.lastName);

    if (!firstName || !lastName) {
      return NextResponse.json(
        { message: "First name and last name are required." },
        { status: 400 },
      );
    }

    const { error } = await supabaseAdmin.from("participants").insert({
      first_name: firstName,
      last_name: lastName,
    });

    if (error) {
      return NextResponse.json(
        { message: "Could not save your registration." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      message: "You are in! Good luck in the draw.",
    });
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400 },
    );
  }
}

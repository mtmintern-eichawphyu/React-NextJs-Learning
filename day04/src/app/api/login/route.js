import { NextResponse } from "next/server";
import db from "@/lib/db";
import { cookies } from "next/headers";
import { loginSchema } from "@/lib/validations/auth"; // 🟢 Zod Schema ကို Import လုပ်ပါ

export async function POST(request) {
  try {
    const body = await request.json();

    // 🟢 Zod နဲ့ စစ်လိုက်ခြင်း (Validation)
    const validatedData = loginSchema.safeParse(body);
    if (!validatedData.success) {
      return NextResponse.json(
        { success: false, message: validatedData.error.errors[0].message },
        { status: 400 }
      );
    }

    const { username, password } = validatedData.data;

    // Database မှာ ရှာခြင်း
    const [rows] = await db.query(
      "SELECT * FROM users WHERE username = ? AND password = ?",
      [username, password]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, message: "Wrong Username or Password!" },
        { status: 401 }
      );
    }

    // Session ထားခြင်း
    const cookieStore = await cookies();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const sessionId = `user-session-${rows[0].id}`;

    cookieStore.set("session_id", sessionId, {
      httpOnly: true,
      expires: expiresAt,
      path: "/",
    });

    return NextResponse.json({ success: true, message: "Login successful!" });

  } catch (error) {
    console.error("Login API Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error!" },
      { status: 500 }
    );
  }
}
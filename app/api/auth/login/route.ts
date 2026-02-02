// app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import { AuthController } from "@/controller/auth.controller";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = await AuthController.login(body);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json(
      { error: e.message },
      { status: 401 }
    );
  }
}

import { NextResponse } from "next/server";
import { AuthController } from "@/controller/auth.controller";

export const POST = async (req: Request)=> {
  try {
    const body = await req.json();

    const user = await AuthController.signup(body);
    return NextResponse.json(user);
  } catch (e: any) {

    return NextResponse.json(
      { error: e.message },
      { status: 400 }
    );
  }
}

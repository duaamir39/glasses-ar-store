import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "@/models/User";
import { connectDB } from "@/lib/mongodb";

export async function POST(req: Request) {
  try {
    await connectDB();
    const { token, password } = await req.json();

    if (!token || !password) {
      return NextResponse.json({ message: "Invalid request" }, { status: 400 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string };

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.findByIdAndUpdate(decoded.id, { password: hashedPassword });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Password reset successful", success: true });
  } catch (error: any) {
    console.error("Reset Password Error:", error);
    return NextResponse.json({ message: "Invalid or expired token" }, { status: 400 });
  }
}

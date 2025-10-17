import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req: Request) {
  const token = req.headers.get("Authorization")?.split(" ")[1];
  if (!token) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || "secret");
    await connectDB();

    const user = await User.findById(decoded.id);
    if (!user) return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });

    const { productId } = await req.json();
    user.wishlist = user.wishlist || [];
    if (!user.wishlist.includes(productId)) user.wishlist.push(productId);
    await user.save();

    return NextResponse.json({ success: true, message: "Added to wishlist" });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Invalid token" }, { status: 401 });
  }
}

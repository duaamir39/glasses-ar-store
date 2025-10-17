import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { connectDB } from "@/lib/mongodb";
import Subscriber from "@/models/Subscriber";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ success: false, message: "Email is required" }, { status: 400 });
    }

    await connectDB();

    const existing = await Subscriber.findOne({ email });
    if (!existing) {
      await Subscriber.create({ email });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, 
      },
    });

    await transporter.sendMail({
      from: `"Glassify" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Subscription Confirmed - Glassify",
      html: `
        <div style="font-family:sans-serif;padding:20px;line-height:1.6;">
          <h2 style="color:#1E40AF;">Thank you for subscribing to Glassify!</h2>
          <p>We're excited to have you on board. You'll now receive updates, offers, and exclusive discounts.</p>
          <p>Enjoy <strong>5% off</strong> your first purchase 🎉</p>
          <p style="color:#64748B;">If you didn’t subscribe, please ignore this email.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, message: "Subscription successful" });
  } catch (error) {
    console.error("Subscription error:", error);
    return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
  }
}

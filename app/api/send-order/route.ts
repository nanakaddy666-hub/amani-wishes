import { NextResponse } from "next/server";
import { Resend } from "resend";
import { buildOrderEmailHtml } from "@/lib/email";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { orderId, customer, items, total } = await req.json();

    if (!customer || !items || !total) {
      return NextResponse.json(
        { success: false, message: "Missing order data" },
        { status: 400 }
      );
    }

    const html = buildOrderEmailHtml(orderId, customer, items, total);

    const { data, error } = await resend.emails.send({
      from: "Amani Wishes <onboarding@resend.dev>",
      to: ["nanakaddy666@gmail.com"],
      subject: `New Amani Wishes Order #${orderId.slice(0, 8).toUpperCase()}`,
      html,
    });

    if (error) {
      return NextResponse.json(
        { success: false, message: "Email failed", error },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error", error },
      { status: 500 }
    );
  }
}
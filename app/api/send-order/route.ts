import { NextResponse } from "next/server";
import { Resend } from "resend";
import { buildOrderEmailHtml } from "@/lib/email";
import { supabaseAdmin } from "@/lib/supabase";

const resend = new Resend(process.env.RESEND_API_KEY);

const DELIVERY_FEE = 3;

export async function POST(req: Request) {
  try {
    const { orderId, customer, items } = await req.json();

    if (!orderId || !customer || !items || !items.length) {
      return NextResponse.json(
        { success: false, message: "Missing order data" },
        { status: 400 }
      );
    }

    const subtotal = items.reduce(
      (sum: number, item: any) => sum + Number(item.price) * Number(item.quantity),
      0
    );

    const finalTotal = subtotal + DELIVERY_FEE;

    const supabase = supabaseAdmin();

    const { error: dbError } = await supabase.from("orders").insert([
      {
        customer_name: customer.fullName,
        customer_phone: customer.phone,
        customer_address: customer.address,
        customer_notes: customer.notes || null,
        items,
        total_price: finalTotal,
        status: "new",
      },
    ]);

    if (dbError) {
      return NextResponse.json(
        { success: false, message: "Database error", error: dbError },
        { status: 500 }
      );
    }

    const html = buildOrderEmailHtml(
  orderId,
  customer,
  items,
  subtotal,
  DELIVERY_FEE,
  finalTotal
);

    const { data, error } = await resend.emails.send({
      from: "Amani Wishes <onboarding@resend.dev>",
      to: ["amaniwishesperfume@gmail.com"],
      subject: `New Amani Wishes Order #${orderId.slice(0, 8).toUpperCase()}`,
      html,
    });

    if (error) {
      console.error("RESEND EMAIL ERROR:", error);

      return NextResponse.json({
        success: true,
        emailSent: false,
        message: "Order saved, but email failed",
        emailError: error,
        subtotal,
        delivery: DELIVERY_FEE,
        total: finalTotal,
      });
    }

    return NextResponse.json({
      success: true,
      emailSent: true,
      message: "Order saved and email sent",
      emailData: data,
      subtotal,
      delivery: DELIVERY_FEE,
      total: finalTotal,
    });
  } catch (error) {
    console.error("SEND ORDER SERVER ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server error", error },
      { status: 500 }
    );
  }
}
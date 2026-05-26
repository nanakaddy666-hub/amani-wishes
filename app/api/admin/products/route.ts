import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

// GET — fetch all products
export async function GET() {
  try {
    const supabase = supabaseAdmin();

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("category", { ascending: true })
      .order("name", { ascending: true });

    if (error) throw error;

    return NextResponse.json({ success: true, products: data });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch products", error },
      { status: 500 }
    );
  }
}

// POST — create new product
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name,
      category,
      sub,
      description,
      price,
      sizes,
      variants,
      badge,
      icon,
      image,
    } = body;

    if (
      !name ||
      !category ||
      !description ||
      price === undefined ||
      price === null ||
      !sizes?.length
    ) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const safeVariants =
      Array.isArray(variants) && variants.length > 0
        ? variants
        : sizes.map((size: string) => ({
            size,
            price: Number(price),
          }));

    const supabase = supabaseAdmin();

    const { data, error } = await supabase
      .from("products")
      .insert([
        {
          name,
          category,
          sub: sub || null,
          description,
          price: Number(price),
          sizes,
          variants: safeVariants,
          badge: badge || null,
          icon: icon || "✿",
          image: image || null,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, product: data });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to create product", error },
      { status: 500 }
    );
  }
}

// PATCH — update product
export async function PATCH(req: Request) {
  try {
    const body = await req.json();

    const {
      id,
      name,
      category,
      sub,
      description,
      price,
      sizes,
      variants,
      badge,
      icon,
      image,
    } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Missing product id" },
        { status: 400 }
      );
    }

    const safeVariants =
      Array.isArray(variants) && variants.length > 0
        ? variants
        : (sizes || []).map((size: string) => ({
            size,
            price: Number(price),
          }));

    const supabase = supabaseAdmin();

    const { error } = await supabase
      .from("products")
      .update({
        name,
        category,
        sub: sub || null,
        description,
        price: Number(price),
        sizes,
        variants: safeVariants,
        badge: badge || null,
        icon: icon || "✿",
        image: image || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to update product", error },
      { status: 500 }
    );
  }
}

// DELETE — delete product
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Missing product id" },
        { status: 400 }
      );
    }

    const supabase = supabaseAdmin();

    const { error } = await supabase.from("products").delete().eq("id", id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to delete product", error },
      { status: 500 }
    );
  }
}
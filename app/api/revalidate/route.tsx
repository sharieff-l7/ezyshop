import {
  revalidatePath,
  revalidateTag,
} from "next/cache";

import { NextResponse } from "next/server";

export async function GET() {
  revalidateTag("products", "max");
  revalidatePath("/products");
  return NextResponse.json({
    success: true,
    message: "Products cache invalidated",
  });
}
import { NextRequest, NextResponse } from "next/server";
import { getBookById } from "../../../../lib/books";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  const book = getBookById(params.id);

  if (!book) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 });
  }

  return NextResponse.json(book);
}

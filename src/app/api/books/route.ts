import { NextRequest, NextResponse } from "next/server";
import { searchBooks, books } from "../../../lib/books";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const search = searchParams.get("search") || "";

  const results = search ? searchBooks(search) : books;

  return NextResponse.json(results);
}

import { NextRequest, NextResponse } from "next/server";
import { getProfile, updateProfile } from "../../../lib/db";

export async function GET() {
  try {
    const profile = getProfile();
    return NextResponse.json(profile);
  } catch (error) {
    console.error("Error fetching profile:", error);
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 },
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    const errors: string[] = [];

    if (
      !body.name ||
      typeof body.name !== "string" ||
      body.name.trim() === ""
    ) {
      errors.push("Name is required");
    }

    if (!body.email || typeof body.email !== "string") {
      errors.push("Email is required");
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(body.email)) {
        errors.push("Invalid email format");
      }
    }

    if (!Array.isArray(body.favoriteGenres)) {
      errors.push("Favorite genres must be an array");
    }

    if (errors.length > 0) {
      return NextResponse.json({ errors }, { status: 400 });
    }

    const profile = updateProfile({
      name: body.name.trim(),
      email: body.email.trim(),
      favoriteGenres: body.favoriteGenres
        .map((g: string) => g.trim())
        .filter(Boolean),
    });

    return NextResponse.json(profile);
  } catch (error) {
    console.error("Error updating profile:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 },
    );
  }
}

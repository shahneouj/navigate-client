import { NextResponse } from "next/server";

export async function GET(req) {
  const cookie = req.headers.get("cookie") || "";
  const authCookie = cookie.split("; ").find((c) => c.startsWith("auth="));
  const loggedIn = authCookie === "auth=true";

  return NextResponse.json({ loggedIn });
}

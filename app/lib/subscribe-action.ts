"use server";

import { neon } from "@neondatabase/serverless";

export type SubscribeResult = "subscribed" | "invalid" | "error";

export async function subscribe(input: string): Promise<SubscribeResult> {
  // Server actions are public endpoints, so check the input again here.
  if (typeof input !== "string") return "invalid";
  const email = input.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "invalid";
  }

  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("subscribe: DATABASE_URL is not set");
    return "error";
  }

  try {
    const sql = neon(url);
    // Someone already on the list gets the same answer as a new subscriber.
    await sql`INSERT INTO subscribers (email) VALUES (${email}) ON CONFLICT (email) DO NOTHING`;
    return "subscribed";
  } catch (error) {
    console.error(
      "subscribe: insert failed:",
      error instanceof Error ? error.name : "unknown error",
    );
    return "error";
  }
}

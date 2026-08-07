import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const COUNTER_NAMESPACE = "manishverma_portfolio";
const COUNTER_NAME = "visits";
const BASE_URL = `https://api.counterapi.dev/v1/${COUNTER_NAMESPACE}/${COUNTER_NAME}`;

export async function GET() {
  try {
    const res = await fetch(`${BASE_URL}/`, { cache: "no-store" });
    if (!res.ok) {
      if (res.status === 400) {
        return NextResponse.json({ totalVisits: 0 });
      }
      throw new Error(`Counter API returned status ${res.status}`);
    }
    const data = await res.json();
    return NextResponse.json({ totalVisits: data.count ?? 0 });
  } catch (error) {
    console.error("Error fetching visitor count:", error);
    return NextResponse.json({ totalVisits: 0 });
  }
}

export async function POST() {
  try {
    const res = await fetch(`${BASE_URL}/up/`, { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Counter API up returned status ${res.status}`);
    }
    const data = await res.json();
    return NextResponse.json({ totalVisits: data.count ?? 0 });
  } catch (error) {
    console.error("Error incrementing visitor count:", error);
    return NextResponse.json(
      { error: "Failed to update visitor count", totalVisits: 0 },
      { status: 500 }
    );
  }
}


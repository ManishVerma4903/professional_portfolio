import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const filePath = path.join(dataDir, "visitors.json");

// Helper to ensure data directory and file exist
function getVisitorCount(): number {
  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify({ totalVisits: 0 }, null, 2), "utf-8");
      return 0;
    }
    const data = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(data);
    return typeof parsed.totalVisits === "number" ? parsed.totalVisits : 0;
  } catch (error) {
    console.error("Error reading visitor data:", error);
    return 0;
  }
}

function updateVisitorCount(newCount: number): boolean {
  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify({ totalVisits: newCount }, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error updating visitor data:", error);
    return false;
  }
}

export async function GET() {
  const count = getVisitorCount();
  return NextResponse.json({ totalVisits: count });
}

export async function POST() {
  const currentCount = getVisitorCount();
  const newCount = currentCount + 1;
  const success = updateVisitorCount(newCount);

  if (!success) {
    return NextResponse.json(
      { error: "Failed to update visitor count", totalVisits: currentCount },
      { status: 500 }
    );
  }

  return NextResponse.json({ totalVisits: newCount });
}

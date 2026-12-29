import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import ContactMessage from "@/models/ContactMessage";

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const SERVICES = [
  "Motorcycle Monitoring & Tracking",
  "Insurance & Transport Documentation",
  "Rider Training & Supply",
  "Driver on Demand",
  "Safe Ride Home",
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, subject, service, message } = body;

    // Validate required fields
    if (!name || !email || !phone || !subject || !service || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    // Validate field lengths (basic spam protection)
    if (name.length > 100 || subject.length > 200 || message.length > 2000 || phone.length > 20) {
      return NextResponse.json({ error: "One or more fields exceed the maximum length." }, { status: 400 });
    }

    // Validate email
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    // Validate service
    if (!SERVICES.includes(service)) {
      return NextResponse.json({ error: "Invalid service selected." }, { status: 400 });
    }

    // Basic spam protection: reject messages with too many URLs
    const urlCount = (message.match(/https?:\/\//gi) || []).length;
    if (urlCount > 2) {
      return NextResponse.json({ error: "Message flagged as spam." }, { status: 400 });
    }

    await connectDB();

    await ContactMessage.create({ name, email, phone, subject, service, message });

    return NextResponse.json({ success: true, message: "Message sent successfully!" }, { status: 201 });
  } catch (err: unknown) {
    console.error("Contact API error:", err);
    if (!process.env.MONGODB_URI) {
      return NextResponse.json({ error: "Database not configured yet. Please try again later." }, { status: 503 });
    }
    return NextResponse.json({ error: "Server error. Please try again later." }, { status: 500 });
  }
}

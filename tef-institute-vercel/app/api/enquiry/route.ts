import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    if (!data?.name || !data?.phone || !data?.program || !data?.type) {
      return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
    }
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) return NextResponse.json({ emailSent: false, message: "Email service is not configured. Use the WhatsApp handoff." });
    const to = process.env.ENQUIRY_TO_EMAIL || "institutetef@gmail.com";
    const from = process.env.ENQUIRY_FROM_EMAIL || "TEF Institute <onboarding@resend.dev>";
    const emailText = [
      "New TEF Institute website enquiry", "", `Name: ${data.name}`, `Guardian: ${data.guardian || "Not provided"}`,
      `Phone: ${data.phone}`, `Email: ${data.email || "Not provided"}`, `Type: ${data.type}`,
      `Program: ${data.program}`, `Preferred contact: ${data.contact || "Not provided"}`, `Message: ${data.message || "No message"}`
    ].join("\n");
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject: `New TEF enquiry — ${data.name}`, text: emailText })
    });
    if (!response.ok) return NextResponse.json({ emailSent: false, message: "Email could not be sent. Use WhatsApp instead." });
    return NextResponse.json({ emailSent: true });
  } catch {
    return NextResponse.json({ error: "Unable to process this enquiry." }, { status: 500 });
  }
}

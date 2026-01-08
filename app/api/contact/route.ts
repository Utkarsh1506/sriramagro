import { NextRequest, NextResponse } from "next/server";

interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactFormData;

    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Log the inquiry (in production, integrate with email service or database)
    console.log("Contact form inquiry received:", {
      timestamp: new Date().toISOString(),
      name: body.name,
      email: body.email,
      company: body.company || "Not provided",
      message: body.message,
    });

    // TODO: Send email via service like SendGrid, Nodemailer, or Resend
    // Example with environment variables:
    // const mailService = process.env.MAIL_SERVICE;
    // await sendEmailToAdmin(body);

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for your inquiry. We will contact you within one business day.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "An error occurred processing your request" },
      { status: 500 }
    );
  }
}

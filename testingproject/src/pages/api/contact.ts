import db from "../../lib/db";

export const prerender = false;

// GET: Check API and retrieve contact submissions
export async function GET() {
  try {
    const [rows] = await db.execute(
      `SELECT id, name, email, message, created_at
       FROM contacts
       ORDER BY created_at DESC`
    );

    return new Response(
      JSON.stringify({
        success: true,
        message: "Contacts retrieved successfully!",
        data: rows,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("GET contacts error:", error);

    return new Response(
      JSON.stringify({
        success: false,
        message: "Unable to retrieve contacts.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

// POST: Save a new contact submission
export async function POST({ request }) {
  try {
    const body = await request.json();

    const { name, email, message } = body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "All fields are required.",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Please enter a valid email address.",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Save contact data in MySQL
    const [result] = await db.execute(
      `INSERT INTO contacts (name, email, message)
       VALUES (?, ?, ?)`,
      [cleanName, cleanEmail, cleanMessage]
    );

    return new Response(
      JSON.stringify({
        success: true,
        message: "Your enquiry was submitted successfully!",
        data: {
          id: (result as any).insertId,
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
        },
      }),
      {
        status: 201,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("POST contact error:", error);

    return new Response(
      JSON.stringify({
        success: false,
        message: "Something went wrong while submitting your enquiry.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

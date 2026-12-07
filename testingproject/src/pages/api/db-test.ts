
import db from "../../lib/db";

export const prerender = false;

export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT id, message FROM connection_test"
    );

    return new Response(
      JSON.stringify({
        success: true,
        message: "MySQL connection successful!",
        data: rows,
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("MySQL connection error:", error);

    return new Response(
      JSON.stringify({
        success: false,
        message: "MySQL connection failed.",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}

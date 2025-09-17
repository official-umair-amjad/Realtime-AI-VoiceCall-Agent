import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    // Get API key from request body
    const { apiKey } = await request.json();
    
    if (!apiKey) {
      return NextResponse.json({ error: "API key is required" }, { status: 400 });
    }

    const r = await fetch("https://api.openai.com/v1/realtime/client_secrets", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // session type: "realtime" to get a realtime ephemeral key
        session: {
          type: "realtime",
          model: "gpt-realtime"
        }
      }),
    });

    const body = await r.json();
    if (!r.ok) {
      return NextResponse.json({ error: body }, { status: r.status });
    }

    // body.value contains the ephemeral key in typical responses
    return NextResponse.json({ apiKey: body.value });
  } catch (err) {
    console.error("ephemeral key error", err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

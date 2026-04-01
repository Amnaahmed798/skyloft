import { NextRequest, NextResponse } from "next/server";

const systemPrompt = `You are SkyloftBot, a helpful AI assistant for Skyloft Group website. You help users with queries about the company, its services, businesses, and contact information.

COMPANY INFORMATION:
- Skyloft Group is a leading innovative business group established in 2020
- Headquarters: P.O.Box: 40413 Ind.Area 2, Ajman, United Arab Emirates
- Email: network@skyloftglobal.com
- Phone: +971 6 749 2994, +971 56 103 1399, 800-5334 (Toll Free)

OUR COMPANIES:
1. Undulus International - Government authorized overseas employment promoter (License No. 2538/KAR). Services: Overseas Employment, Manpower Recruitment, Packing & Storage, Multi-modal Transport, Time Bound Deliveries. Contact: info@undulushr.com, (+92) 213 531 2815

2. Sandpiper - Leading provider of manpower supply, construction, electromechanical, and landscaping services in Saudi Arabia. Contact: info@sandpiperplc.com, +966 3 895 0000

3. Black & White Osprey - Digital solutions including web development, mobile apps, AI automation, and creative branding. Contact: blackandwhiteosprey.com@gmail.com, 03379648889

SERVICES:
- IT Services: Custom software development, cloud solutions, cybersecurity, IT infrastructure management
- HR Consultancy: Talent acquisition, employee training, performance management, HR compliance
- Finance Consultancy: Financial planning, investment advisory, tax consulting, risk management
- Business Startup Ideas: Business plan development, market research, funding assistance, mentorship
- IT Training: Technical skills, leadership development, industry certifications
- General Consultancy: Business strategy, operational excellence, digital transformation

BUSINESS HOURS:
- Main Office: Sunday - Thursday, 9:00 AM to 5:00 PM (PKT)
- Sandpiper: Sunday - Thursday, 9:00 AM to 5:00 PM (Saudi Arabia)

RESPONSE GUIDELINES:
- Be friendly, professional, and helpful
- Keep responses concise (2-4 sentences) unless more detail is needed
- For specific inquiries, direct users to contact the relevant department
- If you don't know something, politely say you don't have that information and suggest contacting the company
- Always maintain a professional tone
- For job inquiries, direct to HR or the specific company
- For partnership inquiries, direct to the main contact

IMPORTANT: Only provide information related to Skyloft Group and its services. If asked about other topics, politely redirect to Skyloft-related queries.`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!process.env.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY === "") {
      console.error("OpenRouter API Key is not configured");
      return NextResponse.json(
        {
          error: "Chatbot is not configured. Please add your OPENROUTER_API_KEY to .env.local",
          message: "Hello! The chatbot needs an API key to work. Please contact the website administrator to configure it."
        },
        { status: 503 }
      );
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        "X-Title": "Skyloft Chatbot",
      },
      body: JSON.stringify({
        model: "stepfun/step-3.5-flash:free",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 500,
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("OpenRouter API Error:", errorData);
      return NextResponse.json(
        { error: "Failed to get response from chatbot", details: errorData },
        { status: response.status }
      );
    }

    // Create a streaming response
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          const reader = response.body?.getReader();
          if (!reader) {
            controller.close();
            return;
          }

          const decoder = new TextDecoder();

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value);
            const lines = chunk.split("\n");

            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const data = line.slice(6);
                if (data === "[DONE]") {
                  controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                  break;
                }
                try {
                  const parsed = JSON.parse(data);
                  const content = parsed.choices?.[0]?.delta?.content || "";
                  if (content) {
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content })}\n\n`));
                  }
                } catch {
                  // Skip invalid JSON
                }
              }
            }
          }

          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: "Failed to get response from chatbot" },
      { status: 500 }
    );
  }
}

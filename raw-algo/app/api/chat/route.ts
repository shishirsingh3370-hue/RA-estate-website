import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { message } = await req.json();

        if (!message) {
            return NextResponse.json({ error: "Message is required" }, { status: 400 });
        }

        // TODO: Integrate OpenAI API
        // const completion = await openai.chat.completions.create({...})

        // Mock AI Response
        const mockResponse = `[AI Architect]: I see you're interested in "${message}". Our algorithms suggest a minimalist approach using open floor plans to maximize natural light. Would you like to explore our 'Glass Monolith' blueprints?`;

        return NextResponse.json({ message: mockResponse });
    } catch (error) {
        console.error("Chat error:", error);
        return NextResponse.json({ error: 'Failed to process chat' }, { status: 500 });
    }
}

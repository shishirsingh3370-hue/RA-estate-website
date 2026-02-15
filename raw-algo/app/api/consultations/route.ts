import { NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    projectType: z.string().min(1, "Project type is required"),
    budget: z.string().optional(),
    timeline: z.string().optional(),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const validated = schema.parse(body);

        // TODO: Integrate Resend or Database storage
        // Mock successful booking
        console.log("Booking Request:", validated);

        return NextResponse.json({
            success: true,
            message: "Consultation request received. Our team will contact you shortly."
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.format() }, { status: 400 });
        }
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

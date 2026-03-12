import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const newsletterSchema = z.object({
  email: z
    .string()
    .min(1, 'El email es requerido.')
    .email('El formato de email no es valido.')
    .max(254, 'El email es demasiado largo.')
    .transform((val) => val.toLowerCase().trim()),
});

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Cuerpo de la solicitud invalido.' },
      { status: 400 }
    );
  }

  const parsed = newsletterSchema.safeParse(body);

  if (!parsed.success) {
    const firstError = parsed.error.issues[0]?.message ?? 'Email invalido.';
    return NextResponse.json({ error: firstError }, { status: 422 });
  }

  const { email } = parsed.data;

  // TODO: Integrate with newsletter provider (Mailchimp, Resend, etc.)
  // For now, simulate successful subscription
  // Example: await addSubscriberToMailchimp(email);
  void email; // suppress unused warning until integration is wired

  return NextResponse.json(
    { success: true, message: 'Suscripcion exitosa.' },
    { status: 200 }
  );
}

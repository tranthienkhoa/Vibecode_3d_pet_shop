// NOTE: Add RESEND_API_KEY in .env.local to send real notification emails via Resend.
// Optional: ADMIN_EMAIL (default: hello@3dpetshop.com) and RESEND_FROM_EMAIL (default: onboarding@resend.dev).

interface SendEmailResult {
  sent: boolean;
  reason?: string;
}

async function sendResendEmail(params: {
  to: string;
  subject: string;
  html: string;
}): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey.includes("placeholder")) {
    console.info(
      `[Email] RESEND_API_KEY is not configured in .env.local. Skipping email "${params.subject}" to ${params.to}.`
    );
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  const from = process.env.RESEND_FROM_EMAIL || "3D Pet Shop <onboarding@resend.dev>";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[Email] Resend API error (${response.status}): ${errorText}`);
      return { sent: false, reason: `Resend API error: ${response.status}` };
    }

    return { sent: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`[Email] Failed to send email: ${message}`);
    return { sent: false, reason: message };
  }
}

export async function sendCustomOrderAdminEmail(input: {
  petName: string;
  petType: string;
  size: string;
  note: string;
}): Promise<SendEmailResult> {
  const adminEmail = process.env.ADMIN_EMAIL || "hello@3dpetshop.com";
  const subject = `New Custom Order: ${input.petName} (${input.petType}, ${input.size})`;
  const html = `
    <h2>New Custom 3D Pet Order</h2>
    <p><strong>Pet Name:</strong> ${input.petName}</p>
    <p><strong>Pet Type:</strong> ${input.petType}</p>
    <p><strong>Size:</strong> ${input.size}</p>
    <p><strong>Notes:</strong> ${input.note || "None"}</p>
    <p><strong>Status:</strong> New</p>
  `;

  return sendResendEmail({ to: adminEmail, subject, html });
}

export async function sendOrderConfirmationEmail(input: {
  to: string;
  orderCode: string;
  total: number;
}): Promise<SendEmailResult> {
  const subject = `Order Confirmed: ${input.orderCode} - 3D Pet Shop`;
  const html = `
    <h2>Thank you for your 3D Pet Shop order!</h2>
    <p><strong>Order Code:</strong> ${input.orderCode}</p>
    <p><strong>Total Paid:</strong> $${input.total}</p>
    <p>Your custom 3D pet figurines are queued for our studio.</p>
  `;

  return sendResendEmail({ to: input.to, subject, html });
}

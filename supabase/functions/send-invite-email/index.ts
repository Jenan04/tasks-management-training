import { serve } from "std/http/server";
import { SMTPClient } from "denomailer";
serve(async (req) => {
  try {
    const { email, invite_link } = await req.json();
    const GMAIL_USER = Deno.env.get("GMAIL_USER");
    const GMAIL_APP_PASSWORD = Deno.env.get("GMAIL_APP_PASSWORD");
    const client = new SMTPClient({
      connection: {
        hostname: "smtp.gmail.com",
        port: 465,
        tls: true,
        auth: {
          username: GMAIL_USER,
          password: GMAIL_APP_PASSWORD,
        },
      },
    });
    await client.send({
      from: GMAIL_USER,
      to: email,
      subject: "You're invited to a project 🚀",
      html: `
    <h2>You're invited!</h2>
    <p>Click below to join the project:</p>
    <a href="${invite_link}">Accept Invitation</a>
  `,
    });
    await client.close();
    return new Response(
      JSON.stringify({
        success: true,
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({
        error: err.message,
      }),
      {
        status: 500,
      },
    );
  }
});
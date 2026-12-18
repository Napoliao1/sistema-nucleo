import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ erro: "Método não permitido" });
  }

  try {
    const { assunto, mensagem, emails = [] } = req.body;

    // Núcleo + e-mails extras (cliente, representada), sem vazios/duplicados
    const destinatarios = [
      process.env.EMAIL_DESTINO,
      ...(Array.isArray(emails) ? emails : [emails]),
    ]
      .flatMap((e) => String(e || "").split(/[;,]/))
      .map((e) => e.trim())
      .filter((e) => e.includes("@"));

    const unicos = [...new Set(destinatarios)];

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: unicos.join(", "),
      subject: assunto || "Novo pedido",
      text: mensagem || "",
    });

    return res.status(200).json({ ok: true, enviadoPara: unicos });
  } catch (e) {
    return res.status(500).json({ erro: e.message });
  }
}

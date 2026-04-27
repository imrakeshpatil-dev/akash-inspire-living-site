import nodemailer from "nodemailer";
import { LeadItem } from "@/lib/types";

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_NOTIFICATION_EMAIL } = process.env;

export async function sendLeadNotification(lead: LeadItem) {
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !LEAD_NOTIFICATION_EMAIL) {
    return { skipped: true };
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  });

  await transporter.sendMail({
    from: `Website Leads <${SMTP_USER}>`,
    to: LEAD_NOTIFICATION_EMAIL,
    subject: `New ${lead.type === "quote" ? "Quote" : "Site Visit"} Lead - ${lead.service}`,
    text: [
      `Name: ${lead.fullName}`,
      `Phone: ${lead.phone}`,
      `Email: ${lead.email || "N/A"}`,
      `Service: ${lead.service}`,
      `Type: ${lead.type}`,
      `Budget: ${lead.budget || "N/A"}`,
      `Location: ${lead.location || "N/A"}`,
      `Message: ${lead.message}`
    ].join("\n")
  });

  return { skipped: false };
}

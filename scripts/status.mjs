import fs from "node:fs";
import path from "node:path";

const routes = [
  "/",
  "/about",
  "/services/construction",
  "/services/interiors",
  "/services/real-estate",
  "/portfolio",
  "/blog",
  "/contact",
  "/login",
  "/admin"
];

function readEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return {};

  const rows = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  const values = {};
  for (const row of rows) {
    if (!row || row.startsWith("#") || !row.includes("=")) continue;
    const index = row.indexOf("=");
    const key = row.slice(0, index).trim();
    const value = row.slice(index + 1).trim();
    if (key) values[key] = value;
  }

  return values;
}

async function checkRoute(baseUrl, route) {
  try {
    const response = await fetch(`${baseUrl}${route}`, { redirect: "manual" });
    return `${response.status} ${route}`;
  } catch {
    return `DOWN ${route}`;
  }
}

async function main() {
  const envLocal = readEnvLocal();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || envLocal.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const phone = process.env.NEXT_PUBLIC_PHONE || envLocal.NEXT_PUBLIC_PHONE || "+919347114994";
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP || envLocal.NEXT_PUBLIC_WHATSAPP || "+919347114994";
  const authEmail = process.env.AUTH_ADMIN_EMAIL || envLocal.AUTH_ADMIN_EMAIL || "admin@example.com";

  console.log("AKASH INSPIRE LIVING - STATUS");
  console.log(`Base URL: ${baseUrl}`);
  console.log(`Contact Phone: ${phone}`);
  console.log(`WhatsApp: ${whatsapp}`);
  console.log(`Admin Login: ${authEmail}`);
  console.log("");

  const results = await Promise.all(routes.map((route) => checkRoute(baseUrl, route)));
  console.log("Route Health:");
  for (const line of results) {
    console.log(`- ${line}`);
  }
}

main().catch((error) => {
  console.error("Status check failed:", error?.message || error);
  process.exit(1);
});

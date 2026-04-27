import { LeadItem } from "@/lib/types";

interface CrmProviderResult {
  provider: "google-sheets" | "hubspot" | "zoho";
  ok: boolean;
  status?: number;
  message: string;
}

function splitName(fullName: string) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return { firstName: parts[0], lastName: "Lead" };
  return {
    firstName: parts.slice(0, -1).join(" "),
    lastName: parts[parts.length - 1]
  };
}

async function pushToGoogleSheets(lead: LeadItem): Promise<CrmProviderResult> {
  const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhook) {
    return { provider: "google-sheets", ok: false, message: "Skipped: GOOGLE_SHEETS_WEBHOOK_URL not configured" };
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...lead,
        createdAt: new Date().toISOString(),
        channel: "website"
      })
    });

    if (!response.ok) {
      return {
        provider: "google-sheets",
        ok: false,
        status: response.status,
        message: `Sheets webhook failed with status ${response.status}`
      };
    }

    return { provider: "google-sheets", ok: true, status: response.status, message: "Synced" };
  } catch (error) {
    return {
      provider: "google-sheets",
      ok: false,
      message: error instanceof Error ? error.message : "Sheets sync failed"
    };
  }
}

async function pushToHubSpot(lead: LeadItem): Promise<CrmProviderResult> {
  const token = process.env.HUBSPOT_ACCESS_TOKEN;
  if (!token) {
    return { provider: "hubspot", ok: false, message: "Skipped: HUBSPOT_ACCESS_TOKEN not configured" };
  }

  const { firstName, lastName } = splitName(lead.fullName);

  try {
    const response = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        properties: {
          email: lead.email,
          firstname: firstName,
          lastname: lastName,
          phone: lead.phone,
          company: "Akash Inspire Living Lead",
          lead_source: lead.source,
          hs_lead_status: "NEW",
          message: lead.message,
          budget: lead.budget,
          city: lead.location,
          service_interest: lead.service,
          inquiry_type: lead.type
        }
      })
    });

    if (response.ok || response.status === 409) {
      return {
        provider: "hubspot",
        ok: true,
        status: response.status,
        message: response.status === 409 ? "Already exists in HubSpot" : "Synced"
      };
    }

    const payload = await response.text();
    return {
      provider: "hubspot",
      ok: false,
      status: response.status,
      message: `HubSpot sync failed: ${payload.slice(0, 220)}`
    };
  } catch (error) {
    return { provider: "hubspot", ok: false, message: error instanceof Error ? error.message : "HubSpot sync failed" };
  }
}

async function pushToZoho(lead: LeadItem): Promise<CrmProviderResult> {
  const token = process.env.ZOHO_ACCESS_TOKEN;
  if (!token) {
    return { provider: "zoho", ok: false, message: "Skipped: ZOHO_ACCESS_TOKEN not configured" };
  }

  const zohoDomain = process.env.ZOHO_API_DOMAIN || "https://www.zohoapis.in";
  const { firstName, lastName } = splitName(lead.fullName);

  try {
    const response = await fetch(`${zohoDomain}/crm/v2/Leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Zoho-oauthtoken ${token}`
      },
      body: JSON.stringify({
        data: [
          {
            First_Name: firstName,
            Last_Name: lastName || "Lead",
            Phone: lead.phone,
            Email: lead.email,
            Company: "Akash Inspire Living",
            Lead_Source: "Website",
            Lead_Status: "Not Contacted",
            City: lead.location,
            Description: `Service: ${lead.service} | Type: ${lead.type} | Budget: ${lead.budget || "N/A"} | Message: ${lead.message}`
          }
        ],
        trigger: ["workflow", "approval"]
      })
    });

    if (!response.ok) {
      const payload = await response.text();
      return {
        provider: "zoho",
        ok: false,
        status: response.status,
        message: `Zoho sync failed: ${payload.slice(0, 220)}`
      };
    }

    return { provider: "zoho", ok: true, status: response.status, message: "Synced" };
  } catch (error) {
    return { provider: "zoho", ok: false, message: error instanceof Error ? error.message : "Zoho sync failed" };
  }
}

export async function syncLeadToCrm(lead: LeadItem) {
  const results = await Promise.all([pushToGoogleSheets(lead), pushToHubSpot(lead), pushToZoho(lead)]);

  const synced = results.filter((item) => item.ok).map((item) => item.provider);
  const failed = results.filter((item) => !item.ok).map((item) => `${item.provider}: ${item.message}`);

  return {
    synced,
    failed,
    results
  };
}

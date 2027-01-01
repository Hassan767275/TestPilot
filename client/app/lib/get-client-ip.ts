import "server-only"
import { headers } from "next/headers";

export default async function getClientIp() {
  const h = await headers();

  const forwarded = h.get("x-forwarded-for") ?? "";
  const clientIp = forwarded.split(",")[0].trim() || "unknown";
  return clientIp;
}

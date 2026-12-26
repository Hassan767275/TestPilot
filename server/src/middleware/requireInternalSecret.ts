import { timingSafeEqual } from "node:crypto";
import type { Request, Response, NextFunction } from "express";

const SECRET = process.env.INTERNAL_API_SECRET ?? "";

export default function requireInternalSecret(req: Request, res: Response, next: NextFunction) {
  const sent = req.get("x-internal-secret") ?? "";

  const secretBytes = Buffer.from(SECRET);
  const sentBytes = Buffer.from(sent);

  const ok =
    secretBytes.length > 0 &&
    secretBytes.length === sentBytes.length &&
    timingSafeEqual(secretBytes, sentBytes);

  if (!ok) {
    return res.status(401).json({ error: "Unauthorized"})
  }
  next()
}

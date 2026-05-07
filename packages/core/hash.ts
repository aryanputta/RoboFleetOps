import { createHash } from "crypto";

export const hashPayload = (value: unknown): string => {
  return createHash("sha256").update(JSON.stringify(value)).digest("hex");
};

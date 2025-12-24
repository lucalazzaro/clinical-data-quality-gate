import { z } from "zod";

export const NormalizedRecordSchema = z.object({
  id: z.string().min(1),
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  sex: z.enum(["M", "F", "X"]).optional(),
  phone: z.string().min(6).optional(),
  email: z.string().email().optional(),
  smoker: z.enum(["YES", "NO", "UNKNOWN"]).optional(),
  allergies: z.array(z.string().min(1)).optional(),
  notes: z.string().optional(),
  lastVisit: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export const CriticalFields = ["firstName", "lastName", "dob"] as const;

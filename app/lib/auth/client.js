import { createAuthClient } from "@neon/auth";

// Neon Auth's service URL is public. No database or session secret belongs here.
export const authClient = createAuthClient("https://ep-fancy-salad-bin5c0ds.neonauth.c-5.ap-southeast-1.aws.neon.tech/neondb/auth");

import "server-only";

/** Server-side feature flags: which integrations are configured. Never exposes secret values. */
export const env = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  supabaseServiceKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  encryptionKey: process.env.DATA_ENCRYPTION_KEY || "",
  ipSalt: process.env.IP_HASH_SALT || "",
  resendKey: process.env.RESEND_API_KEY || "",
  emailFrom: process.env.EMAIL_FROM || "",
  adminEmail: process.env.ADMIN_NOTIFICATION_EMAIL || "",
  placesKey: process.env.GOOGLE_PLACES_API_KEY || "",
  placeId: process.env.GOOGLE_PLACE_ID || "",
  // Used to find the Google Business Profile automatically when GOOGLE_PLACE_ID is not set
  placeQuery: process.env.GOOGLE_PLACE_QUERY || "Dina Griman Licensed Insurance Broker Winnipeg",
  calendarId: process.env.GOOGLE_CALENDAR_ID || "",
  gsaEmail: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || "",
  gsaKey: (process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY || "").replace(/\\n/g, "\n"),
  turnstileSecret: process.env.TURNSTILE_SECRET_KEY || "",
  cronSecret: process.env.CRON_SECRET || "",
};

export const features = {
  get database() { return Boolean(env.supabaseUrl && env.supabaseAnonKey && env.supabaseServiceKey && env.encryptionKey); },
  get email() { return Boolean(env.resendKey && env.emailFrom); },
  get places() { return Boolean(env.placesKey); },
  get calendar() { return Boolean(env.calendarId && env.gsaEmail && env.gsaKey); },
  get turnstile() { return Boolean(env.turnstileSecret && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY); },
};

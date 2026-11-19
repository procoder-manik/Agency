// Startup file for Node.js hosting (Hostinger, cPanel "Setup Node.js App", a VPS with pm2, ...).
// Point the hosting panel's "startup file" / "entry point" at this file.
require("./load-env");

process.env.NODE_ENV = "production";
// Linux sets HOSTNAME to the machine name; the Next.js server would then listen only on that name.
// Listen on every address instead, unless HOST_BIND says otherwise.
process.env.HOSTNAME = process.env.HOST_BIND || "0.0.0.0";
process.env.PORT = process.env.PORT || "3000";

if (!process.env.DATABASE_URL) console.warn("[start] DATABASE_URL is not set. Add it in the hosting panel or in the .env file.");
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16) console.warn("[start] JWT_SECRET is missing or shorter than 16 characters. Admin sign-in will not work until you set it.");

require("./server.js");

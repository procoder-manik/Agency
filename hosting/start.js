// Startup file for Node.js hosting (Hostinger, cPanel "Setup Node.js App", a VPS with pm2, ...).
// Point the hosting panel's "startup file" / "entry point" at this file.
require("./load-env");
process.chdir(__dirname); // uploads are saved in ./storage next to this file
process.env.NODE_ENV = "production";
// Linux sets HOSTNAME to the machine name; the Next.js server would then listen only on that name.
process.env.HOSTNAME = process.env.HOST_BIND || "0.0.0.0";
process.env.PORT = process.env.PORT || "3000";

if (!process.env.MONGODB_URI) console.warn("[start] MONGODB_URI is not set. The site shows starter content and nothing can be saved. Add it in the hosting panel or in the .env file.");
if (!process.env.JWT_SECRET) console.warn("[start] JWT_SECRET is not set. Admin sign-in will not work until you add it (a long random text, 32+ characters).");

require("./server.js");

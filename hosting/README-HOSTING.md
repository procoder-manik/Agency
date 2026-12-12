# হোস্টিংয়ে আপলোড করার নির্দেশনা

এই zip পুরো ওয়েবসাইট, চালানোর জন্য তৈরি। আলাদা করে build করতে হবে না।

## যা লাগবে
- **Node.js হোস্টিং** (Node.js 20 বা 22): Hostinger Business/Cloud-এর "Node.js Web App", cPanel-এর "Setup Node.js App", বা VPS। সাধারণ PHP/WordPress হোস্টিংয়ে চলবে না।
- **MongoDB ডাটাবেস** (ফ্রি MongoDB Atlas চলবে)। পোর্টফোলিওর ডাটাবেসটা ব্যবহার করবেন না, আলাদা নাম দিন, যেমন `nextgen-agency`।

## ধাপে ধাপে
1. zip আপলোড করে File Manager-এ **Extract** করুন (লুকানো `.next` ফোল্ডারসহ সব কিছু)।
2. `env.example` কপি করে নাম দিন `.env`, তারপর অন্তত এগুলো বসান:
   `MONGODB_URI`, `JWT_SECRET` (৩২+ অক্ষর), `NEXT_PUBLIC_SITE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`।
   চাইলে `.env`-এর বদলে হোস্টিং প্যানেলের Environment variables-এ দিন।
3. হোস্টিং প্যানেলে **Startup file:** `start.js`, **Node.js version:** 20 বা 22। তারপর Start।
4. `আপনার-ডোমেইন/admin` খুলে ওই ইমেইল ও পাসওয়ার্ডে ঢুকুন। ড্যাশবোর্ডে **Load starter content** চাপলে সব সার্ভিস, প্যাকেজ, প্রজেক্ট, ব্লগ ও FAQ ডাটাবেসে বসে যাবে।
5. `আপনার-ডোমেইন/api/health` খুলে `"database":"connected"` আছে কিনা দেখুন।

## পরে কিছু বদলাতে চাইলে
- **লেখা, ছবি, সার্ভিস, প্রজেক্ট, পিচ সাইট, রং, মেনু:** `/admin` থেকে বদলান। আবার আপলোড লাগবে না।
- **কোড বদলালে:** নতুন zip-এর ফাইল পুরনোর জায়গায় বসান, কিন্তু নিজের **`.env` ফাইল আর `storage` ফোল্ডার রেখে দিন** (আপলোড করা ছবি `storage`-এ থাকে)। তারপর অ্যাপ Restart করুন।

## সাবস্ক্রিপশন রিমাইন্ডার (ঐচ্ছিক)
প্যানেলের Cron job-এ দিনে একবার: `curl -H "Authorization: Bearer আপনার_CRON_SECRET" https://আপনার-ডোমেইন/api/cron/subscriptions`

## সমস্যা হলে
- **সাইট খুলছে না / 502:** Startup file `start.js` কিনা আর Node.js 20+ কিনা দেখুন।
- **লগইন হচ্ছে না:** `JWT_SECRET` দেওয়া আছে কিনা দেখুন।
- **ডাটাবেস error:** MongoDB Atlas-এর Network Access-এ হোস্টিংয়ের IP (বা `0.0.0.0/0`) যোগ করুন।

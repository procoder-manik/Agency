/* The agency's own articles. Published in English; `bn` holds the Bangla version, shown at /blog/<slug>/bn. */
const post = (slug, category, publishedAt, tags, en, bn, extra = {}) => ({ slug, kind: 'article', category, publishedAt, tags, published: true, featured: false, cover: `/blog/${slug}.png`, ...en, bn, ...extra });

export const posts = [
  post('who-owns-your-domain-and-logins', 'guides', '2026-12-16', ['ownership', 'domains', 'planning'], {
    title: 'Who really owns your website? Check these seven logins',
    excerpt: 'Many business owners find out they do not control their own domain on the day they need to. Ten minutes today prevents that.',
    content: `You paid for the website. That does not mean you can move it, change it or even keep it. Control sits with whoever holds the logins, and in a lot of small businesses that is a freelancer from four years ago.

**The short answer:** you own your website when the domain, the hosting, the site admin, the email, the analytics, the Google Business Profile and the ad accounts are all registered to an email address your business controls. If any of the seven is in somebody else's name, fix it while you are still on good terms.

## The seven logins to check

| Login | What you lose without it | How to check |
|---|---|---|
| Domain registrar | The address itself, and your email with it | Search your domain on a WHOIS site, then sign in to the registrar shown |
| Hosting | The files and the database | Ask who receives the hosting invoice |
| Site admin | The ability to edit or export | Look for an administrator account in your name |
| Business email | Every password reset you will ever need | Find out who the admin of Google Workspace or Microsoft 365 is |
| Analytics and Search Console | Years of history that cannot be rebuilt | Open the access settings and look for "owner" |
| Google Business Profile | Your place on the map, and your reviews | Check who is listed as primary owner |
| Ad accounts | Past campaigns and what they taught you | Make sure the account is yours and the agency is a guest |

Start at the top. The domain matters most, because almost everything else can be rebuilt and a lost domain often cannot.

## How it goes wrong

Nobody usually means harm. A developer registers the domain in their own account because it is quicker. The business grows, the developer moves on, and the renewal notice goes to an inbox nobody reads.

Then one morning the website and the email stop together.

## How to take control without a fight

1. **Create one business address for accounts**, something like accounts@yourdomain, and give two people access.
2. **Ask for a transfer, not a password.** Registrars let one account push a domain to another. It is cleaner than sharing a login.
3. **Make yourself the owner and the helper an editor.** This works in analytics, Search Console, the business profile and ad accounts.
4. **Turn on two-step sign-in** and keep the recovery codes somewhere that is not the same phone.
5. **Put renewals on a company card** and switch on automatic renewal for the domain.

A message you can send today: *"We are tidying up our accounts. Could you move the domain and hosting to our address this week? Happy to pay for your time."*

## What to ask before you hire anyone

Ask three things: whose name will the domain be in, who owns the code, and what do I receive on the last day. Good answers are short. If the reply is that you never need to worry about it, worry about it.

## Frequently asked questions

### My old developer does not reply. What can I do?

Contact the registrar shown in the WHOIS record. With proof that the business is yours, such as invoices and registration papers, many registrars have a recovery process. It takes time, so start before the renewal date.

### Is it fine for an agency to manage my hosting?

Yes, if the account is in your name or can be handed over on request. Managing is a service. Owning is something else.

### How often should I check this?

Once a year, and every time someone who had access leaves.`,
  }, {
    title: 'আপনার ওয়েবসাইটের আসল মালিক কে? এই সাতটি লগইন দেখে নিন',
    excerpt: 'অনেক ব্যবসায়ী প্রয়োজনের দিনেই জানতে পারেন, ডোমেইনটা তাঁর হাতে নেই। আজ দশ মিনিট দিলে সেই ঝামেলা আর হবে না।',
    content: `ওয়েবসাইটের টাকা আপনি দিয়েছেন। কিন্তু তাতেই সেটা সরানো, বদলানো বা ধরে রাখার ক্ষমতা আপনার হাতে আসে না। ক্ষমতা তার হাতে, যার কাছে লগইন আছে। অনেক ছোট ব্যবসায় সেই মানুষটি চার বছর আগের কোনো ফ্রিল্যান্সার।

**সংক্ষেপে উত্তর:** ডোমেইন, হোস্টিং, সাইটের অ্যাডমিন, ইমেইল, অ্যানালিটিক্স, Google Business Profile আর বিজ্ঞাপনের অ্যাকাউন্ট, এই সাতটি যদি আপনার ব্যবসার নিজের ইমেইলে খোলা থাকে, তবেই ওয়েবসাইট আপনার। একটিও অন্যের নামে থাকলে সম্পর্ক ভালো থাকতেই ঠিক করে নিন।

## যে সাতটি লগইন দেখবেন

| লগইন | না থাকলে কী হারাবেন | কীভাবে দেখবেন |
|---|---|---|
| ডোমেইন রেজিস্ট্রার | ঠিকানাটাই, সাথে ইমেইলও | কোনো WHOIS সাইটে ডোমেইন খুঁজুন, তারপর সেই রেজিস্ট্রারে লগইন করুন |
| হোস্টিং | ফাইল আর ডেটাবেস | হোস্টিংয়ের বিল কার কাছে যায় জিজ্ঞেস করুন |
| সাইটের অ্যাডমিন | বদলানো বা কপি নেওয়ার সুযোগ | আপনার নামে administrator অ্যাকাউন্ট আছে কি না দেখুন |
| ব্যবসার ইমেইল | ভবিষ্যতের সব পাসওয়ার্ড রিসেট | Google Workspace বা Microsoft 365-এর অ্যাডমিন কে জানুন |
| অ্যানালিটিক্স ও Search Console | কয়েক বছরের হিসাব, যা আর ফেরে না | অ্যাক্সেস সেটিংসে "owner" কে দেখুন |
| Google Business Profile | ম্যাপে আপনার জায়গা আর রিভিউ | primary owner কে দেখুন |
| বিজ্ঞাপনের অ্যাকাউন্ট | আগের ক্যাম্পেইন ও তার শিক্ষা | অ্যাকাউন্ট আপনার, এজেন্সি শুধু অতিথি কি না দেখুন |

উপর থেকে শুরু করুন। ডোমেইন সবচেয়ে জরুরি, কারণ বাকি প্রায় সব আবার বানানো যায়, হারানো ডোমেইন অনেক সময় আর ফেরে না।

## গোলমালটা কীভাবে হয়

সাধারণত কারও খারাপ উদ্দেশ্য থাকে না। তাড়াতাড়ি হবে বলে ডেভেলপার নিজের অ্যাকাউন্টে ডোমেইন কেনেন। ব্যবসা বড় হয়, তিনি অন্য কাজে চলে যান, আর নবায়নের নোটিশ এমন ইনবক্সে যায় যা কেউ খোলে না।

তারপর একদিন সকালে ওয়েবসাইট আর ইমেইল একসাথে বন্ধ।

## ঝগড়া ছাড়া নিয়ন্ত্রণ নেওয়ার উপায়

1. **অ্যাকাউন্টের জন্য ব্যবসার একটি ইমেইল খুলুন**, যেমন accounts@আপনারডোমেইন, আর দুজনকে অ্যাক্সেস দিন।
2. **পাসওয়ার্ড নয়, ট্রান্সফার চান।** এক অ্যাকাউন্ট থেকে আরেক অ্যাকাউন্টে ডোমেইন পাঠানো যায়। লগইন ভাগ করার চেয়ে এটা পরিষ্কার।
3. **নিজে owner হোন, সাহায্যকারীকে editor রাখুন।** অ্যানালিটিক্স, Search Console, বিজনেস প্রোফাইল, বিজ্ঞাপন, সবখানেই এটা হয়।
4. **দুই ধাপের লগইন চালু করুন**, আর recovery code সেই একই ফোনে রাখবেন না।
5. **নবায়ন কোম্পানির কার্ডে দিন**, ডোমেইনের auto-renewal চালু রাখুন।

আজই যে মেসেজটা পাঠাতে পারেন: *"আমরা অ্যাকাউন্টগুলো গুছিয়ে নিচ্ছি। এই সপ্তাহে ডোমেইন আর হোস্টিং আমাদের ঠিকানায় দিয়ে দেবেন? আপনার সময়ের টাকা আমরা দেব।"*

## কাউকে কাজ দেওয়ার আগে কী জিজ্ঞেস করবেন

তিনটি প্রশ্ন: ডোমেইন কার নামে হবে, কোডের মালিক কে, আর শেষ দিনে আমি কী কী হাতে পাব। ভালো উত্তর ছোট হয়। কেউ যদি বলেন "এ নিয়ে ভাবতে হবে না", তখনই ভাবুন।

## সাধারণ প্রশ্ন

### আগের ডেভেলপার উত্তর দেন না। কী করব?

WHOIS-এ যে রেজিস্ট্রারের নাম আছে, তাদের সাথে যোগাযোগ করুন। ব্যবসা যে আপনার, তার প্রমাণ (বিল, রেজিস্ট্রেশনের কাগজ) দিলে অনেক রেজিস্ট্রার ডোমেইন ফেরানোর ব্যবস্থা করে। সময় লাগে, তাই নবায়নের তারিখের আগেই শুরু করুন।

### এজেন্সি আমার হোস্টিং দেখাশোনা করলে সমস্যা আছে?

না, যদি অ্যাকাউন্ট আপনার নামে থাকে বা চাইলেই বুঝিয়ে দেয়। দেখাশোনা একটা সেবা। মালিকানা আলাদা জিনিস।

### কতদিন পর পর দেখব?

বছরে একবার, আর অ্যাক্সেস ছিল এমন কেউ চলে গেলে তখনই।`,
  }, { featured: true }),

  post('answer-new-leads-in-five-minutes', 'ai-automation', '2026-12-13', ['leads', 'automation', 'crm'], {
    title: 'How to answer every new lead in five minutes, even at dinner',
    excerpt: 'The first business to reply often gets the job. Here is a simple set-up that replies for you, without pretending to be you.',
    content: `Someone fills in your form at 8:40 in the evening. They fill in two more, on two other websites, before 8:45. Whoever replies first starts the conversation. The others join it late.

**The short answer:** connect your form to an automatic reply that confirms the request, asks one useful question and offers a time to talk. Send yourself an alert at the same moment. A person takes over from there.

## What the first reply has to do

It has three jobs and none of them is selling.

- **Confirm** that a real business received the message.
- **Ask one question** that moves things forward, such as the postcode or a photo of the problem.
- **Say when** a person will be in touch, and mean it.

Here is one you can copy:

> Hi Sara, we have your request about the leaking boiler. Could you send a photo of the label on the front? Someone from our team will call you before 9:30 tomorrow. If water is running, ring 01234 567890 now.

No "valued customer", no logo the size of a billboard. It reads like a person because a person wrote it, once.

## The set-up, step by step

1. **The form** sends each request to one place: a CRM, or a spreadsheet if you are just starting.
2. **An automation tool** such as n8n, Make or Zapier watches that place.
3. **The reply** goes out by email, or by WhatsApp or text if the person chose that.
4. **The alert** reaches whoever is on duty, with the phone number ready to tap.
5. **The reminder** fires if nobody has marked the lead as answered by the next morning.

Step five is the one people skip, and it is the one that saves jobs.

## Where AI helps, and where it should stay out

| Good use | Leave to a person |
|---|---|
| Sorting requests by type and urgency | Quoting a price |
| Pulling the address and phone number out of a long message | Promising a date |
| Drafting a reply for you to approve | Handling a complaint |
| Summarising a call into your CRM | Saying no |

A useful rule: if a wrong answer would cost money or trust, a person presses send.

## Mistakes we see often

**Sending the same reply to everyone.** A quote request and a job application should not get the same message. One question on the form is enough to split them.

**Replying from a no-reply address.** You have just asked them a question. Let them answer it.

**Never testing it.** Fill in your own form once a month. Forms stop working without telling anyone.

## Frequently asked questions

### Will people mind an automatic message?

Not if it is honest and useful. They mind silence more. Do not sign it as if someone typed it at midnight.

### What does this cost to run?

For a small business with modest volume, the tools often fit inside a free or entry-level plan. The main cost is setting it up once.

### Do I need a CRM first?

No. Begin with a sheet that has five columns: name, contact, request, date, status. Move to a CRM when two people need to work in it at the same time.`,
  }, {
    title: 'রাতের খাবারের সময়ও প্রতিটি নতুন লিডের উত্তর দিন পাঁচ মিনিটে',
    excerpt: 'যে আগে উত্তর দেয়, কাজটা অনেক সময় সে-ই পায়। সহজ একটা ব্যবস্থা দেখুন, যা আপনার হয়ে উত্তর দেবে, আপনি সাজার ভান না করেই।',
    content: `রাত ৮টা ৪০। কেউ আপনার ফর্ম পূরণ করলেন। ৮টা ৪৫-এর আগেই তিনি আরও দুটি ওয়েবসাইটে একই কাজ করলেন। যে আগে উত্তর দেবে, কথা শুরু হবে তার সাথে। বাকিরা দেরিতে যোগ দেবে।

**সংক্ষেপে উত্তর:** ফর্মের সাথে একটি স্বয়ংক্রিয় উত্তর জুড়ে দিন, যা অনুরোধ পাওয়ার কথা জানাবে, একটি কাজের প্রশ্ন করবে আর কথা বলার সময় দেবে। একই মুহূর্তে আপনার কাছেও খবর যাবে। এরপর মানুষ দায়িত্ব নেবে।

## প্রথম উত্তরের কাজ কী

কাজ তিনটি, তার একটিও বিক্রি নয়।

- **জানানো** যে সত্যিকারের একটি ব্যবসা মেসেজটা পেয়েছে।
- **একটি প্রশ্ন করা**, যাতে কাজ এগোয়। যেমন এলাকা, বা সমস্যার ছবি।
- **কখন মানুষ যোগাযোগ করবে বলা**, আর সেই কথা রাখা।

এটা কপি করে নিতে পারেন:

> হ্যালো সারা, আপনার বয়লার থেকে পানি পড়ার অনুরোধটা পেয়েছি। সামনের লেবেলের একটা ছবি পাঠাবেন? আমাদের টিমের একজন কাল সকাল ৯:৩০-এর আগে কল করবেন। পানি বেশি পড়লে এখনই ফোন করুন।

"সম্মানিত গ্রাহক" নেই, বিশাল লোগো নেই। পড়তে মানুষের মতো লাগে, কারণ মানুষই লিখেছে, একবার।

## ধাপে ধাপে ব্যবস্থাটি

1. **ফর্ম** প্রতিটি অনুরোধ এক জায়গায় পাঠাবে: CRM, অথবা শুরুতে একটা স্প্রেডশিট।
2. **অটোমেশন টুল**, যেমন n8n, Make বা Zapier, সেই জায়গায় নজর রাখবে।
3. **উত্তর** যাবে ইমেইলে, অথবা গ্রাহক চাইলে WhatsApp বা SMS-এ।
4. **খবর** যাবে দায়িত্বে থাকা মানুষের কাছে, ফোন নম্বরে চাপ দিলেই কল।
5. **মনে করিয়ে দেওয়া**, যদি পরদিন সকাল পর্যন্ত কেউ উত্তর না দিয়ে থাকেন।

পাঁচ নম্বর ধাপটা সবাই বাদ দেন, অথচ কাজ বাঁচায় সেটাই।

## AI কোথায় কাজে লাগে, কোথায় নয়

| ভালো ব্যবহার | মানুষের জন্য রাখুন |
|---|---|
| অনুরোধের ধরন ও জরুরি কি না আলাদা করা | দাম বলা |
| লম্বা মেসেজ থেকে ঠিকানা ও নম্বর বের করা | তারিখের কথা দেওয়া |
| উত্তরের খসড়া লেখা, আপনি দেখে পাঠাবেন | অভিযোগ সামলানো |
| কলের সারাংশ CRM-এ রাখা | "না" বলা |

একটা সহজ নিয়ম: ভুল উত্তরে টাকা বা বিশ্বাস নষ্ট হলে send বাটন মানুষ চাপবে।

## যেসব ভুল বারবার দেখি

**সবাইকে একই উত্তর।** দাম জানতে চাওয়া আর চাকরির আবেদন এক মেসেজ পেতে পারে না। ফর্মে একটি প্রশ্নই এদের আলাদা করে।

**no-reply ঠিকানা থেকে পাঠানো।** এইমাত্র প্রশ্ন করলেন, উত্তর দেওয়ার সুযোগও দিন।

**কখনো পরীক্ষা না করা।** মাসে একবার নিজের ফর্ম নিজে পূরণ করুন। ফর্ম নষ্ট হলে কাউকে জানায় না।

## সাধারণ প্রশ্ন

### স্বয়ংক্রিয় মেসেজে মানুষ বিরক্ত হবে না?

সৎ আর কাজের হলে হবে না। চুপ থাকলেই বরং বিরক্ত হয়। মাঝরাতে কেউ নিজে টাইপ করেছে, এমন ভান করবেন না।

### চালাতে খরচ কত?

ছোট ব্যবসার অল্প মেসেজের জন্য টুলগুলোর ফ্রি বা শুরুর প্ল্যানেই অনেক সময় হয়ে যায়। মূল খরচ একবার বানিয়ে নেওয়ার।

### আগে কি CRM লাগবে?

না। পাঁচ কলামের একটা শিট দিয়ে শুরু করুন: নাম, যোগাযোগ, অনুরোধ, তারিখ, অবস্থা। একসাথে দুজনের কাজ করতে হলে তখন CRM নিন।`,
  }),

  post('contact-form-people-finish', 'marketing', '2026-12-10', ['forms', 'conversion', 'copywriting'], {
    title: 'How to build a contact form people actually finish',
    excerpt: 'Every field is a small favour you ask of a stranger. Ask for fewer, explain the odd ones and say what happens next.',
    content: `Open your own contact page on a phone and fill in the form with one thumb. Most owners have never done it. Many stop before the end, which is roughly what their visitors do.

**The short answer:** ask for a name, one way to reply and what they need. Label every field, put the labels above the boxes, name the button after what it does, and tell people when they will hear back.

## Which fields earn their place

Ask one question about each: *would we reply differently without it?*

| Field | Keep it? | Why |
|---|---|---|
| Name | Yes | You need something to call them |
| Email or phone | One, their choice | Asking for both loses people who dislike calls |
| What do you need? | Yes | This is the message |
| Postcode | If you travel to customers | It decides whether you can help |
| Budget | Sometimes | Offer ranges and a "not sure" |
| Company size | Rarely | Ask on the call |
| How did you hear about us? | No | Your analytics can tell you most of it |

## Words that help

**Labels** stay visible above the box. Grey text inside a box vanishes as soon as someone types, and then they forget what was asked.

**The button** says what will happen. "Send my question" beats "Submit".

**The line under the button** removes the last doubt: "We reply within one business day. No newsletter."

**The error message** says what to fix: "This phone number is missing a digit", not "Invalid input".

## Small things that matter on a phone

- The number keyboard opens for phone numbers, and the email keyboard for email.
- The browser is allowed to fill in names and addresses by itself.
- Boxes are tall enough for a thumb.
- What people typed is still there after an error.

That last one sounds obvious. Test it.

## After they press send

The thank-you page is the most read and least designed page on many sites. Use it. Say what happens next, when, and from whom. Offer one thing to do meanwhile: look at a similar project, or pick a time to talk.

## A ten-minute review

1. Fill in the form on your phone, standing up.
2. Count the fields. Remove one.
3. Make a mistake on purpose and read the error.
4. Send it, and time how long until something reaches your inbox.
5. Read the thank-you message as if you had never heard of the company.

## Frequently asked questions

### Should I use a long form to filter out bad leads?

A longer form filters out busy people, and they are often the good ones. Filter with one clear sentence about who you work with and a price range.

### Do I need a captcha?

Try a hidden field and a time check first. They stop most simple spam without bothering anyone. Add a visible check only if that fails.

### Is a form better than a phone number?

Offer both. Some people will never call, and others will never type.`,
  }, {
    title: 'এমন কন্টাক্ট ফর্ম বানান, যা মানুষ শেষ পর্যন্ত পূরণ করে',
    excerpt: 'প্রতিটি ঘর মানে অচেনা একজনের কাছে ছোট একটা অনুরোধ। কম চান, অদ্ভুত প্রশ্নের কারণ বলুন, আর এরপর কী হবে জানান।',
    content: `ফোনে নিজের কন্টাক্ট পেজ খুলুন, এক আঙুলে ফর্মটা পূরণ করুন। বেশির ভাগ মালিক কখনো এটা করেননি। অনেকে মাঝপথে থেমে যান, তাঁদের ভিজিটররাও ঠিক তাই করে।

**সংক্ষেপে উত্তর:** নাম, উত্তর পাঠানোর একটি উপায় আর কী দরকার, এই তিনটি চান। প্রতিটি ঘরের উপরে লেবেল দিন, বাটনে লিখুন কী হবে, আর কবে উত্তর পাবে জানিয়ে দিন।

## কোন ঘরগুলো রাখবেন

প্রতিটি ঘর নিয়ে একটি প্রশ্ন করুন: *এটা না জানলে কি আমাদের উত্তর বদলাত?*

| ঘর | রাখবেন? | কেন |
|---|---|---|
| নাম | হ্যাঁ | ডাকার জন্য কিছু লাগে |
| ইমেইল বা ফোন | একটি, তাদের পছন্দে | দুটোই চাইলে যারা কল পছন্দ করে না তারা চলে যায় |
| কী দরকার? | হ্যাঁ | এটাই আসল মেসেজ |
| এলাকা | আপনি গ্রাহকের কাছে গেলে | সাহায্য করতে পারবেন কি না এতে ঠিক হয় |
| বাজেট | মাঝে মাঝে | কয়েকটি সীমা দিন, সাথে "নিশ্চিত নই" |
| কোম্পানির আকার | কদাচিৎ | কলে জিজ্ঞেস করুন |
| আমাদের কথা কোথায় শুনলেন? | না | এর বেশির ভাগ অ্যানালিটিক্সেই আছে |

## যে কথাগুলো কাজে দেয়

**লেবেল** ঘরের উপরে থাকবে, সব সময় দেখা যাবে। ঘরের ভেতরের ধূসর লেখা টাইপ করলেই হারিয়ে যায়, তখন মনে থাকে না কী চাওয়া হয়েছিল।

**বাটনে** লেখা থাকবে কী হবে। "Submit"-এর চেয়ে "আমার প্রশ্ন পাঠান" ভালো।

**বাটনের নিচের লাইন** শেষ দ্বিধাটা সরায়: "এক কর্মদিবসের মধ্যে উত্তর দিই। কোনো নিউজলেটার পাঠাই না।"

**ভুলের বার্তা** বলবে কী ঠিক করতে হবে: "ফোন নম্বরে একটি সংখ্যা কম আছে", "Invalid input" নয়।

## ফোনে যে ছোট জিনিসগুলো বড়

- ফোন নম্বরের ঘরে সংখ্যার কিবোর্ড খোলে, ইমেইলের ঘরে ইমেইলের।
- ব্রাউজার নিজে থেকে নাম ও ঠিকানা বসাতে পারে।
- ঘরগুলো আঙুলে চাপার মতো বড়।
- ভুল হলেও আগে লেখা জিনিস মুছে যায় না।

শেষেরটা শুনতে সহজ। তবু পরীক্ষা করুন।

## পাঠানোর পরে

অনেক সাইটে ধন্যবাদের পেজটাই সবচেয়ে বেশি পড়া হয়, আর সবচেয়ে কম যত্ন পায়। এটাকে কাজে লাগান। এরপর কী হবে, কবে, কে যোগাযোগ করবে, লিখুন। অপেক্ষার সময়ের জন্য একটি কাজ দিন: একই রকম একটি প্রজেক্ট দেখা, বা কথা বলার সময় বেছে নেওয়া।

## দশ মিনিটের পরীক্ষা

1. দাঁড়িয়ে, ফোনে ফর্মটা পূরণ করুন।
2. ঘর গুনুন। একটি বাদ দিন।
3. ইচ্ছে করে ভুল করুন, বার্তাটা পড়ুন।
4. পাঠান, ইনবক্সে আসতে কতক্ষণ লাগে দেখুন।
5. ধন্যবাদের লেখাটা এমনভাবে পড়ুন যেন কোম্পানির নাম আগে শোনেননি।

## সাধারণ প্রশ্ন

### খারাপ লিড ঠেকাতে ফর্ম লম্বা করব?

লম্বা ফর্ম ব্যস্ত মানুষকে ঠেকায়, আর ভালো গ্রাহকরা প্রায়ই ব্যস্ত। বরং কাদের সাথে কাজ করেন আর দামের সীমা এক লাইনে লিখে দিন।

### ক্যাপচা লাগবে?

আগে লুকানো একটি ঘর আর সময়ের পরীক্ষা দিয়ে দেখুন। কাউকে বিরক্ত না করেই সাধারণ স্প্যামের বেশির ভাগ আটকায়। তাতে না হলে তবেই দৃশ্যমান ক্যাপচা।

### ফোন নম্বরের চেয়ে ফর্ম কি ভালো?

দুটোই রাখুন। কেউ কখনো কল করবে না, কেউ কখনো টাইপ করবে না।`,
  }),

  post('google-business-profile-second-homepage', 'seo', '2026-12-07', ['local seo', 'google business profile'], {
    title: 'Your Google Business Profile is your second home page',
    excerpt: 'Plenty of customers decide from the map and never open your website. Here is what to fill in first, and what to do each month.',
    content: `Search for your own business on a phone. Before the website, there is a panel with photos, hours, reviews and a call button. For many customers that panel is the whole visit.

**The short answer:** pick the most exact main category, keep your hours right, list your real services, add photos from actual jobs and reply to every review. Then spend fifteen minutes a month keeping it current.

## Set these up first

**Main category.** This tells Google which searches you belong in. "Emergency plumber" and "Plumber" are different choices. Pick the one that describes most of your work, then add others for the rest.

**Hours, including holidays.** A wrong closing time costs you the customer and earns you the review about it.

**Services, in the customer's words.** Write "Blocked drain", not "Drainage solutions".

**Service area or address, not a mixture.** If customers do not come to you, hide the address and list the towns instead.

**The link.** Send people to the page that matches, which is not always the home page. A clinic with two branches should link each profile to its own branch page.

## Photos that do some work

Stock pictures tell people nothing. These do:

- the front of the building, taken from the street, so people can find it
- your team at work, with faces
- one job before and after, from the same angle
- the van, the tools, the waiting room

Take them in daylight. A clean lens improves more phone photos than any app.

## Reviews without the awkwardness

Ask when the customer is happiest, which is usually just after the work is done. Send the link in a message, not on a card they will lose. Never offer anything in return: it breaks Google's rules and readers can tell.

Reply to all of them. For a bad one, keep to three sentences: thank them, say what you are doing about it, and give a direct contact. You are writing for the next hundred people who read it.

## Fifteen minutes a month

| Task | Time |
|---|---|
| Check hours and holidays | 2 min |
| Add three new photos | 4 min |
| Reply to new reviews | 5 min |
| Read questions and answer them | 2 min |
| Look for changes you did not make | 2 min |

The last one surprises people. Other users can suggest edits to your profile, and some go live.

## Frequently asked questions

### Can I put keywords in my business name?

Use the name on your sign. Adding extra words breaks the guidelines and can get the profile suspended.

### Do I still need a website?

Yes. The profile answers quick questions. The website handles the longer ones, and what it says about your services and area helps Google trust the profile.

### How long until changes show?

Most edits appear within a few days. Effects on ranking are slower and depend on how close the searcher is and who else is nearby.`,
  }, {
    title: 'Google Business Profile আপনার দ্বিতীয় হোমপেজ',
    excerpt: 'অনেক গ্রাহক ম্যাপ দেখেই সিদ্ধান্ত নেন, ওয়েবসাইট খোলেনই না। কোনটা আগে পূরণ করবেন আর প্রতি মাসে কী করবেন, দেখে নিন।',
    content: `ফোনে নিজের ব্যবসার নাম খুঁজুন। ওয়েবসাইটের আগেই একটা প্যানেল দেখাবে: ছবি, সময়, রিভিউ, কল বাটন। অনেক গ্রাহকের কাছে ওটুকুই আপনার পুরো ওয়েবসাইট।

**সংক্ষেপে উত্তর:** সবচেয়ে সঠিক মূল ক্যাটাগরি বাছুন, সময় ঠিক রাখুন, আসল সেবাগুলো লিখুন, সত্যিকারের কাজের ছবি দিন আর প্রতিটি রিভিউয়ের উত্তর দিন। এরপর মাসে পনেরো মিনিট দিলেই চলবে।

## আগে এগুলো ঠিক করুন

**মূল ক্যাটাগরি।** কোন সার্চে আপনি দেখাবেন, Google এখান থেকেই বোঝে। "Emergency plumber" আর "Plumber" এক নয়। যেটা আপনার বেশির ভাগ কাজ বোঝায় সেটা বাছুন, বাকিগুলো অতিরিক্ত ক্যাটাগরিতে দিন।

**খোলার সময়, ছুটির দিনসহ।** ভুল সময় দিলে গ্রাহকও যায়, সে নিয়ে একটা খারাপ রিভিউও আসে।

**সেবার নাম গ্রাহকের ভাষায়।** "Drainage solutions" নয়, লিখুন "ড্রেন বন্ধ"।

**এলাকা অথবা ঠিকানা, দুটো মিশিয়ে নয়।** গ্রাহক আপনার কাছে না এলে ঠিকানা লুকিয়ে এলাকার নামগুলো দিন।

**লিংক।** যে পেজের সাথে মেলে সেখানে পাঠান, সব সময় হোমপেজ নয়। দুই শাখার ক্লিনিক হলে প্রতিটি প্রোফাইল নিজের শাখার পেজে যাবে।

## যে ছবি কাজে দেয়

স্টক ছবি কিছুই বলে না। এগুলো বলে:

- রাস্তা থেকে তোলা ভবনের সামনের ছবি, যাতে খুঁজে পাওয়া যায়
- কাজ করছে এমন টিম, মুখ দেখা যায়
- একই জায়গা থেকে তোলা একটি কাজের আগে ও পরে
- গাড়ি, যন্ত্রপাতি, বসার ঘর

দিনের আলোয় তুলুন। ফোনের লেন্স মুছে নিলে যেকোনো অ্যাপের চেয়ে বেশি লাভ হয়।

## অস্বস্তি ছাড়া রিভিউ চাওয়া

গ্রাহক যখন সবচেয়ে খুশি তখন চান, সাধারণত কাজ শেষ হওয়ার ঠিক পরে। লিংক মেসেজে পাঠান, হারিয়ে যাওয়ার মতো কার্ডে নয়। বিনিময়ে কিছু দেবেন না: সেটা Google-এর নিয়ম ভাঙে, আর পাঠকও বুঝে ফেলে।

সবগুলোর উত্তর দিন। খারাপ রিভিউতে তিন লাইন: ধন্যবাদ, কী করছেন, আর সরাসরি যোগাযোগের উপায়। আপনি আসলে লিখছেন পরের একশ পাঠকের জন্য।

## মাসে পনেরো মিনিট

| কাজ | সময় |
|---|---|
| সময় ও ছুটির দিন দেখা | ২ মিনিট |
| তিনটি নতুন ছবি | ৪ মিনিট |
| নতুন রিভিউয়ের উত্তর | ৫ মিনিট |
| প্রশ্ন পড়া ও উত্তর দেওয়া | ২ মিনিট |
| আপনি করেননি এমন বদল খোঁজা | ২ মিনিট |

শেষেরটা অনেককে অবাক করে। অন্য মানুষও আপনার প্রোফাইলে বদলের প্রস্তাব দিতে পারে, তার কিছু চালুও হয়ে যায়।

## সাধারণ প্রশ্ন

### ব্যবসার নামে কি কিওয়ার্ড দেওয়া যায়?

সাইনবোর্ডে যে নাম আছে সেটাই দিন। বাড়তি শব্দ নিয়মের বাইরে, প্রোফাইল বন্ধও হয়ে যেতে পারে।

### তাহলে কি ওয়েবসাইট লাগবে না?

লাগবে। প্রোফাইল ছোট প্রশ্নের উত্তর দেয়, বড়গুলোর উত্তর দেয় ওয়েবসাইট। সেখানে সেবা ও এলাকার কথা লেখা থাকলে Google প্রোফাইলকেও বেশি বিশ্বাস করে।

### বদল দেখাতে কতদিন লাগে?

বেশির ভাগ বদল কয়েক দিনেই দেখা যায়। র‍্যাঙ্কিংয়ে প্রভাব ধীরে আসে, আর তা নির্ভর করে যিনি খুঁজছেন তিনি কত কাছে এবং আশেপাশে আর কে আছে তার উপর।`,
  }),

  post('first-30-days-after-website-launch', 'web-development', '2026-12-04', ['launch', 'checklist'], {
    title: 'Your website just went live. What to do in the first 30 days',
    excerpt: 'Launch day is when you stop guessing. A week-by-week plan for what to check, what to leave alone and what to fix first.',
    content: `Everyone celebrates launch day, then nobody looks at the site for a month. That month is the most useful one it will ever have, because real people are finally using it.

**The short answer:** in week one, check that nothing is broken. In week two, watch what people do. In week three, fix the biggest snag. In week four, publish one new page that answers a question customers keep asking.

## Week one: is everything working?

- Send every form and confirm that it arrives in the right inbox.
- Tap the phone number on a real phone.
- Open five old addresses and see where they lead.
- Submit the sitemap in Google Search Console.
- Make sure the site is not still hidden from search engines. It happens more than anyone admits.
- Take a backup, and restore it somewhere to prove it works.

## Week two: what are people doing?

Open your analytics and ask three questions only.

1. Which pages do they land on?
2. Where do they leave?
3. Did anyone do the thing the site is for?

Do not change the design yet. With a few dozen visits, one person's odd afternoon looks like a trend.

Ask three real people to do a task while you watch: "Find out what this costs and get in touch." Say nothing while they try. You will learn more in those ten minutes than from a month of charts.

## Week three: fix one thing

Pick the snag with the largest effect, not the one that is easiest. Usually it is one of these:

| What you see | Likely cause | First fix |
|---|---|---|
| People leave the home page at once | It does not say what you do | Rewrite the first line |
| They read prices, then go | No next step | Add a button beside the price |
| They start the form and stop | Too many fields | Remove two |
| Nothing from Google yet | Too early, or blocked | Check indexing, then wait |

Change one thing at a time, or you will not know what helped.

## Week four: add one useful page

Look through your sent emails for a question you have answered three times. That is your next page. Write the answer as you would say it, put the question in the title and link to it from the service it belongs to.

## Then settle into a rhythm

Once a month: updates, a backup check, one form test and a look at the three questions above. An hour covers it. If nobody in the business will do it, hand it to someone who will.

## Frequently asked questions

### When will my site show up on Google?

Often within days for your business name, after the sitemap is submitted. Competitive searches take months and need more than a launch.

### Traffic dropped after the new site went live. Should I worry?

A wobble for a few weeks is common. Worry if important pages are missing from Google or old addresses show an error. Both can be fixed if caught early.

### Should I run ads straight away?

Wait until forms and tracking have been proven in week one. Otherwise you pay to find the bugs.`,
  }, {
    title: 'ওয়েবসাইট চালু হলো। প্রথম ৩০ দিনে কী করবেন',
    excerpt: 'চালু হওয়ার দিন থেকে আর আন্দাজ করতে হয় না। কোন সপ্তাহে কী দেখবেন, কী ধরবেন না আর কোনটা আগে ঠিক করবেন।',
    content: `চালুর দিন সবাই খুশি, তারপর এক মাস কেউ সাইটের দিকে তাকায় না। অথচ এই মাসটাই সবচেয়ে কাজের, কারণ এবার সত্যিকারের মানুষ ব্যবহার করছে।

**সংক্ষেপে উত্তর:** প্রথম সপ্তাহে দেখুন কিছু ভাঙা কি না। দ্বিতীয় সপ্তাহে দেখুন মানুষ কী করছে। তৃতীয় সপ্তাহে সবচেয়ে বড় বাধাটা সরান। চতুর্থ সপ্তাহে একটি নতুন পেজ দিন, যা গ্রাহকের বারবার করা প্রশ্নের উত্তর দেয়।

## প্রথম সপ্তাহ: সব ঠিক আছে তো?

- প্রতিটি ফর্ম পাঠিয়ে দেখুন ঠিক ইনবক্সে আসে কি না।
- আসল ফোনে ফোন নম্বরে চাপ দিন।
- পুরোনো পাঁচটি ঠিকানা খুলে দেখুন কোথায় যায়।
- Google Search Console-এ sitemap জমা দিন।
- সাইট এখনো সার্চ ইঞ্জিন থেকে লুকানো কি না দেখুন। এটা যত হয়, মানুষ তত স্বীকার করে না।
- একটি ব্যাকআপ নিন, অন্য কোথাও ফিরিয়ে এনে প্রমাণ করুন কাজ করে।

## দ্বিতীয় সপ্তাহ: মানুষ কী করছে?

অ্যানালিটিক্স খুলে শুধু তিনটি প্রশ্ন করুন।

1. কোন পেজে এসে নামে?
2. কোথা থেকে চলে যায়?
3. সাইট যে কাজের জন্য, কেউ কি সেটা করেছে?

এখনই ডিজাইন বদলাবেন না। কয়েক ডজন ভিজিটে একজনের খামখেয়ালও ট্রেন্ড মনে হয়।

তিনজন মানুষকে একটি কাজ দিন, আপনি পাশে বসে দেখুন: "এটার দাম কত বের করুন, তারপর যোগাযোগ করুন।" তারা চেষ্টা করার সময় কিছু বলবেন না। এক মাসের চার্টের চেয়ে ওই দশ মিনিটে বেশি শিখবেন।

## তৃতীয় সপ্তাহ: একটি জিনিস ঠিক করুন

যেটা সহজ সেটা নয়, যেটার প্রভাব বেশি সেটা বাছুন। সাধারণত এর একটি:

| যা দেখছেন | সম্ভাব্য কারণ | প্রথম সমাধান |
|---|---|---|
| হোমপেজ থেকেই চলে যায় | আপনি কী করেন লেখা নেই | প্রথম লাইনটা নতুন করে লিখুন |
| দাম পড়ে চলে যায় | এরপর কী করবে বলা নেই | দামের পাশে বাটন দিন |
| ফর্ম শুরু করে থেমে যায় | ঘর বেশি | দুটি বাদ দিন |
| Google থেকে কেউ আসছে না | সময় হয়নি, বা বন্ধ করা আছে | ইনডেক্স হয়েছে কি না দেখুন, তারপর অপেক্ষা |

একবারে একটি বদলান, নইলে কোনটায় কাজ হলো বুঝবেন না।

## চতুর্থ সপ্তাহ: একটি কাজের পেজ যোগ করুন

পাঠানো ইমেইলগুলোতে এমন প্রশ্ন খুঁজুন যার উত্তর তিনবার দিয়েছেন। সেটাই পরের পেজ। মুখে যেভাবে বলতেন সেভাবে লিখুন, প্রশ্নটা শিরোনামে দিন, আর যে সেবার সাথে যায় সেখান থেকে লিংক করুন।

## এরপর একটা নিয়মে আসুন

মাসে একবার: আপডেট, ব্যাকআপ দেখা, একটি ফর্ম পরীক্ষা, আর উপরের তিনটি প্রশ্ন। এক ঘণ্টাই যথেষ্ট। ব্যবসার কেউ না করলে এমন কাউকে দিন যে করবে।

## সাধারণ প্রশ্ন

### Google-এ কবে দেখাবে?

sitemap দেওয়ার পর নিজের ব্যবসার নামে প্রায়ই কয়েক দিনেই দেখায়। প্রতিযোগিতার সার্চে কয়েক মাস লাগে, শুধু চালু করলেই হয় না।

### নতুন সাইটের পর ভিজিটর কমেছে। চিন্তার কিছু?

কয়েক সপ্তাহ ওঠানামা স্বাভাবিক। জরুরি পেজ Google-এ না থাকলে বা পুরোনো ঠিকানায় error এলে চিন্তা করুন। আগে ধরা পড়লে দুটোই ঠিক করা যায়।

### শুরুতেই বিজ্ঞাপন দেব?

আগে প্রথম সপ্তাহে ফর্ম আর ট্র্যাকিং ঠিক আছে নিশ্চিত হোন। নইলে ভুল খুঁজে বের করতে আপনিই টাকা দেবেন।`,
  }),

  post('one-video-two-weeks-of-posts', 'video', '2026-12-01', ['video', 'social media', 'repurposing'], {
    title: 'Film for one hour, post for two weeks',
    excerpt: 'You do not need to be on camera every day. One planned hour gives you a long video, eight clips and the text to go with them.',
    content: `Posting every day sounds like filming every day. It is not. Most steady accounts film in batches and cut the result into pieces.

**The short answer:** pick one topic your customers ask about, record yourself answering eight questions on it, publish the full version once and cut each answer into its own short clip. That gives you about two weeks of posts from one hour.

## Before you press record

Write eight questions. Take them from real calls, not from a keyword tool. For a roofer they might be:

1. How do I know if I need a repair or a new roof?
2. How long does it take?
3. What happens if it rains half-way through?
4. Will insurance pay?

Put each question on its own card. Do not write out the answers. People who read from a script sound like people reading from a script.

## Filming, with the phone you own

- **Light:** stand facing a window, with the window behind the camera.
- **Sound:** a small clip-on microphone matters more than a better camera.
- **Frame:** leave space above and below your head, so one shot can be cut both wide and tall.
- **Rhythm:** say the question, pause, answer, pause. Those pauses are where the editor cuts.

If you stumble, stop, breathe and repeat the sentence. Do not start the answer again.

## What one hour turns into

| Piece | How many | Where it goes |
|---|---|---|
| Full video | 1 | YouTube and your website |
| Short vertical clips | 8 | Reels, Shorts, TikTok |
| Quotes as images | 3 | LinkedIn, Facebook |
| Written answers | 2 | Blog posts or FAQ entries |

## What makes a clip work

**Begin with the answer.** "It is usually the flashing, not the tiles" holds people. "Hi guys, welcome back" does not.

**Add captions.** Many people watch with the sound off.

**One idea per clip.** If it needs the word "also", it is two clips.

**End when you have finished.** You do not need an outro on a thirty-second video.

## A two-week plan

Put the full video out on day one. Post a clip every weekday after that, with the strongest second and the next strongest last. On the two weekends, post a quote. Reply to comments during the first hour, when you can.

At the end, look at which clip people watched to the finish. That topic is your next filming day.

## Frequently asked questions

### Do I have to be on camera?

No. Film your hands doing the work and record your voice over it. For trades and crafts this often does better.

### What should I send to an editor?

The raw files, the list of questions, your logo and two videos whose style you like. Say where each piece will be posted, because that decides its shape.

### How long should a clip be?

As long as the answer takes. For most questions that is between twenty and sixty seconds.`,
  }, {
    title: 'এক ঘণ্টা ভিডিও করুন, দুই সপ্তাহ পোস্ট করুন',
    excerpt: 'রোজ ক্যামেরার সামনে দাঁড়াতে হবে না। পরিকল্পনা করা এক ঘণ্টা থেকেই একটা বড় ভিডিও, আটটা ক্লিপ আর সাথের লেখা বেরিয়ে আসে।',
    content: `রোজ পোস্ট শুনলে মনে হয় রোজ ভিডিও করতে হবে। আসলে তা নয়। যারা নিয়মিত পোস্ট করে, তাদের বেশির ভাগ একদিনে অনেকটা রেকর্ড করে, পরে কেটে ছোট করে।

**সংক্ষেপে উত্তর:** গ্রাহকরা যা নিয়ে প্রশ্ন করে এমন একটি বিষয় নিন, তার আটটি প্রশ্নের উত্তর রেকর্ড করুন, পুরো ভিডিওটা একবার দিন, আর প্রতিটি উত্তর আলাদা ছোট ক্লিপ করুন। এক ঘণ্টা থেকে প্রায় দুই সপ্তাহের পোস্ট হয়ে যাবে।

## রেকর্ড চাপার আগে

আটটি প্রশ্ন লিখুন। কিওয়ার্ড টুল থেকে নয়, আসল ফোনকল থেকে। যেমন ছাদের মিস্ত্রির জন্য:

1. মেরামতে হবে, নাকি নতুন ছাদ লাগবে, বুঝব কীভাবে?
2. কতদিন লাগে?
3. মাঝপথে বৃষ্টি এলে কী হবে?
4. বীমা কি টাকা দেবে?

প্রতিটি প্রশ্ন আলাদা কার্ডে রাখুন। উত্তর লিখে রাখবেন না। দেখে পড়লে শুনতেও দেখে পড়ার মতোই লাগে।

## হাতের ফোন দিয়েই রেকর্ড

- **আলো:** জানালার দিকে মুখ করে দাঁড়ান, জানালা থাকবে ক্যামেরার পেছনে।
- **শব্দ:** ভালো ক্যামেরার চেয়ে ছোট একটা ক্লিপ মাইক বেশি জরুরি।
- **ফ্রেম:** মাথার উপরে-নিচে জায়গা রাখুন, যাতে একই শট আড়াআড়ি ও লম্বা দুভাবেই কাটা যায়।
- **ছন্দ:** প্রশ্ন বলুন, থামুন, উত্তর দিন, থামুন। এডিটর ওই ফাঁকেই কাটেন।

আটকে গেলে থামুন, শ্বাস নিন, শুধু ওই বাক্যটা আবার বলুন। পুরো উত্তর নতুন করে শুরু করবেন না।

## এক ঘণ্টা থেকে কী কী হয়

| জিনিস | কয়টি | কোথায় যাবে |
|---|---|---|
| পুরো ভিডিও | ১ | YouTube ও আপনার ওয়েবসাইট |
| লম্বা ছোট ক্লিপ | ৮ | Reels, Shorts, TikTok |
| ছবিতে উক্তি | ৩ | LinkedIn, Facebook |
| লেখা উত্তর | ২ | ব্লগ বা FAQ |

## ক্লিপ কেন কাজ করে

**উত্তর দিয়ে শুরু করুন।** "সমস্যা সাধারণত টাইলসে নয়, জোড়ায়" শুনলে মানুষ থামে। "হ্যালো বন্ধুরা, আবার স্বাগতম" শুনলে থামে না।

**ক্যাপশন দিন।** অনেকে শব্দ বন্ধ করে দেখে।

**এক ক্লিপে এক কথা।** "আরেকটা কথা" বলতে হলে সেটা আসলে দুটি ক্লিপ।

**কথা শেষ হলে শেষ করুন।** ত্রিশ সেকেন্ডের ভিডিওতে আলাদা সমাপ্তি লাগে না।

## দুই সপ্তাহের পরিকল্পনা

প্রথম দিন পুরো ভিডিও দিন। এরপর প্রতি কর্মদিবসে একটি ক্লিপ, সবচেয়ে ভালোটা দ্বিতীয় দিনে, তার পরেরটা একদম শেষে। দুই সপ্তাহান্তে একটি করে উক্তি। পারলে প্রথম ঘণ্টায় কমেন্টের উত্তর দিন।

শেষে দেখুন কোন ক্লিপটা মানুষ পুরোটা দেখেছে। পরের রেকর্ডিং হবে ওই বিষয়ে।

## সাধারণ প্রশ্ন

### আমাকে কি ক্যামেরার সামনে আসতেই হবে?

না। কাজ করছেন এমন হাতের ভিডিও নিন, উপরে নিজের কণ্ঠ দিন। হাতের কাজের ব্যবসায় এটাই অনেক সময় বেশি চলে।

### এডিটরকে কী পাঠাব?

আসল ফাইল, প্রশ্নের তালিকা, লোগো আর পছন্দের দুটি ভিডিও। কোনটা কোথায় পোস্ট হবে বলে দিন, কারণ আকার ঠিক হয় তা দিয়েই।

### ক্লিপ কত লম্বা হবে?

উত্তর দিতে যতক্ষণ লাগে। বেশির ভাগ প্রশ্নে সেটা বিশ থেকে ষাট সেকেন্ড।`,
  }),
];

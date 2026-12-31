/* Search, advertising, content and AI services, each with its own packages. Same shape as agency-catalogue.js.
   Prices are the price list; change them in Admin > Packages after the starter content is loaded. */
import { svc } from './agency-catalogue.js';

const defs = [];
const packs = [];
let n = 100;
/* rows: [slug, name, tagline, price, priceMax, billing ('m' monthly, '1' one-time), days, features, popular] */
const prices = (service, rows) => rows.forEach(([slug, name, tagline, price, priceMax, bill, days, features, popular]) => packs.push({
  slug, service, name, tagline, features, price, currency: 'USD', billing: bill === 'm' ? 'monthly' : 'one-time', order: n++, active: true, checkoutMode: 'buy',
  ...(priceMax ? { priceMax } : {}), ...(days ? { deliveryDays: days } : {}), ...(popular ? { popular: true } : {}),
}));
const add = (s, rows) => { defs.push(s); prices(s.slug, rows); };

/* ---------- Search ---------- */
add(svc('local-seo', 'Local SEO', 'MapPin', 'Growth', 4.1, 'For businesses with a service area, not a warehouse',
  'We help you show up on Google and Maps in the towns you drive to, for the jobs you want more of.',
  ['A map of where you show up today, street by street', 'Google Business Profile filled in and looked after', 'A page for each service and each town that matters', 'Name, address and phone the same everywhere', 'A steady, honest way to ask for reviews', 'Links and mentions from local places', 'A monthly report about calls, not only positions'],
  'Google looks at three things for a local search: how well you match it, how close you are and how well known you are. You cannot move your shop closer to the customer. The other two can be worked on.\n\nWe start with the services that pay your bills and the towns you like working in. Each one gets a page that could not belong to anyone else, with your prices, your photos and the questions people there ask.\n\n**What we will not do.** Fake addresses, bought reviews and twenty copies of one page with the town swapped. They work for a while and then they cost you the listing.',
  [['How long before the phone rings more?', 'Changes to the profile can show within weeks. New pages in a busy city usually need three to six months. We tell you which one you are in after the first check.'], ['Can you promise first place on the map?', 'No, and nobody can. The order changes with where the searcher stands. We show you the whole area on a grid, so you can see it spread.'], ['Do I need a website for this?', 'Yes. The profile and the site back each other up. If you have none, we build a small one first.'], ['What is the difference between the packages?', 'How many towns, pages and links we make each month. The basics are the same in all of them.']], ['local', 'seo']), [
  ['local-seo', 'Local basics', 'One town, a few services, done properly.', 450, 0, 'm', 0, ['Profile looked after every week', '1 local page a month', 'Listings corrected', 'Review requests set up', 'Monthly report in plain words']],
  ['local-seo-starter', 'Local starter', 'For a business that wants its whole town.', 997, 0, 'm', 0, ['Everything in Local basics', '3 local pages a month', 'Map positions on a street grid', 'Business schema on every page', '10 listings built or fixed a month', 'A call every month']],
  ['local-seo-growth', 'Local growth', 'For several towns, or a town with strong competitors.', 1597, 0, 'm', 0, ['Everything in Local starter', '6 local pages a month', 'Links from local sites', 'Calls and forms tracked to their source', 'Three competitors watched', 'A call every two weeks'], true],
  ['local-seo-dominate', 'Local leader', 'For a region, or more than one location.', 2997, 0, 'm', 0, ['Everything in Local growth', '12 local pages a month', 'Every location managed', 'Local press and partnerships', 'Pages tested to win more calls', 'A call every week']],
]);
add(svc('technical-seo', 'Technical SEO and site audits', 'Gauge', 'Growth', 4.2, 'Find out what is holding the site back',
  'A person reads your site the way Google does, then hands you a list in the order it should be fixed.',
  ['Every page crawled and checked', 'Pages Google cannot reach, or should not', 'Speed on a real phone, page by page', 'Titles, headings and thin or repeated text', 'Schema tested against Google\'s own rules', 'Broken links and wasted redirects', 'A list sorted by effect and effort', 'A recorded walk-through'],
  'Free tools print two hundred warnings and leave you to guess. Most of them change nothing. Usually five or six do.\n\nWe check with the same tools and then do the part they cannot: open the pages, look at what your customers search for, and decide what is worth your money. Every line in the report says what is wrong, where it is, what it costs you and who can fix it.\n\n**You can take it elsewhere.** The report is written so any developer can work from it.',
  [['Do you fix the problems too?', 'If you want us to. The audit stands on its own. When we fix what we found, you get a fixed price for the list.'], ['What do you need from us?', 'The address of the site and view-only access to Search Console and Analytics. Without them we can still do it, with less detail.'], ['We are about to redesign. Now or later?', 'Before. The audit tells you which pages bring visitors, so the new site does not lose them.']], ['seo']), [
  ['seo-audit', 'Essential audit', 'The problems that matter, in order.', 297, 0, '1', 5, ['Up to 50 pages crawled', 'Speed and phone checks', 'Titles, headings and content', 'The first ten things to fix', 'A 20 minute recorded walk-through'], true],
  ['site-audit-complete', 'Complete audit', 'Search, speed, content, ads and the path to a call.', 797, 0, '1', 10, ['Up to 500 pages crawled', 'Three competitors compared', 'Map listing and AI answers checked', 'Forms and calls tested', 'A plan for 90 days', 'An hour with us to go through it']],
  ['technical-seo-fixes', 'Audit fixes', 'We work through the list for you.', 350, 1500, '1', 14, ['A fixed price from your audit', 'Crawling, speed and schema fixed', 'Redirects and broken links repaired', 'Checked again after two weeks']],
]);
add(svc('answer-engine-optimization', 'Answer engine optimization (AEO)', 'MessageCircle', 'Growth', 4.3, 'Be the answer, not the tenth link',
  'We rewrite your pages so Google\'s AI answers, featured snippets and voice assistants can lift a clear reply from them.',
  ['The questions your buyers really type and say', 'A check of which answers show a competitor today', 'Short, direct replies near the top of each page', 'Comparisons, prices and steps set out in tables and lists', 'Question and business schema where it belongs', 'Sources and dates that make a page worth quoting', 'A monthly look at which answers name you'],
  'A lot of searches now end on the results page. Google writes a few sentences at the top and links to the pages it used. If yours is one of them, you are seen before anyone scrolls.\n\nPages that get used have something in common: the question stands in the heading, the reply comes in the first two sentences, and the detail follows for people who want it. We rebuild your best pages in that shape and write the ones that are missing.\n\n**It helps people too.** A page that answers fast is also the page a visitor calls from.',
  [['How is AEO different from SEO?', 'SEO gets the page into the results. AEO shapes the page so a machine can take one clear answer from it. The second does not work without the first.'], ['Will we lose visitors if Google answers for us?', 'Some quick questions, yes. The people who still click have read your answer already and tend to be closer to buying.'], ['Can you guarantee a place in AI Overviews?', 'No. Google picks the sources fresh each time. We can show you which questions you are in now and how that changes.']], ['seo']), [
  ['aeo-setup', 'Answer-ready pages', 'Your ten best pages, reshaped.', 597, 0, '1', 14, ['30 buyer questions researched', '10 pages rewritten to answer first', 'Schema added and tested', 'Before and after compared']],
  ['aeo-monthly', 'Answers every month', 'New questions, new pages, kept up to date.', 797, 0, 'm', 0, ['4 new answer pages a month', 'Older pages refreshed', '50 questions watched', 'Schema looked after', 'Monthly report'], true],
]);
add(svc('generative-engine-optimization', 'Generative engine optimization (GEO)', 'Brain', 'Growth', 4.4, 'When someone asks ChatGPT who to hire',
  'We correct what AI assistants say about your business and give ChatGPT, Gemini, Claude and Perplexity reasons to name you.',
  ['What the main assistants say about you today, word for word', 'The questions where they name someone else', 'Wrong facts traced to the page they came from', 'One clear account of who you are, what you do and where', 'Mentions on the sites the assistants read', 'Content with facts of your own that can be quoted', 'The same questions asked again every month'],
  'An assistant builds its picture of you from many places at once: your site, your listings, reviews, articles and forums. When those disagree, it guesses or leaves you out.\n\nSo most of this work happens away from your own website. We make the facts agree, earn mentions where your trade is discussed, and publish things only you can say, such as real prices, real job times and real photos.\n\n**An honest limit.** Answers differ from person to person and day to day. We ask the same set of questions many times and show you the share that names you. One lucky screenshot proves nothing.',
  [['How long does it take?', 'Assistants that search the live web can change within weeks. What a model learned in training changes only when a new one comes out. Plan for three to four months.'], ['Can we pay to be recommended?', 'Not in the answer itself. ChatGPT does sell ads below the answer, and we run those too.'], ['Is it worth it for a small local business?', 'Start with local SEO. Most of that work feeds the assistants as well. Add this when customers begin to say that ChatGPT sent them.']], ['seo']), [
  ['geo-starter', 'AI visibility starter', 'Get the facts right and get on the list.', 1297, 0, 'm', 0, ['40 questions asked every month', 'Wrong facts corrected at the source', '2 quotable articles a month', 'Business and author schema', 'Listings the assistants read', 'Monthly report']],
  ['geo-growth', 'AI visibility growth', 'Earn a regular place in the answers.', 1897, 0, 'm', 0, ['Everything in the starter', '6 quotable articles a month', 'Mentions on sites in your trade', '100 questions, three competitors', 'A call every month'], true],
  ['geo-dominate', 'AI visibility leader', 'For brands that want to own their subject.', 3497, 0, 'm', 0, ['Everything in growth', '12 articles or studies a month', 'Digital PR for every study', 'Several countries or languages', 'A call every week']],
]);

/* ---------- Ads and tracking ---------- */
add(svc('google-ads', 'Google Ads management', 'Target', 'Growth', 5.1, 'Pay for the search, not for the browser',
  'Search campaigns for people who are ready to call, with the wasted searches blocked and every lead counted.',
  ['A clean account you own from the first day', 'Campaigns split by service and by town', 'A blocked list that grows every week', 'Ads written in your customers\' words', 'Local Services Ads where Google offers them', 'Calls, forms and bookings counted as results', 'Advice on the page behind each ad', 'A monthly report with the cost of a lead'],
  'Someone who types "emergency plumber near me" is worth paying for. Someone who types "how to become a plumber" is not, and a careless account pays for both.\n\nMost of the savings come from the boring part: reading the list of real searches every week and blocking the ones that will never buy. Then the money moves to the services and hours that bring calls.\n\n**Your budget goes to Google, not through us.** You pay them from your own card. We charge one flat fee, so we gain nothing when you spend more.',
  [['How much should I spend on ads?', 'Enough for about fifty clicks on your main service in the first month. We look up the price of a click in your area and work it out with you before you start.'], ['How fast does it work?', 'Ads can be live within a week. The first month is mostly learning. By the third you should know your cost per lead.'], ['Do I keep the account if I leave?', 'Yes. The account, the history and the data are in your name.'], ['Do you run ads on Bing too?', 'Yes. We can copy what works to Microsoft Ads for a small extra fee.']], ['ads', 'landing']), [
  ['ads-management', 'Google Ads launch', 'For ad budgets up to about $3,000 a month.', 499, 0, 'm', 0, ['Account and campaigns built for you', 'Call and form tracking', 'Search ads for your main services', 'Unwanted searches blocked every week', 'Monthly report']],
  ['google-ads-growth', 'Google Ads growth', 'For ad budgets up to about $10,000 a month.', 899, 0, 'm', 0, ['Everything in launch', 'Local Services Ads', 'Ads for people who visited before', 'Two versions of each ad tested', 'Landing page changes', 'A call every month'], true],
  ['google-ads-scale', 'Google Ads scale', 'For larger budgets or several locations.', 1499, 0, 'm', 0, ['Everything in growth', 'Performance Max and YouTube', 'A new landing page every month', 'Results matched to real sales', 'A call every week']],
]);
add(svc('meta-ads', 'Facebook and Instagram ads', 'Share2', 'Growth', 5.2, 'Reach people before they start searching',
  'Ads for Facebook and Instagram that show real work and real people, and lead to a short form or a message.',
  ['An offer that makes sense to a stranger', 'Photos and short videos cut for each placement', 'Audiences built from your area and your customers', 'Lead forms, Messenger or WhatsApp as the next step', 'The pixel and server events set up', 'New ads before the old ones wear out', 'Leads sent to your inbox or CRM within a minute'],
  'Nobody opens Instagram to look for a dentist. That is why the picture does most of the work here. A phone video of a finished kitchen tends to beat a polished graphic.\n\nWe plan three or four different ideas, not twenty versions of one. The system finds the people. Our part is to give it something worth showing and a clear signal about who became a customer.\n\n**Reply fast.** Leads from social ads cool down within minutes, so we set up an instant answer along with the campaign.',
  [['Google or Facebook first?', 'If people search for what you do when they need it, Google. If they have to see it to want it, such as beauty, food, homes or courses, start here.'], ['Do you make the videos?', 'Yes, from footage your team takes on a phone. We send a list of shots and do the editing.'], ['Can you promote the Messenger or WhatsApp chat?', 'Yes. The ad opens a chat, and an assistant can ask the first questions for you.']], ['ads', 'social']), [
  ['meta-ads-launch', 'Meta Ads launch', 'One offer, tested properly.', 499, 0, 'm', 0, ['Campaign, pixel and forms set up', '4 ads a month from your material', 'Leads sent straight to you', 'Monthly report']],
  ['meta-ads-growth', 'Meta Ads growth', 'Several offers and a steady flow of new ads.', 899, 0, 'm', 0, ['Everything in launch', '10 ads a month, 4 of them video', 'Ads for past visitors and lookalikes', 'Instant reply to every lead', 'A call every month'], true],
]);
add(svc('tiktok-ads', 'TikTok ads', 'Video', 'Growth', 5.3, 'Ads that look like something you would watch',
  'Short vertical videos that open strong, feel at home on TikTok and send people to a page that matches.',
  ['Hooks written for the first two seconds', 'Videos filmed on a phone and edited by us', 'Spark Ads that promote posts you already have', 'Creators found and briefed when you need a face', 'The TikTok pixel and events in place', 'New cuts every week from the ones that work', 'A plain report about views, clicks and sales'],
  'On TikTok people decide with their thumb. An ad that looks like an ad is gone before your name appears.\n\nWe write the opening line first and film around it. One idea becomes several cuts with different openings, and the audience picks the winner. The same videos can go on Reels and Shorts, so nothing is wasted.\n\n**It is not for everyone.** It works best for things people can see: food, beauty, fashion, gadgets, homes, fitness. For an accountant we would spend the money elsewhere.',
  [['Do I have to dance?', 'No. Showing how something is made, fixed or packed works better for most businesses.'], ['What budget does TikTok need?', 'TikTok sets a minimum per day for each campaign and it changes by country. We check it with you and plan for at least three weeks of testing.'], ['Can you run it without my own TikTok account?', 'Yes, but ads that come from a real account usually do better, so we help you open one.']], ['video', 'ads']), [
  ['tiktok-ads-launch', 'TikTok Ads launch', 'Find out if TikTok sells for you.', 499, 0, 'm', 0, ['Account and pixel set up', '4 short videos a month', 'Two audiences tested', 'Monthly report']],
  ['tiktok-ads-growth', 'TikTok Ads growth', 'More hooks, more cuts, more reach.', 899, 0, 'm', 0, ['Everything in launch', '10 short videos a month', 'Spark Ads and creator briefs', 'The best cuts reused on Reels', 'A call every month'], true],
]);
add(svc('linkedin-ads', 'LinkedIn ads', 'Briefcase', 'Growth', 5.4, 'Reach the person who signs',
  'Ads by job title, company and industry, for firms whose one new client pays for the whole year.',
  ['A list of the companies and roles you want', 'An offer a busy person will trade an email for', 'Posts, documents and lead forms made for LinkedIn', 'Ads from a person, not only from the company page', 'Leads passed to your CRM with the job title', 'Follow-up messages written with your sales team', 'The cost of a real conversation, not of a click'],
  'A click on LinkedIn costs several times what it costs elsewhere. It pays off when a client is worth thousands and the buyer can be described by a job title.\n\nCold ads that ask for a meeting mostly fail. We offer something useful first, such as a price guide, a checklist or a short comparison, and then follow up with the people who read it.\n\n**We will say no.** If your customer is worth less than about $2,000 to you, another channel will do better, and we will tell you so on the call.',
  [['How big should the audience be?', 'Between twenty and a hundred thousand people for most campaigns. Smaller lists work when you already know the companies by name.'], ['Do we need to post as well?', 'It helps. People look at your page and at your own profile before they reply. We can write those posts too.']], ['ads']), [
  ['linkedin-ads-launch', 'LinkedIn Ads launch', 'One audience, one useful offer.', 599, 0, 'm', 0, ['Audience and company list', '3 ads and 1 lead form', 'Leads sent to your CRM', 'Monthly report']],
  ['linkedin-ads-growth', 'LinkedIn Ads growth', 'For a sales team that needs a full calendar.', 1099, 0, 'm', 0, ['Everything in launch', 'A guide or checklist written for you', 'Ads from a person on your team', 'Follow-up series for every lead', 'A call every two weeks'], true],
]);
add(svc('chatgpt-ads', 'ChatGPT ads', 'Sparkles', 'Growth', 5.5, 'A new place to be found, tested with a small budget',
  'Labelled ads below ChatGPT\'s answers, set up as a test with a fixed budget and a day on which you decide.',
  ['A check that your trade and country are allowed', 'The account opened and verified in your name', 'Descriptions of the conversations you fit in', 'Short ads that help with the question asked', 'A landing page that carries on the conversation', 'Visits, forms and sales tracked', 'A clear yes or no at the end of the test'],
  'ChatGPT shows ads under some answers, marked as ads. You do not buy keywords. You describe the kind of conversation in which your offer would be useful.\n\nThe channel is young, so we treat it as an experiment. Before it starts we agree on the budget, on what counts as a lead and on the date we stop to look. On that day you see the cost of a lead next to your other channels.\n\n**The rules change often.** Several trades are not allowed, and health, legal and money topics have extra limits. We read the current rules before every campaign.',
  [['Do ads change what ChatGPT says about me?', 'No. OpenAI keeps the answer and the ad apart. To be named in the answer itself, look at generative engine optimization.'], ['How much do we need for a test?', 'OpenAI sets a minimum per day. A month at the minimum is usually under $1,000, paid straight to them from your own account.'], ['Should this be our first ad channel?', 'Usually not. Someone searching Google for a plumber is closer to calling one. Come back to this as your second or third.']], ['ads']), [
  ['chatgpt-ads-test', 'ChatGPT Ads test', 'Thirty days, one clear answer.', 499, 0, '1', 42, ['Rules checked for your trade', 'Account, tracking and ads', 'Two landing page fixes', 'Weekly adjustments', 'A written verdict'], true],
  ['chatgpt-ads-monthly', 'ChatGPT Ads monthly', 'When the test says yes.', 499, 0, 'm', 0, ['New conversation descriptions', 'Fresh ads every month', 'Compared with your Google Ads', 'Monthly report']],
]);
add(svc('lead-tracking', 'Lead and call tracking', 'ChartPie', 'Growth', 5.6, 'Know which work makes the phone ring',
  'Every call, form, booking and WhatsApp message traced to where it came from, in one report you can read in two minutes.',
  ['A list of every way a customer can reach you', 'Tracking numbers that ring your own phone', 'Forms, bookings, chats and taps on your number counted', 'Google Analytics, Search Console and Tag Manager set up', 'Ad accounts told which leads were real', 'A test sent through every form and number', 'One page a month with leads, sources and cost'],
  '"How did you find us?" gets the answer "online". That is no help when you decide where the next thousand goes.\n\nWe give each source its own trail. After a month you can see that the map brought eleven calls, the ads brought six and the directory you pay for brought none.\n\n**Your number stays yours.** A tracking number only forwards. We never record calls unless you ask for it and your callers are told.',
  [['Do I have to change my phone number?', 'No. The new number appears where we want to measure and forwards to the one you have.'], ['Is this allowed under privacy rules?', 'Yes, when it is set up with care. We add consent where your country needs it and keep names out of the analytics.'], ['What does a tracking number cost?', 'A few dollars a month, paid to the phone provider. We tell you the exact price first.']], ['seo']), [
  ['lead-tracking-setup', 'Tracking setup', 'Everything counted, everything tested.', 249, 0, '1', 7, ['Analytics and Tag Manager', 'Forms, calls and bookings', 'Ad conversions', 'Every path tested', 'A dashboard that is yours'], true],
  ['lead-tracking-monthly', 'Monthly lead report', 'We read the numbers so you do not have to.', 99, 0, 'm', 0, ['Tracking checked every week', 'Leads by source and cost', 'Spam taken out', 'What to do more of, in one paragraph']],
]);

/* ---------- Content ---------- */
add(svc('content-marketing', 'Content writing and blog', 'PenTool', 'Growth', 6.1, 'Pages worth reading, from people who asked first',
  'Articles, guides and service pages built on what your team knows, written by people and checked by the person who knows best: you.',
  ['A list of topics tied to what you sell', 'A half-hour interview for the facts only you know', 'Articles, guides and service pages', 'Photos, tables and drawings where words are not enough', 'Titles, links and schema in place', 'Older pages brought up to date', 'Every piece cut into posts and an email'],
  'The internet has enough articles that repeat the first three results. Google knows it and so do your readers.\n\nWe start with a call. You talk about the last job that went wrong, what a customer always gets surprised by and what things really cost. Those answers turn into pages nobody else can write.\n\n**About AI.** We use it to sort research and find gaps. The writing, the facts and the opinion come from people, and you approve every piece.',
  [['How many articles do we need?', 'Fewer than you think. Two good ones a month beat ten thin ones. We begin with the pages closest to a sale.'], ['Can you write about our technical field?', 'Yes, with your help. The interview gives us the substance and you check the draft for mistakes.'], ['Who owns the content?', 'You do, from the day it is paid for.']], ['seo', 'content']), [
  ['content-starter', 'Content starter', 'Two solid articles every month.', 299, 0, 'm', 0, ['2 articles of about 1,200 words', 'Topics picked with you', 'Published on your site', 'One round of changes']],
  ['content-growth', 'Content growth', 'A library that grows with a plan.', 699, 0, 'm', 0, ['5 articles or pages a month', 'A monthly interview', 'Pictures and tables made for you', '2 older pages refreshed', 'Posts cut from every article'], true],
]);
add(svc('social-media-management', 'Social media management', 'Share2', 'Growth', 6.2, 'Your accounts, alive every week',
  'Posts planned, made, published and answered, so your page looks like a business that is open.',
  ['Two or three networks chosen, not seven', 'A calendar you approve once a month', 'Posts and short videos from your own photos', 'Captions that sound like you', 'Comments and messages answered or passed on', 'Reviews and finished jobs turned into posts', 'A short report about what people did next'],
  'Customers check your page before they call. If the last post is from two summers ago, they wonder whether you still exist.\n\nWe ask your team for five photos a week, straight from the phone. From those we make the posts, write the words and keep the calendar full. You approve the month in ten minutes.\n\n**Followers are not the goal.** We watch messages, clicks and calls. A small page that brings two jobs a month beats a large one that brings hearts.',
  [['Which networks should we be on?', 'The ones your customers use. For most local businesses that is Facebook, Instagram and the posts on Google. For firms that sell to firms, LinkedIn.'], ['We never have photos. What then?', 'We send a short list of shots each week. It takes one person about ten minutes.'], ['Do you answer messages at night?', 'An assistant can reply at once and pass the serious ones to you in the morning. We set that up if you want it.']], ['social']), [
  ['social-media-starter', 'Social starter', 'Two networks, three posts a week.', 299, 0, 'm', 0, ['12 posts a month', '2 networks', 'Calendar approved by you', 'Monthly report']],
  ['social-media-growth', 'Social growth', 'More video, more replies, one more network.', 599, 0, 'm', 0, ['20 posts a month, 6 of them video', '3 networks', 'Comments and messages answered', 'Finished jobs and reviews posted', 'A call every month'], true],
]);

/* ---------- AI ---------- */
const ai = (...a) => svc(a[0], a[1], a[2], 'AI', ...a.slice(3));
add(ai('ai-chatbot', 'AI chatbot for your website', 'MessageCircle', 44, 'An answer at eleven at night',
  'A chat assistant that knows your services, prices and hours, asks for a phone number and calls a person when it should.',
  ['Answers taken only from your own pages and notes', 'Names, numbers and requests saved and sent to you', 'Bookings made straight in your calendar', 'A polite handover to a person', 'Your colours, your tone and your languages', 'A list of questions it could not answer', 'Every conversation there for you to read'],
  'Most questions on a website are the same twenty. How much is it, do you come to my area, are you open on Saturday. Each one that waits until morning is a chance to call somebody else.\n\nThe assistant reads what you give it and nothing more. When the answer is not there it says so, takes a number and tells you. That is the difference between a helper and a machine that makes things up.\n\n**It gets better by reading.** Every week we look at the questions it missed and add the answers.',
  [['Will the chatbot make things up?', 'It is built to answer from your content and to hand over when it is not sure. We test it with trick questions first, and you can read every chat.'], ['Where can it work?', 'On your website, WhatsApp, Messenger and Instagram. One brain can serve all of them.'], ['What does it cost to run?', 'For a small business, usually a few dollars a month for the AI itself. It is paid from your own account, with a limit you set.']]), [
  ['ai-chatbot-basic', 'Chatbot basic', 'The common questions, answered day and night.', 299, 0, '1', 7, ['Up to 30 pages or answers', 'Takes name, number and request', 'Your colours and tone', '30 days of tuning']],
  ['ai-chatbot', 'Chatbot pro', 'Answers, books and fills in your CRM.', 900, 0, '1', 14, ['Everything in basic', 'Calendar bookings', 'CRM or spreadsheet connected', 'Two languages', 'Handover to your team', '30 days of tuning'], true],
  ['ai-chatbot-care', 'Chatbot care', 'Somebody reads the chats and fixes the gaps.', 50, 150, 'm', 0, ['Missed questions added', 'Prices and hours kept right', 'Running cost watched', 'Monthly summary']],
]);
add(ai('ai-voice-agent', 'AI receptionist for phone calls', 'Phone', 45, 'The phone gets answered, every time',
  'A voice assistant that picks up when you cannot, answers simple questions, books the job and texts you the details.',
  ['Picks up after hours, or when the line is busy', 'A natural voice in the language you choose', 'Prices, hours and service area answered', 'Jobs and appointments put in your calendar', 'Urgent calls passed to a person at once', 'A text with name, number and reason after each call', 'Spam and sales calls filtered out'],
  'A caller who reaches voicemail rarely leaves a message. They ring the next name on the list. For a trade, one missed job can cost more than a year of this service.\n\nThe assistant says who it is, asks what happened and where, and offers a time from your real calendar. If a pipe has burst it rings your mobile instead.\n\n**Callers are told.** It introduces itself as an automated assistant. In many places that is the law, and people do not mind when it solves the problem.',
  [['Does it sound like a robot?', 'Less than you expect. We let you ring a test line before anything goes live. Some callers will still notice, and that is fine.'], ['Can I keep my number?', 'Yes. Your phone forwards to the assistant only when you want it to: after hours, after four rings or always.'], ['What are the running costs?', 'The phone and voice services charge by the minute. For most small businesses that is about $30 to $100 a month, paid from your own account.']]), [
  ['ai-voice-after-hours', 'After-hours line', 'Nights, weekends and the calls you miss.', 750, 0, '1', 14, ['One phone line', 'Answers and takes messages', 'Urgent calls passed on', 'A text after every call', '30 days of tuning']],
  ['ai-voice-receptionist', 'Full receptionist', 'Books, moves and confirms appointments.', 1500, 2500, '1', 21, ['Everything in after-hours', 'Live calendar bookings', 'CRM connected', 'Reminder texts', 'Two languages', '30 days of tuning'], true],
  ['ai-voice-care', 'Voice agent care', 'We listen, correct and improve.', 150, 0, 'm', 0, ['Calls reviewed every week', 'Script and prices updated', 'Costs and faults watched', 'Monthly report']],
]);
add(ai('whatsapp-ai-assistant', 'WhatsApp and Messenger assistant', 'Send', 46, 'Reply in seconds, where they already write',
  'An assistant inside WhatsApp, Messenger and Instagram that answers, quotes, takes orders and hands over to your team.',
  ['The official WhatsApp Business connection', 'One inbox for WhatsApp, Messenger and Instagram', 'Prices, stock and opening hours answered', 'Orders and bookings taken in the chat', 'Order updates and reminders that customers agreed to', 'Your team can step in at any moment', 'Every contact saved in one list'],
  'In many countries people do not fill in forms. They send a message and expect an answer before the kettle boils.\n\nWe connect the assistant to your product list or price sheet, so it quotes what you charge today. It asks what it needs to know, takes the order and passes anything unusual to a person with the whole chat attached.\n\n**By the rules.** We use the official business connection, not a trick with somebody\'s phone. It keeps your number from being blocked.',
  [['Can I keep the WhatsApp number I have?', 'In most cases yes. We check first, because a number moves over to the business connection and works a little differently after that.'], ['Can it send offers to all my customers?', 'Only to people who agreed to receive them, and in message formats WhatsApp has approved. Meta charges for those.'], ['Does it understand Bengali, Hindi or Spanish?', 'Yes, mixed languages and spelling mistakes too. We test it with real messages from your customers.']]), [
  ['whatsapp-ai-starter', 'Messaging starter', 'One channel, the common questions.', 350, 0, '1', 7, ['WhatsApp or Messenger', 'Answers from your price list', 'Contacts saved', 'Handover to your team', '30 days of tuning']],
  ['whatsapp-ai-sales', 'Messaging and orders', 'Three channels, orders and reminders.', 900, 0, '1', 14, ['WhatsApp, Messenger and Instagram', 'Orders and bookings', 'Stock or CRM connected', 'Reminders and follow-ups', '30 days of tuning'], true],
]);
add(ai('ai-customer-support', 'AI customer support', 'LifeBuoy', 47, 'The easy half of the inbox, gone',
  'AI that sorts your support messages, answers the simple ones and prepares a draft for the hard ones.',
  ['Messages sorted by topic, mood and urgency', 'Simple questions answered from your help pages', 'Drafts ready for your team on the rest', 'Order status looked up in your shop', 'A summary of long threads', 'Works with the help desk you have', 'A weekly list of what customers keep asking'],
  'Half of a support inbox is "where is my order" and "how do I reset this". Your best people spend the morning on it.\n\nWe start in draft mode. The AI writes and a person presses send. After a few weeks you can see which topics it gets right every time, and only those are allowed to go out alone.\n\n**The weekly list is the hidden gain.** When forty people ask the same thing, the page is wrong, not the customers.',
  [['Which help desks does it work with?', 'Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, or a plain shared mailbox.'], ['What about refunds and complaints?', 'They go to a person. We agree on a list of things the AI may never decide.'], ['How do we know that it helps?', 'We measure the time to a first reply and how many cases reopen, before and after.']]), [
  ['ai-support-drafts', 'Support drafts', 'A person still presses send.', 600, 0, '1', 14, ['One inbox or help desk', 'Sorting and drafts', 'Up to 100 help answers', '30 days of tuning']],
  ['ai-support-full', 'Support autopilot', 'Simple cases solved, hard ones prepared.', 1500, 3500, '1', 28, ['Everything in drafts', 'Automatic replies by topic', 'Orders and accounts looked up', 'Quality checks every week', 'Reports for your team'], true],
]);
add(ai('ai-lead-qualification', 'AI lead follow-up and scoring', 'Target', 48, 'Call the right person first',
  'Each new enquiry gets a reply within a minute, two or three questions and a score, so you ring the serious ones first.',
  ['A first reply by email, text or WhatsApp', 'Two or three questions that matter to you', 'Company or address looked up from public sources', 'A score with the reason written next to it', 'Hot leads sent to your phone at once', 'Polite follow-ups that stop when they answer', 'Everything written into your CRM'],
  'You pay for a lead twice: once to get it and again when nobody calls back in time. The first business to answer has a real head start.\n\nThe assistant thanks the person, asks what you would ask and puts the answer in front of you with a score. You see why it is a nine or a three and can overrule it.\n\n**It stops when it should.** One reply, one "no thanks" or one booking and the follow-ups end.',
  [['Can it work with leads from ads and marketplaces?', 'Yes. Google, Facebook, your website, email and most lead platforms can feed it.'], ['Will it sound automatic?', 'It writes from your own examples. We also make it say less, because short messages get more answers.']]), [
  ['ai-lead-reply', 'Instant reply', 'Every lead answered within a minute.', 450, 0, '1', 7, ['One lead source', 'Reply and questions', 'Score and alert', 'CRM or sheet connected'], true],
  ['ai-lead-engine', 'Lead engine', 'All sources, all follow-ups, one list.', 1200, 0, '1', 21, ['Up to 5 lead sources', 'Email, text and WhatsApp', 'Follow-ups for 30 days', 'Public details added', 'Weekly report']],
]);
add(ai('ai-knowledge-assistant', 'AI knowledge assistant', 'BookOpen', 49, 'Ask your own documents',
  'A private assistant for your team that finds the answer in your files and shows the page it came from.',
  ['Connected to Drive, Notion, SharePoint or a folder', 'Answers with a link to the source', 'People see only what they may see', 'Says "not found" when it is not there', 'Works in the browser, Slack or Teams', 'New files picked up by themselves', 'A report of questions with no good document'],
  'Somebody in your company knows the answer, and four people a day interrupt them to ask. The rest of it sits in a folder called "Final v3".\n\nWe index the documents, clean up the worst of them and put one question box on top. This is often called RAG: the AI looks things up first and writes second, with the source underneath.\n\n**Private by design.** Your files are not used to train public models, and access follows the rights you already have.',
  [['How many documents can it handle?', 'From fifty to many thousands. The quality of the documents matters more than the number.'], ['Can customers use it too?', 'Yes, as a second assistant that sees only the public files.'], ['Can it run on our own server?', 'Yes. See private AI for that option.']]), [
  ['ai-knowledge-team', 'Team assistant', 'One source, one team.', 900, 0, '1', 14, ['Up to 500 documents', 'Answers with sources', 'Browser or Slack', '30 days of tuning'], true],
  ['ai-knowledge-company', 'Company assistant', 'Many sources, with access rights.', 2500, 6000, '1', 35, ['Several sources kept in step', 'Rights by role', 'Slack, Teams and browser', 'Usage and gap reports', '60 days of tuning']],
]);
add(ai('ai-document-processing', 'AI document processing', 'FileText', 50, 'Invoices and forms, read and filed',
  'AI reads your invoices, receipts, forms and contracts, checks the numbers and puts them where they belong.',
  ['Reads PDFs, scans, photos and emails', 'Pulls out the fields you name', 'Checks totals, dates and duplicates', 'Asks a person when it is not sure', 'Writes to QuickBooks, Xero, a sheet or your system', 'Files the original under the right name', 'A log of every document and every change'],
  'Typing an invoice takes three minutes. Finding the one that was typed wrong takes an afternoon.\n\nModern AI reads messy scans well, but not perfectly. So we add rules a machine can check, such as totals that must add up and suppliers that must exist, and send the doubtful ones to a person. You decide how strict that is.\n\n**We measure it first.** We run a hundred of your old documents through it and show you how many came out right.',
  [['How accurate is it?', 'It depends on the documents, so we test with yours before you decide. Clean invoices come out almost always right, handwriting less often.'], ['Is it safe for personal data?', 'We use services that do not train on your files, keep the data in the region you choose and delete it on a schedule.']]), [
  ['ai-documents-start', 'One document type', 'Invoices, or receipts, or one form.', 700, 0, '1', 14, ['Test with 100 of your files', 'Up to 15 fields', 'Checks and a review list', 'One destination'], true],
  ['ai-documents-flow', 'Document flow', 'From the inbox to the books.', 1800, 5000, '1', 28, ['Up to 5 document types', 'Approval steps', 'Accounting or ERP connected', 'Search across all files', '60 days of support']],
]);
add(ai('ai-email-assistant', 'AI email and calendar assistant', 'Mail', 51, 'An empty inbox by nine',
  'AI that sorts your mailbox, drafts replies in your words, chases the unanswered and prepares you for the next meeting.',
  ['Mail sorted into act, read and ignore', 'Drafts written from your past replies', 'Reminders for mails nobody answered', 'Meeting times found and offered', 'A one-page brief before each call', 'Notes and tasks after each call', 'Nothing is sent without your click'],
  'The day begins with an hour of mail that somebody else wrote for you to do. Most of it needs one of five replies.\n\nWe set up the sorting and the drafts in the Gmail or Outlook you already use. You open the mailbox, see six things that matter and a draft under each.\n\n**You stay in charge.** It writes, you send. After a while you may let it handle a few harmless kinds of mail alone.',
  [['Do you read our mail?', 'We set it up with test messages where we can, and with you on a call where we cannot. Access is yours to remove at any time.'], ['Does it work with Outlook and Gmail?', 'Both, for one person or for a shared mailbox.']]), [
  ['ai-email-personal', 'One mailbox', 'For an owner who drowns in mail.', 299, 0, '1', 5, ['Sorting rules', 'Drafts in your tone', 'Follow-up reminders', 'An hour of training'], true],
  ['ai-email-team', 'Team mailboxes', 'Shared inboxes, meetings and notes.', 900, 0, '1', 14, ['Up to 5 mailboxes', 'Mail given to the right person', 'Meeting briefs and notes', 'CRM connected', '30 days of tuning']],
]);
add(ai('ai-content-workflows', 'AI content workflows', 'PenTool', 52, 'One recording, a month of posts',
  'A production line that turns your calls, videos and notes into drafts for articles, posts and emails, with a person as editor.',
  ['Your voice written down as rules and examples', 'Recordings turned into text and sorted by topic', 'Drafts for blog, social and newsletter', 'Facts checked against your own sources', 'An approval step before anything goes out', 'Scheduling to your site and accounts', 'Product texts in bulk, for shops'],
  'AI on its own writes the average of the internet. Fed with your calls and your opinions, it writes a fair first draft of what you would say.\n\nSo we build the feeding part. You talk for twenty minutes, the system cuts it up, drafts the pieces and puts them in a list. An editor, yours or ours, makes them good and presses publish.\n\n**No flood.** We set a limit on how much goes out. Google and your readers both punish pages made only to fill space.',
  [['Will Google punish AI text?', 'Google says it judges the quality and the purpose, not the tool. Thin pages made in bulk are what gets sites in trouble, so we do not make them.'], ['Can it write in several languages?', 'Yes, and a native speaker should check what matters most.']]), [
  ['ai-content-setup', 'Content line setup', 'Built once, run by your team.', 600, 0, '1', 14, ['Voice guide', 'From recording to drafts', 'Approval list', 'Two channels connected', 'Training for your team'], true],
  ['ai-content-run', 'Content line, run by us', 'You talk, we publish.', 499, 0, 'm', 0, ['One call a month', '2 articles and 12 posts', 'A human editor', 'One newsletter', 'Monthly report']],
]);
add(ai('ai-video-creation', 'AI video, voice and images', 'Video', 53, 'A studio without the studio',
  'Product clips, explainers, voice-overs and ad pictures made with AI tools and finished by an editor.',
  ['Product photos placed in new settings', 'Short clips made from still pictures', 'Voice-overs in several languages', 'Presenter videos with a digital presenter', 'Subtitles and dubbing for videos you have', 'Ten versions of an ad for testing', 'A note of which parts are AI, for your records'],
  'A shoot for every product and every country is out of reach for most shops. AI covers the part in between: the tenth background, the Spanish voice, the version with the new price.\n\nAn editor picks, cuts and fixes. Raw AI video still gets hands, labels and logos wrong, and customers notice.\n\n**Clear rules.** We do not make fake customers, fake reviews or copies of real people without their written consent. We label AI video where a platform asks for it.',
  [['Can I use the results in ads?', 'Yes. We use tools whose licences allow business use, and we tell you which.'], ['Can you clone my voice?', 'Yours, yes, with your written consent. The voice stays in your account.']], ['video']), [
  ['ai-video-pack', 'AI video pack', 'Six short clips for ads and social.', 299, 0, '1', 7, ['6 clips up to 30 seconds', 'Voice-over and subtitles', 'Three sizes each', 'Two rounds of changes'], true],
  ['ai-product-images', 'AI product pictures', 'Your product in twenty new places.', 199, 0, '1', 5, ['Up to 10 products', '20 finished pictures', 'Shadows and labels corrected', 'Sizes for shop and ads']],
]);
add(ai('ai-data-insights', 'AI reports and dashboards', 'BarChart3', 54, 'Ask the numbers a question',
  'Your sales, ads and accounts in one place, with a short written summary each week and a box to ask questions.',
  ['Shop, ads, accounts and CRM brought together', 'One dashboard with the numbers you run on', 'A written summary every Monday', 'A warning when something drops or jumps', 'Questions in plain words, with the figures behind them', 'Simple forecasts for stock and sales', 'Definitions written down, so everyone counts the same'],
  'Five tools, five logins and five different numbers for last month. Most owners give up and look at the bank balance.\n\nWe agree on eight or ten numbers first and on how each one is counted. Then the AI gets a job it is good at: saying in three sentences what changed and where to look.\n\n**Numbers come from the database, words from the AI.** It never adds up by itself, so a clever sentence cannot hide a wrong sum.',
  [['Which tools can you connect?', 'Shopify, WooCommerce, Stripe, QuickBooks, Xero, Google and Meta ads, Analytics, most CRMs and plain spreadsheets.'], ['Who can see it?', 'The people you name. Each one can get a different view.']]), [
  ['ai-insights-start', 'Weekly summary', 'Three sources, one message.', 600, 0, '1', 14, ['3 sources connected', 'One dashboard', 'Monday summary by email', 'Alerts'], true],
  ['ai-insights-full', 'Ask your data', 'All sources, with questions and forecasts.', 1800, 4500, '1', 30, ['Up to 8 sources', 'Questions in plain words', 'Forecasts', 'Views by role', '60 days of support']],
]);
add(ai('ai-strategy-consulting', 'AI consulting and team training', 'Lightbulb', 55, 'Start with the right job, not the newest tool',
  'We look at how your team works, name the three jobs worth giving to AI and teach people to use it safely.',
  ['Interviews with the people who do the work', 'A list of tasks with hours, risk and savings', 'Three to start with, and why', 'Tools compared by price and privacy', 'A one-page policy for your team', 'Hands-on training with your own tasks', 'A follow-up after thirty days'],
  'Every tool says it has AI now, and most teams already use some of it quietly. What is missing is a decision about where it helps, where it must not be used and who checks.\n\nWe spend a few days with your team and write down where the hours go. Some answers are not AI at all. A template or a simple automation is cheaper and never makes things up, and we say so.\n\n**Written for you to act on.** You get a short plan with prices. You can carry it out with us, alone or with somebody else.',
  [['We are only six people. Is this for us?', 'Yes. Small teams feel ten saved hours at once. The short version is made for you.'], ['Do you sell the tools you recommend?', 'No. We take no commission from tool makers.']]), [
  ['ai-roadmap', 'AI roadmap', 'Where to start, what it saves, what it costs.', 399, 0, '1', 7, ['3 interviews', 'Task list with hours and risk', 'Three first projects with prices', 'An hour to go through it'], true],
  ['ai-team-training', 'AI team training', 'Half a day with your own work on the screen.', 499, 0, '1', 7, ['Up to 12 people, online', 'Prompts for your tasks', 'Safety rules and policy', 'Recording and follow-up call']],
]);
add(ai('custom-ai-development', 'Custom AI apps and SaaS', 'Cpu', 56, 'Your idea, with AI inside and a real product around it',
  'We build AI products from first sketch to paying users: the model, the screens, the accounts and the billing.',
  ['The idea tested on real examples before any code', 'The right model for the job, and a way to switch', 'Accounts, plans, usage limits and billing', 'Test sets that show when quality drops', 'Cost per user watched from day one', 'Logs, privacy and abuse protection', 'Code and accounts in your name'],
  'A demo takes a weekend. The product takes the other ninety per cent: what happens when the model is slow, wrong, expensive or down.\n\nWe start with a test of thirty real cases. If the AI cannot do the job well enough, you have spent a small sum to learn it. If it can, we build the first version around the one thing people will pay for.\n\n**Not tied to one maker.** We work with models from Anthropic, OpenAI, Google and open ones, and we keep the switch in one place.',
  [['How long until people can use it?', 'A first version with accounts and payments usually takes six to ten weeks.'], ['Who owns the code?', 'You do, along with the accounts it runs on.'], ['Can you add AI to the app we have?', 'Yes. That is a smaller job; look at AI features for websites and apps.']]), [
  ['custom-ai-proof', 'AI proof of concept', 'Thirty real cases, one honest answer.', 750, 0, '1', 10, ['Test set from your examples', 'Two or three models compared', 'A working demo', 'Cost and quality report'], true],
  ['custom-ai-mvp', 'AI product, first version', 'Something people can sign up for.', 3500, 9000, '1', 60, ['Design and screens', 'Accounts, limits and billing', 'AI with tests and logs', 'Launch and 60 days of fixes']],
]);
add(ai('ai-tool-connections', 'AI tool connections (MCP)', 'Link2', 57, 'Let your assistant use your tools',
  'We connect Claude, ChatGPT and other assistants to your shop, CRM or database, so they can look things up and do the work.',
  ['A connector for your own system', 'Ready connectors set up and secured', 'Read-only first, actions later', 'A confirm step before anything changes', 'Sign-in and rights for each person', 'A log of what was read and done', 'A short guide with prompts that work'],
  'An assistant that cannot see your orders can only talk about orders. The Model Context Protocol, MCP for short, is the common plug that lets it look.\n\nWe build that plug for your system or set up one that exists. Then a question such as "which customers have not ordered since March" gets a real list, not advice on how to make one.\n\n**Safe steps.** It starts with reading. Writing, sending and deleting come later, one at a time, each with a person saying yes.',
  [['Which assistants can use it?', 'Claude, ChatGPT, many code editors and a growing number of others. One connector serves all that support the protocol.'], ['Is our data safe?', 'The connector shows only what we allow, to people who signed in, and keeps a log. We review it with you before it opens.']]), [
  ['mcp-setup', 'Connector setup', 'Tools that already have one.', 250, 0, '1', 4, ['Up to 4 tools connected', 'Rights and sign-in', 'Prompts for your team', 'A call to try it out']],
  ['mcp-custom', 'Custom connector', 'For your own software or database.', 900, 2500, '1', 14, ['Up to 10 actions', 'Read and confirmed write', 'Sign-in for each person', 'Logs, tests and a guide'], true],
]);
add(ai('private-ai', 'Private AI on your own server', 'Lock', 58, 'The help of AI, with the files at home',
  'Open AI models on a server you control, for firms whose data may not leave the building.',
  ['A model chosen for your tasks and your budget', 'A server in your office or your own cloud', 'A chat screen like the ones your team knows', 'Your documents connected, with rights', 'No outside company sees a question', 'Updates and backups', 'An honest comparison with the public models'],
  'Law firms, clinics and accountants often may not paste a client\'s file into a public chat. The team does it anyway, or goes without.\n\nOpen models have become good enough for summaries, drafts, search and sorting. We test two or three on your tasks and on the hardware you can afford, and show the results next to a public one.\n\n**It is not for everyone.** You pay for a server whether you use it or not. If a business plan with a proper data agreement covers your rules, that is cheaper, and we will say so.',
  [['Is it as clever as ChatGPT or Claude?', 'For everyday writing and search it comes close. For hard reasoning the best public models are still ahead.'], ['What does the hardware cost?', 'A rented server with a graphics card starts at a few hundred dollars a month. A machine of your own costs a few thousand once.']]), [
  ['private-ai-trial', 'Private AI trial', 'See if it is good enough, for two weeks.', 600, 0, '1', 14, ['Rented server set up', 'Two models compared', 'Tested on your tasks', 'A written recommendation'], true],
  ['private-ai-setup', 'Private AI setup', 'Running, secured and explained.', 2500, 7000, '1', 30, ['Server and model installed', 'Sign-in for your team', 'Documents connected', 'Backups and updates', 'Training and 60 days of support']],
]);
add(ai('ai-app-rescue', 'AI-built app repair', 'Wrench', 59, 'It worked in the demo',
  'You built an app with Lovable, Bolt, Replit, v0 or Cursor and got stuck. We make it safe, stable and ready for customers.',
  ['A review of the code, the database and the logins', 'Open doors closed: keys, rights and payments', 'The bug that comes back, found and fixed', 'Moved to hosting and a domain you own', 'Tests for the parts that earn money', 'Backups and error alerts', 'A guide so you can go on building'],
  'The first eighty per cent took a weekend. Now each fix breaks something else, and you are not sure who can read the customer table.\n\nThat is normal for apps made by prompts. The screens are often fine. The trouble sits underneath: access rules, keys left in the browser, payments that are never checked. We keep what works and repair the base.\n\n**You can keep prompting.** We leave the project in a shape in which the AI tools go on working, with tests that tell you when something breaks.',
  [['Will you tell me to start again?', 'Only when repair costs more than a rebuild, and we show you why. Most projects can be saved.'], ['Which tools do you work with?', 'Lovable, Bolt, Replit, v0, Cursor, Claude Code and most things built on React, Next.js and Supabase or Firebase.']]), [
  ['ai-app-check', 'App health check', 'What is wrong, what is urgent, what it costs.', 149, 0, '1', 3, ['Code and database reviewed', 'Security holes listed', 'A fixed price for each repair', 'A call to go through it'], true],
  ['ai-app-fix', 'Repair and launch', 'Safe, stable and on your own domain.', 600, 2500, '1', 14, ['Logins, rights and keys fixed', 'Main bugs repaired', 'Hosting and domain', 'Backups and alerts', '30 days of fixes']],
]);

export const services = defs;

/* ---------- Packages for services that had a page but no price yet, and new levels for older ones ---------- */
prices('brand-identity', [
  ['brand-logo', 'Logo', 'A mark that works small, large and in one colour.', 199, 0, '1', 7, ['Three directions', 'Two rounds of changes', 'Files for print and screen', 'Colours with codes']],
  ['brand-identity-kit', 'Brand kit', 'Logo, type, colours and the rules between them.', 499, 0, '1', 14, ['Everything in logo', 'Two typefaces and a colour set', 'Card, invoice and email signature', 'Social profile pictures', 'A short guide'], true],
  ['brand-identity-launch', 'Brand and website', 'The whole look, on paper and on screen.', 1199, 0, '1', 30, ['Everything in the brand kit', 'A website of up to 5 pages', 'Google Business Profile dressed', 'A month of support']],
]);
prices('google-business-profile', [
  ['gbp-setup', 'Profile setup', 'Claimed, filled in and verified once.', 149, 0, '1', 5, ['Claim and verification with you', 'Categories, services and area', 'Photos and description', 'Review link and QR code']],
  ['gbp-optimize', 'Optimize and grow', 'For new or quiet profiles.', 299, 0, 'm', 0, ['Full check of the profile', '4 posts a month', '6 photos a month', 'Services and products kept up to date', 'Reviews watched', 'Monthly report']],
  ['gbp-dominate', 'Lead the map', 'For busy areas and several locations.', 549, 0, 'm', 0, ['Everything in optimize and grow', '8 posts and 12 photos a month', 'Replies to reviews within two days', 'Positions on a street grid', '20 listings a month', 'Fake competitors reported'], true],
]);
prices('ai-search-visibility', [
  ['ai-visibility-check', 'AI visibility check', 'What the assistants say about you today.', 197, 0, '1', 5, ['40 questions on 4 assistants', 'Three competitors compared', 'Wrong facts and their source', 'The first five things to do'], true],
  ['ai-visibility-foundations', 'AI-ready website', 'Your own site, easy to read and quote.', 597, 0, '1', 14, ['Schema for business and services', 'llms.txt and clean structure', '5 pages rewritten to answer first', 'Crawlers checked', 'Before and after']],
]);
prices('digital-marketing', [
  ['local-and-ai-search', 'Local and AI search', 'Maps, Google and the assistants in one plan.', 1797, 0, 'm', 0, ['Local starter', 'AI visibility starter', 'One plan and one report', 'About $500 less than the two apart'], true],
]);
prices('agentic-ai-automation', [
  ['ai-agent-single', 'One AI agent', 'One job, done the same way every day.', 700, 0, '1', 14, ['One task mapped with you', 'Up to 4 tools connected', 'Approval before it acts', 'Logs and limits', '30 days of tuning'], true],
  ['ai-agent-team', 'Several agents together', 'Research, writing and checking, handed from one to the next.', 2200, 6000, '1', 35, ['Up to 5 agents', 'A person signs off at the key points', 'Cost and quality dashboard', '60 days of tuning']],
]);
prices('ai-integration', [
  ['ai-feature', 'One AI feature', 'Search, summaries or suggestions in the site you have.', 450, 1200, '1', 10, ['One feature designed and built', 'A limit on the monthly cost', 'Tested on your content', '30 days of fixes'], true],
  ['ai-features-pack', 'AI features pack', 'Several features on one base.', 1500, 4000, '1', 28, ['Up to 4 features', 'One place to change the model', 'Usage and cost report', '60 days of support']],
]);
prices('wordpress-theme-development', [
  ['wordpress-business-theme', 'WordPress site', 'A tidy WordPress site your team can edit.', 350, 900, '1', 14, ['Up to 7 pages', 'A light theme in your brand', 'Search basics', 'A recorded lesson'], true],
  ['wordpress-custom-theme', 'Theme made for you', 'Designed and coded from an empty file.', 900, 2500, '1', 28, ['Original design', 'Blocks for your editors', 'No page builder needed', 'Built for speed', 'Two months of support']],
]);
prices('wordpress-plugin-development', [
  ['wordpress-fix', 'WordPress fix', 'One problem, solved today or tomorrow.', 50, 150, '1', 2, ['One error, conflict or layout fault', 'Backup first', 'The cause explained']],
  ['wordpress-plugin', 'Plugin made for you', 'One small plugin that does your one thing.', 250, 1200, '1', 10, ['Written to WordPress standards', 'A settings page', 'Tested with your theme', 'Code and guide'], true],
]);
prices('woocommerce-customisation', [
  ['woocommerce-change', 'WooCommerce change', 'One change to the shop or the checkout.', 80, 400, '1', 4, ['Checkout, product or cart change', 'Tested with a real order', 'Kept safe through updates'], true],
  ['woocommerce-rules', 'Shop rules and connections', 'Prices, delivery and stock that follow your rules.', 450, 1500, '1', 14, ['Trade prices or bundles', 'Delivery and tax rules', 'Stock or accounts connected', '30 days of fixes']],
]);
prices('shopify-theme-customisation', [
  ['shopify-change', 'Shopify theme change', 'One section, page or annoyance.', 80, 350, '1', 4, ['One theme change', 'Works on phones', 'Editable in the theme editor'], true],
  ['shopify-theme-upgrade', 'Theme upgrade', 'A faster shop with fewer apps.', 450, 1500, '1', 14, ['New home and product pages', 'Apps replaced with theme code', 'Speed work', '30 days of fixes']],
]);
prices('headless-cms-development', [
  ['headless-site', 'Headless site', 'Your editor behind, a fast site in front.', 1500, 5000, '1', 35, ['WordPress, Sanity or Strapi', 'Next.js front end', 'Preview before publishing', 'Two months of support'], true],
]);
prices('web-app-development', [
  ['web-app-first-version', 'Web app, first version', 'The one thing people will use every day.', 1200, 4000, '1', 35, ['Logins and roles', 'One main flow, done well', 'Admin screen', '30 days of fixes'], true],
  ['web-app-full', 'Full web app', 'Portals, dashboards and payments.', 3000, 10000, '1', 75, ['Several roles and flows', 'Payments and emails', 'Tests, backups and alerts', '60 days of fixes']],
]);
prices('pwa-development', [
  ['pwa-upgrade', 'Turn a site into an app', 'Icon on the phone, works on a bad connection.', 300, 900, '1', 7, ['Install prompt and icon', 'Offline pages', 'Push messages', 'Tested on Android and iPhone'], true],
]);
prices('api-integration', [
  ['api-connection', 'One connection', 'Two systems that talk to each other.', 200, 800, '1', 7, ['One integration in one direction or both', 'Errors caught and reported', 'Written guide'], true],
  ['api-custom', 'Your own API', 'For apps, partners and future ideas.', 800, 3000, '1', 21, ['Designed with you', 'Keys, limits and logs', 'Documentation and tests']],
]);
prices('email-template-design', [
  ['email-template-one', 'One email template', 'Looks right in Outlook, Gmail and on phones.', 80, 0, '1', 3, ['Original design', 'Tested in the main mail programs', 'Loaded in your tool']],
  ['email-template-set', 'Email set', 'Welcome, order, reminder, offer and news.', 299, 0, '1', 7, ['5 matching templates', 'Dark mode checked', 'Loaded in your tool', 'Text suggestions'], true],
]);

export const packages = packs;
/* Packages of the older list that now live in the services above, under the same address. */
export const MOVED_PACKAGES = ['local-seo', 'seo-audit', 'ads-management', 'ai-chatbot'];
/* Pages of their own that a service page now covers. next.config.mjs sends their old address on. */
export const MERGED_PAGES = { 'local-seo': 'local-seo', 'technical-seo': 'technical-seo', 'google-ads-management': 'google-ads', 'ai-chatbot-development': 'ai-chatbot' };

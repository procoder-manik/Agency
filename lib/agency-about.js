/* The sections of the About page. Edit them in Admin > Pages > About once the site has a database. */
export const aboutBlocks = [
  { type: 'hero', heading: 'The people behind the pixels', text: 'We are a small remote team. One of us draws, one writes the code, one gets you found and one teaches machines to do the boring part. You get to know all of us.', primary: { label: 'Book a free call', href: '/contact' }, secondary: { label: 'See our work', href: '/portfolio' }, align: 'left', background: 'grid' },
  { type: 'stats', heading: 'In short', items: [{ value: 'One team', label: 'for design, code, search and AI' }, { value: '8 countries', label: 'with websites we made' }, { value: '1 day', label: 'until you hear back' }, { value: '100% yours', label: 'site, domain and accounts' }] },
  { type: 'split', heading: 'We started with a simple annoyance', body: 'A roofer pays one company for a website, another for Google and a third for the chatbot. When the phone stays quiet, each of them points at the other two.\n\nWe thought that was a silly way to run things. So we put design, code, search and automation at **one table**. The person who writes your page knows which words people search for. The person who runs your ads can change the page they lead to, the same afternoon.\n\nWe stay small so it keeps working that way. No account managers, no hand-overs, no meeting about the meeting.', image: '/brand/about.svg', imageSide: 'right' },
  { type: 'crew', heading: 'Six kinds of work, one conversation', intro: 'Every project has one contact who answers you. Behind that person sit these six.', items: [
    { title: 'Design', shape: 'letters', body: 'Listens first, then draws. You see your real words in the sketch, never filler text.', tags: 'Logos, pages, shop fronts, email', linkLabel: 'Brand identity', href: '/services/brand-identity' },
    { title: 'Development', shape: 'browser', body: 'Turns the sketch into a site that opens quickly on an old phone with two bars of signal.', tags: 'WordPress, Shopify, Wix, Webflow, Next.js', linkLabel: 'Websites', href: '/services/business-website-design' },
    { title: 'Search', shape: 'pin', body: 'Finds the words your customers type, then earns you a place under them, on Google, on Maps and in AI answers.', tags: 'Local SEO, technical SEO, AI search', linkLabel: 'Local SEO', href: '/services/local-seo' },
    { title: 'Ads and content', shape: 'megaphone', body: 'Spends your ad money as if it were ours, and tells you in plain words what came back.', tags: 'Google, Meta, TikTok, articles, video', linkLabel: 'Google Ads', href: '/services/google-ads' },
    { title: 'AI and automation', shape: 'robot', body: 'Builds the assistant that answers at midnight and the flow that files the lead before you wake up.', tags: 'Chatbots, voice agents, n8n, CRM', linkLabel: 'AI chatbots', href: '/services/ai-chatbot' },
    { title: 'Care', shape: 'shield', body: 'Updates, backups and small changes. The quiet job that nobody notices until it is missing.', tags: 'Updates, security, speed, support', linkLabel: 'Website care', href: '/services/maintenance' },
  ] },
  { type: 'steps', heading: 'What the first three weeks look like', intro: 'For a normal small business website. Larger work follows the same path with more days in it.', template: 'numbered', layout: 'grid', columns: '4', items: [
    { title: 'We listen', body: 'Thirty minutes on a call. What you sell, who buys it, and what annoys you about the site you have.', meta: 'Day 1' },
    { title: 'You get a number', body: 'A written scope with one price and one date. If a cheaper way would do, it says so.', meta: 'Day 2' },
    { title: 'You see it take shape', body: 'First the sketch, then a private link where the real site grows. You comment, we change.', meta: 'Days 3 to 14' },
    { title: 'It goes live', body: 'We move it to your domain, test every form, hand over the logins and show you around.', meta: 'Days 15 to 18' },
  ] },
  { type: 'siteWall', heading: 'Websites we have built', count: 24 },
  { type: 'features', heading: 'What you can count on', columns: '3', items: [
    { icon: 'Tag', title: 'Prices in the open', body: 'Every package has its price on this site. For the rest you get a written quote before we begin.' },
    { icon: 'KeyRound', title: 'You own it all', body: 'Domain, hosting, ad accounts and code are in your name. If you leave, everything leaves with you.' },
    { icon: 'MessageCircle', title: 'Straight answers', body: 'If you do not need something, we tell you. We would rather lose a sale than sell you a shelf item.' },
    { icon: 'Gauge', title: 'Fast by default', body: 'Speed, phone layout and search setup are part of every build. There is no box to tick for them.' },
    { icon: 'GraduationCap', title: 'You can run it', body: 'You get a short video and a written guide, so changing a price does not need a call to us.' },
    { icon: 'LifeBuoy', title: 'We stay around', body: 'Every project has a support window after launch. A care plan covers the months after that.' },
  ] },
  { type: 'versus', heading: 'Us, a big agency, or doing it yourself', intro: 'All three can be right. This is where they differ.', colA: 'NextGen Agency', colB: 'A big agency', colC: 'A website builder, alone', items: [
    { label: 'Who you talk to', a: 'The person who does the work', b: 'An account manager', c: 'A help page' },
    { label: 'Price', a: 'Written on this site', b: 'After a sales call', c: 'Low, plus your evenings' },
    { label: 'Time to a first site', a: 'About three weeks', b: 'Often two to four months', c: 'As long as you keep at it' },
    { label: 'Getting found', a: 'Planned from the first page', b: 'Often another department', c: 'Up to you' },
    { label: 'Best for', a: 'Small and growing businesses', b: 'Large companies with many teams', c: 'A hobby or a first test' },
  ] },
  { type: 'clientMap', heading: 'Far away, and still close', intro: 'We work by video call and shared notes, so your town does not matter. These are some of the places our work went live.' },
  { type: 'cta', heading: 'Now it is your turn to talk', body: 'Tell us what you do. We reply within one working day, and the first call is free.', primary: { label: 'Book a free call', href: '/contact' }, secondary: { label: 'See pricing', href: '/pricing' } },
];

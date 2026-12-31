import { FORM_TEMPLATES, FORM_DEFAULTS } from './forms.js';
import { POPUP_TEMPLATES, POPUP_DEFAULTS } from './popups.js';
import * as agency from './agency-content.js';
import * as catalogue from './agency-catalogue.js';
export { posts } from './agency-posts.js';

import { withSeo } from './seo-texts.js';

const { faqs, servicePages } = agency;

/* Default content. Used (1) by `npm run seed` to fill a fresh MongoDB, and
   (2) as a read-only fallback so the site still renders before MONGODB_URI is set.
   Edit everything from the admin panel after seeding; this file is only the start.
   Services, packages, articles, questions and projects live in agency-content.js. */
export { categories, projects } from './agency-content.js';
// The eight main services first, then the wider menu (agency-catalogue.js). Articles live in agency-posts.js.
export const services = [...agency.services, ...catalogue.services];
export const packages = [...agency.packages, ...catalogue.packages];

export const pages = [
  ...[
    {
      "slug": "about",
      "title": "About",
      "showInFooter": false,
      "showInHeader": false,
      "published": true,
      "hideTitle": true,
      "seoTitle": "About NextGen Agency",
      "seoDescription": "A small team of designers, developers and marketers who build fast websites, make them findable and automate the busywork.",
      "blocks": [
        {
          "type": "hero",
          "heading": "A small team that ships",
          "text": "Designers, developers and marketers who build fast websites, make them findable, and automate the busywork behind them.",
          "primary": {
            "label": "Book a free call",
            "href": "/contact"
          },
          "secondary": {
            "label": "See our work",
            "href": "/portfolio"
          },
          "align": "left",
          "background": "grid"
        },
        {
          "type": "split",
          "heading": "Small on purpose",
          "body": "We keep projects small enough that the people you talk to are the people doing the work. There is no account layer in between, so decisions are quick and nothing gets lost on the way.\n\nStrategy, design, code and search all sit at one table. The site we build is made to rank, the marketing we run points at pages that convert, and the repetitive work behind it is automated.",
          "image": "/brand/about.svg",
          "imageSide": "right"
        },
        {
          "type": "features",
          "heading": "What you can count on",
          "columns": "3",
          "items": [
            {
              "icon": "Tag",
              "title": "Clear prices",
              "body": "Fixed packages for common projects and a written quote for everything else. No surprise costs."
            },
            {
              "icon": "KeyRound",
              "title": "You own it all",
              "body": "Site, domain and accounts are registered in your name or handed over at launch."
            },
            {
              "icon": "Gauge",
              "title": "Speed and SEO built in",
              "body": "Clean structure, metadata, schema and performance are part of the build, not an add-on."
            },
            {
              "icon": "PenTool",
              "title": "Easy to run",
              "body": "You get training and a short written guide, so your team can make changes without us."
            },
            {
              "icon": "MessageCircle",
              "title": "Straight answers",
              "body": "If a cheaper option or another platform fits better, we will tell you."
            },
            {
              "icon": "LifeBuoy",
              "title": "Support after launch",
              "body": "Every project includes a support window, and care plans cover the months after that."
            }
          ]
        },
        {
          "type": "projects",
          "heading": "Recent work",
          "source": "featured",
          "count": 3
        },
        {
          "type": "cta",
          "heading": "Have a project in mind?",
          "body": "Tell us what you need. We reply within one business day.",
          "primary": {
            "label": "Book a free call",
            "href": "/contact"
          },
          "secondary": {
            "label": "See pricing",
            "href": "/pricing"
          }
        }
      ]
    },
    {
      "slug": "privacy-policy",
      "title": "Privacy policy",
      "showInFooter": true,
      "published": true,
      "content": "This site collects only what you send through the contact, booking and checkout forms: your name, email, phone number and project details. It is used to reply to you and deliver the work you order.\n\n## Booking a call\n\nCalls are booked through Calendly, which handles the details you enter there under its own privacy policy.\n\n## Payments\n\nCard and PayPal payments are processed by the payment provider. Card numbers never reach this server.\n\n## Contact\n\nEmail hello@nextgenagency.co to have your data removed."
    },
    {
      "slug": "terms-and-conditions",
      "title": "Terms and conditions",
      "showInFooter": true,
      "published": true,
      "content": "## Payment\n\nProjects start once payment, or the agreed deposit, is confirmed. Larger projects can be split across milestones.\n\n## Revisions\n\nEach package lists its revisions. Extra changes outside the agreed scope are quoted before work begins.\n\n## Refunds\n\nIf work has not started, you can cancel for a full refund. After work starts, refunds are pro-rated to the work delivered."
    }
  ],
  ...servicePages,
].map(withSeo);

/* Example case studies built from real projects. Edit the wording and add real numbers in Admin > Case studies. */
const agencyCaseStudies = [
  { slug: 'js-law-consultations-around-the-clock', title: 'Turning a one-page law firm site into a 24/7 consultation engine', client: 'JS Law', industry: 'Legal services', location: 'Canada',
    liveUrl: 'https://jslaw.ca/', project: 'jslaw', accent: '#4F46E5', cover: '', scrollImage: 'https://res.cloudinary.com/zeogua1s/image/upload/v1792341461/manik-portfolio/qpldqbnemj4torrpxeua.webp', featured: true, order: 1, published: true, publishedAt: '2026-09-20',
    duration: '3 weeks', startDate: '2024-03-04', endDate: '2024-03-22', platform: 'WordPress', team: 'Design, build and SEO',
    services: ['Website redesign', 'Local SEO', 'Conversion design'], technologies: ['WordPress', 'Elementor', 'Schema markup'],
    summary: 'JS Law had one page trying to cover every practice area and no way to act outside office hours. A rebuilt structure, page-level SEO and an always-on booking path changed that.',
    overview: 'JS Law is a Canadian law firm with several practice areas. Their site was a single long page: everything was there, but nothing was easy to find, and nothing ranked for the specific services clients search for.',
    challengeIntro: 'The site looked fine. The problem was structure.',
    challenges: [
      { title: 'One page for every practice area', body: 'Search engines and visitors could not tell what the firm actually does best, so specific searches landed on competitors.' },
      { title: 'No path to act after hours', body: 'Potential clients who found the site in the evening had to wait for the office to open, and many never came back.' },
      { title: 'No local search signals', body: 'There was no schema, inconsistent metadata and nothing tying the firm to the area it serves.' },
    ],
    approachIntro: 'Structure first, visuals second, SEO built in rather than bolted on.',
    approach: [
      { phase: 'Week 1', title: 'Map the practice areas', body: 'Listed what clients actually search for and planned one focused page per practice area, each with its own consultation path.' },
      { phase: 'Week 2', title: 'Design and build', body: 'Built the new pages mobile-first on WordPress with a booking flow that works whether or not the office is open.' },
      { phase: 'Week 3', title: 'SEO and launch', body: 'Added local schema and metadata to every page, mapped redirects from the old layout and launched with analytics connected.' },
    ],
    resultsIntro: 'The firm now hears from new clients around the clock.',
    results: 'Consultation requests now arrive in the evenings and on weekends, not just during office hours. Each practice area has its own page that can rank on its own.',
    metrics: [{ label: 'Consultation requests', before: 'Office hours only', after: '24/7' }, { label: 'Practice areas with their own page', before: 'None', after: 'All' }, { label: 'Build time', value: '3 weeks' }],
    testimonial: { quote: '', name: '', role: '' } },
  { slug: 'bmc-centre-find-help-in-two-clicks', title: 'Helping visitors under pressure find care in a couple of clicks', client: 'BMC Centre', industry: 'Healthcare and community services',
    liveUrl: 'https://bmccentre.org/', project: 'bmccentre', accent: '#0D9488', cover: '', scrollImage: 'https://res.cloudinary.com/zeogua1s/image/upload/v1792342171/manik-portfolio/kf0j82olnj1g99qznvtq.webp', featured: true, order: 2, published: true, publishedAt: '2026-09-10',
    duration: '3 weeks', startDate: '2024-05-06', endDate: '2024-05-24', platform: 'WordPress', team: 'Design, build and SEO',
    services: ['Website design', 'Accessibility', 'SEO'], technologies: ['WordPress', 'Elementor'],
    summary: 'People visiting a healthcare site are often stressed and on a phone. The new site puts services and contact details within a couple of clicks from any page.',
    overview: 'BMC Centre offers healthcare and community programmes. Their visitors are often in a hurry, on mobile, and looking for one specific thing.',
    challengeIntro: 'Every extra click costs someone who needs help.',
    challenges: [
      { title: 'Services were buried', body: 'Programmes were spread across long pages, so visitors had to scroll and guess.' },
      { title: 'Mobile visitors struggled', body: 'Most visitors arrive on phones, but the layout and buttons were built for desktop.' },
      { title: 'Low visibility in local search', body: 'The centre was hard to find for the area it serves.' },
    ],
    approachIntro: 'Design for the most stressed visitor first.',
    approach: [
      { phase: 'Week 1', title: 'Simplify navigation', body: 'Grouped every service into clear pages and put contact details in the header and footer of every page.' },
      { phase: 'Week 2', title: 'Accessible, mobile-first build', body: 'Large tap targets, readable type and high contrast on every page.' },
      { phase: 'Week 3', title: 'Local SEO and launch', body: 'On-page SEO and local search signals for the service area, then launch and handover.' },
    ],
    resultsIntro: 'Help is now a couple of clicks away from anywhere on the site.',
    results: 'Services and contact details can be reached in about two clicks from any page, on any device.',
    metrics: [{ label: 'Clicks to contact details', before: 'Several', after: '2' }, { label: 'Layout', before: 'Desktop-first', after: 'Mobile-first' }, { label: 'Build time', value: '3 weeks' }],
    testimonial: { quote: '', name: '', role: '' } },
];

export const caseStudies = [...agencyCaseStudies, ...catalogue.caseStudies];

export { landings } from './seed-landings.js';

export const apps = [];

export const settings = {
  "referrals": {
    "cookieDays": 30,
    "coupons": {
      "enabled": true
    },
    "referral": {
      "enabled": false,
      "rewardMode": "credit",
      "rate": 10,
      "maxReward": 50,
      "rewardCoupon": "",
      "couponDays": 90,
      "friendCoupon": "",
      "firstOrderOnly": true,
      "heading": "Invite a friend, save on your next order",
      "intro": "Share your link. When a friend orders and pays, you get a reward you can use on your next order."
    },
    "affiliate": {
      "enabled": false,
      "rate": 20,
      "autoApprove": false,
      "holdDays": 14,
      "minPayout": 50,
      "payoutMethods": [
        "bKash",
        "Nagad",
        "PayPal",
        "Payoneer",
        "Bank transfer"
      ],
      "heading": "Earn by recommending our work",
      "intro": "Send clients our way with your affiliate link and earn a commission on every paid order.",
      "terms": "Commission is paid on the amount the client actually pays. It becomes available after the holding period, once the order is not cancelled. Self-referrals and coupon sites are not allowed. Payouts are sent within 7 working days of a request."
    }
  },
  "integrations": {
    "seo": {
      "titleTemplate": "%s | NextGen Agency",
      "keywords": "web design agency, SEO agency, Next.js development, WordPress agency, AI automation",
      "noindex": false
    },
    "searchConsole": {
      "enabled": false,
      "code": ""
    },
    "bing": {
      "enabled": false,
      "code": ""
    },
    "ga4": {
      "enabled": false,
      "id": ""
    },
    "gtm": {
      "enabled": false,
      "id": ""
    },
    "googleAds": {
      "enabled": false,
      "id": "",
      "conversionLabel": ""
    },
    "metaPixel": {
      "enabled": false,
      "id": ""
    },
    "clarity": {
      "enabled": false,
      "id": ""
    },
    "customCode": {
      "head": {
        "enabled": false,
        "code": ""
      },
      "bodyStart": {
        "enabled": false,
        "code": ""
      },
      "bodyEnd": {
        "enabled": false,
        "code": ""
      }
    },
    "chat": {
      "mode": "builtin",
      "position": "left",
      "embedCode": "",
      "title": "Chat with NextGen",
      "greeting": "Hi! I'm the NextGen assistant. Ask about services, prices or timelines, or leave a message and the team will reply within one business day.",
      "ai": {
        "provider": "off",
        "model": ""
      },
      "whatsappHandoff": true,
      "quickReplies": [
        "How much does a website cost?",
        "How long does a website take?",
        "Do you do SEO?",
        "How can I pay?"
      ]
    }
  },
  "navigation": {
    "header": [
      {
        "label": "Services",
        "href": "/services"
      },
      {
        "label": "Work",
        "href": "/portfolio"
      },
      {
        "label": "Case studies",
        "href": "/case-studies"
      },
      {
        "label": "Areas",
        "href": "/service-areas",
        "mega": {
          "enabled": true,
          "layout": "areas",
          "areas": {
            "count": 4,
            "perColumn": 5,
            "allLabel": "All locations",
            "allHref": "/service-areas"
          },
          "featured": {
            "show": false
          },
          "bottom": {
            "show": true,
            "links": []
          },
          "columns": []
        }
      },
      {
        "label": "Pricing",
        "href": "/pricing"
      },
      {
        "label": "Blog",
        "href": "/blog"
      },
      {
        "label": "About",
        "href": "/about"
      }
    ],
    "cta": {
      "show": true,
      "label": "Book a free call",
      "href": "/contact"
    },
    "footerColumns": [
      {
        "title": "Agency",
        "links": [
          {
            "label": "About",
            "href": "/about"
          },
          {
            "label": "Work",
            "href": "/portfolio"
          },
          {
            "label": "Case studies",
            "href": "/case-studies"
          },
          {
            "label": "Pricing",
            "href": "/pricing"
          },
          {
            "label": "Contact",
            "href": "/contact"
          }
        ]
      },
      {
        "title": "Services",
        "links": [
          {
            "label": "Web development",
            "href": "/services/web-development"
          },
          {
            "label": "SEO",
            "href": "/services/seo"
          },
          {
            "label": "Digital marketing",
            "href": "/services/digital-marketing"
          },
          {
            "label": "Video editing",
            "href": "/services/video-editing"
          },
          {
            "label": "AI automation",
            "href": "/services/ai-automation"
          },
          {
            "label": "Website care",
            "href": "/services/website-care"
          }
        ]
      },
      {
        "title": "Resources",
        "links": [
          {
            "label": "Blog",
            "href": "/blog"
          },
          {
            "label": "Platforms",
            "href": "/platforms"
          },
          {
            "label": "Areas we serve",
            "href": "/service-areas"
          },
          {
            "label": "FAQ",
            "href": "/faq"
          },
          {
            "label": "Help center",
            "href": "/help"
          }
        ]
      }
    ],
    "showPagesInFooter": true,
    "showAppsInFooter": true,
    "appsTitle": "Products",
    "bottomText": "Designed by <a href=\"https://www.manikhossain.in/\" target=\"_blank\" rel=\"noopener\">Manik Hossain</a>"
  },
  "email": {
    "aiReply": {
      "provider": "chat",
      "model": "",
      "instructions": ""
    },
    "fromName": "NextGen Agency",
    "replyTo": "hello@nextgenagency.co",
    "signature": "NextGen Agency\nWebsites, SEO and automation",
    "autoReply": {
      "enabled": true,
      "subject": "Got it, {name}. Your project is on our desk",
      "heading": "Thanks for reaching out, {name}",
      "body": "Your message just landed in our inbox. We read every brief and reply within one business day, usually sooner.\n\nWhile you wait, have a look at recent work or book a free 30-minute call if you would rather talk it through."
    },
    "orders": {
      "placed": {
        "enabled": true,
        "subject": "Order {number} received: {package}",
        "body": "Thanks for your order. Complete the payment using the details on your order page and we will confirm it within a few hours."
      },
      "paid": {
        "enabled": true,
        "subject": "Payment confirmed for {number}",
        "body": "Your payment is confirmed and your project is booked. We will email you within one working day to kick things off. Your invoice is attached as a link below."
      },
      "in_progress": {
        "enabled": true,
        "subject": "Work has started on {package}",
        "body": "Good news: work on your project has started. You will get progress updates as we go."
      },
      "completed": {
        "enabled": true,
        "subject": "Your project is delivered",
        "body": "Your project is complete. Thank you for working with us. If anything needs a tweak in the next 30 days, just reply to this email."
      },
      "cancelled": {
        "enabled": true,
        "subject": "Order {number} has been cancelled",
        "body": "Your order has been cancelled. If you think this is a mistake or want to restart, reply to this email."
      }
    },
    "subscription": {
      "ownerAlerts": true,
      "reminderDays": "7, 1",
      "reminder": {
        "enabled": true,
        "subject": "Your {package} plan ends on {endDate}",
        "body": "Your {package} plan ({period}) ends on {endDate}, in {days} days. To keep everything running without a break, renew before that date. If you do not renew, the service is switched off when the plan ends."
      },
      "expired": {
        "enabled": true,
        "subject": "Your {package} plan has ended",
        "body": "Your {package} plan ended on {endDate}, so the service has been switched off. You can renew any time with the button below and we will switch everything back on."
      }
    }
  },
  "site": {
    "name": "NextGen Agency",
    "role": "Web design, SEO and automation agency",
    "tagline": "Websites, SEO and automation that bring in work.",
    "email": "hello@nextgenagency.co",
    "phone": "+880 16500-43801",
    "phoneTel": "+8801650043801",
    "whatsapp": "https://wa.me/8801720520782",
    "calendly": "https://calendly.com/developermanikhossain/30min",
    "location": "Remote team, working worldwide",
    "replyTime": "Within one business day",
    "available": true,
    "availabilityText": "Open for new projects",
    "avatar": "/brand/icon-512.png",
    "cvFile": "",
    "theme": {
      "defaultMode": "system",
      "defaultTone": "blue",
      "allowSwitch": true,
      "showTones": true,
      "tones": [
        "blue",
        "indigo",
        "emerald",
        "violet",
        "rose",
        "graphite",
        "sand"
      ]
    },
    "features": {
      "caseStudies": true,
      "caseStudiesInMenu": true,
      "customerAccounts": true,
      "trashDays": 30,
      "backToTop": true,
      "backToTopPosition": "right"
    },
    "socials": [
      {
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/in/pro-coder-manik/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/ProCoderManik"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/pro_coder_manik/"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/procoder-manik"
      }
    ],
    "footerNote": "We design, build and grow websites for small and mid-sized businesses, and automate the busywork behind them.",
    "seoTitle": "Website Design, SEO & AI Automation | NextGen Agency",
    "seoDescription": "A small team that builds fast websites, gets them found on Google and automates the busywork behind them. Clear packages, or book a free call.",
    "ogImage": "/brand/og.png"
  },
  "home": {
    "sections": {
      "about": true,
      "services": true,
      "work": true,
      "caseStudies": true,
      "apps": true,
      "process": true,
      "resume": false,
      "pricing": true,
      "testimonials": true,
      "blog": true,
      "faq": true
    },
    "caseStudies": {
      "heading": "Case studies",
      "intro": "The problem, what we did about it and what changed.",
      "count": 3
    },
    "apps": {
      "heading": "Products we are building",
      "intro": "Small, focused tools from our own desk."
    },
    "journey": {
      "heading": "What happens while you sleep",
      "intro": "An example: one enquiry, followed from a search to a booked job."
    },
    "hero": {
      "headline": "Websites that win you clients, not just compliments",
      "intro": "We design, build and grow fast websites for small and mid-sized businesses, then keep them working: design, SEO, marketing and automation from one team.",
      "primaryLabel": "Book a free call",
      "secondaryLabel": "See our work"
    },
    "stats": [
      {
        "value": "One team",
        "label": "for design, code, search and automation"
      },
      {
        "value": "6",
        "label": "platforms we build on"
      },
      {
        "value": "1 day",
        "label": "to reply to every enquiry"
      },
      {
        "value": "100%",
        "label": "yours: site, domain, accounts"
      }
    ],
    "tools": [
      "Next.js",
      "Laravel",
      "WordPress",
      "Shopify",
      "WooCommerce",
      "Squarespace",
      "Wix",
      "Webflow",
      "React",
      "Node.js",
      "Tailwind CSS",
      "Figma",
      "n8n",
      "Make",
      "Zapier",
      "HubSpot",
      "Google Ads",
      "Premiere Pro"
    ],
    "about": {
      "heading": "A small team that ships",
      "body": "We keep projects small enough that the people you talk to are the people doing the work. Strategy, design, code and search all sit at one table.\n\nEvery project starts with how your customers search and decide. The structure follows from that, and speed, schema and analytics go in while we build, not as an afterthought.",
      "quote": "A website should be more than a digital placeholder. It should bring in work.",
      "image": "/brand/about.svg"
    },
    "services": {
      "heading": "What we can take off your plate",
      "template": "service",
      "layout": "grid",
      "columns": "3",
      "showLinks": true,
      "linkLabel": "Learn more",
      "intro": "Pick one service or combine them. Every project starts with a free call.",
      "groups": []
    },
    "wall": {
      "count": 60
    },
    "work": {
      "heading": "Recent work",
      "intro": "Hover a site to scroll through it. Open any project for the brief, the build and the result.",
      "count": 6
    },
    "process": {
      "heading": "How we work",
      "template": "numbered",
      "layout": "grid",
      "columns": "4",
      "steps": [
        {
          "title": "Discovery call",
          "body": "We learn what you sell, who buys it and what the site has to do. You leave with a scope, a price and a date.",
          "time": "Free, 30 minutes"
        },
        {
          "title": "Plan and design",
          "body": "Sitemap, wireframes and a visual direction you approve before we build.",
          "time": ""
        },
        {
          "title": "Build and launch",
          "body": "Fast, accessible pages, set up for search from day one, on a staging link you can watch.",
          "time": ""
        },
        {
          "title": "Grow and care",
          "body": "Monthly updates, SEO and fixes so the site keeps earning.",
          "time": "Ongoing"
        }
      ]
    },
    "resume": {
      "heading": "",
      "intro": ""
    },
    "pricing": {
      "heading": "What do you need done?",
      "intro": "Pick the sentence that sounds like you. These are the real packages with their real prices."
    },
    "testimonials": {
      "heading": "What clients say",
      "columns": "2",
      "items": [
        {
          "quote": "This guy is exceptional. He made the delivery in a few hours when I was expecting at least 2 days. Great communication and unmatched skills when it comes to the web.",
          "name": "Bilal Rajpot",
          "source": "Fiverr client",
          "avatar": "/seed/avatars/avatar-bilal.svg"
        },
        {
          "quote": "Bloody awesome work, very professional. My website has already got bookings and it's only been live a few days. Will definitely recommend.",
          "name": "Tre Vordye",
          "source": "Fiverr client",
          "avatar": "/seed/avatars/avatar-tre.svg"
        }
      ],
      "logos": []
    },
    "blog": {
      "heading": "From the blog",
      "intro": "Things we explain to clients every week, written down. Most are in English and Bangla.",
      "count": 3
    },
    "faq": {
      "heading": "Questions we hear often",
      "items": [
        {
          "q": "What does your agency do?",
          "a": "We cover web development, SEO, digital marketing, video editing and AI automation. One team handles the website, the traffic to it and the systems behind it."
        },
        {
          "q": "How much does a website cost?",
          "a": "Our packages start at the prices on the pricing page. Custom work is quoted after a call."
        },
        {
          "q": "Which website platform is best for my business?",
          "a": "WordPress for content and flexibility, Shopify for stores, Squarespace or Wix for simple sites you edit yourself, Next.js or Laravel for custom features and speed. We recommend one on the first call."
        },
        {
          "q": "Can you redesign my existing website without losing my rankings?",
          "a": "Yes. We map every existing URL, set up redirects, keep the content that performs and check search performance after launch."
        },
        {
          "q": "Who owns the website and domain?",
          "a": "You do. We register accounts in your name or transfer them to you at handover."
        },
        {
          "q": "Do you offer payment plans?",
          "a": "Yes. Larger projects are split into stages, usually a deposit, a mid-project payment and a final payment on launch. Monthly services are billed monthly."
        },
        {
          "q": "Do you offer support after launch?",
          "a": "Yes. Every project includes a short support window, and ongoing care plans cover updates, backups, monitoring and changes."
        }
      ]
    },
    "cta": {
      "heading": "Have a project in mind?",
      "body": "Tell us what you need. We reply within one business day with next steps and a clear number."
    },
    "contact": {
      "heading": "Start a project",
      "intro": "Tell us about the project. We reply within one business day."
    }
  },
  "resume": {
    "headline": "",
    "summary": "",
    "experience": [],
    "education": [],
    "skills": [],
    "certifications": [],
    "languages": [],
    "highlights": [],
    "topSkills": [],
    "tools": [],
    "availability": ""
  },
  "seo": {
    "titleTemplate": "%s | NextGen Agency",
    "keywords": "",
    "noindex": false,
    "defaultDescription": "",
    "business": {
      "type": "ProfessionalService",
      "name": "NextGen Agency",
      "legalName": "NextGen Agency",
      "logo": "/brand/icon-512.png",
      "image": "/brand/og.png",
      "description": "We design, build and grow websites for small and mid-sized businesses: web development, SEO, digital marketing, video editing and AI automation.",
      "phone": "+8801650043801",
      "email": "hello@nextgenagency.co",
      "priceRange": "$$",
      "areaServed": "Worldwide",
      "foundingDate": "",
      "street": "",
      "city": "",
      "region": "",
      "postalCode": "",
      "country": "BD",
      "lat": "",
      "lng": "",
      "mapUrl": "",
      "hours": [],
      "sameAs": [],
      "ratingValue": null,
      "ratingCount": null,
      "knowsAbout": [
        "Web design",
        "Web development",
        "Next.js",
        "WordPress",
        "Shopify",
        "SEO",
        "Digital marketing",
        "Video editing",
        "AI automation"
      ]
    },
    "defaults": {
      "noindexCategories": false,
      "maxImagePreview": "large",
      "maxSnippet": -1,
      "maxVideoPreview": -1,
      "postSchema": "BlogPosting",
      "twitterCard": "summary_large_image"
    },
    "social": {
      "twitter": "",
      "facebookAppId": "",
      "locale": "en_US"
    },
    "schema": {
      "enabled": true,
      "breadcrumbs": true,
      "global": ""
    },
    "sitemap": {
      "enabled": true,
      "images": true,
      "builtin": true,
      "projects": true,
      "posts": true,
      "categories": true,
      "caseStudies": true,
      "pages": true,
      "exclude": [],
      "changefreq": "weekly"
    },
    "robots": {
      "mode": "auto",
      "disallow": [
        "/admin",
        "/api",
        "/checkout",
        "/order",
        "/invoice",
        "/account"
      ],
      "allow": [],
      "blockAi": [],
      "custom": "",
      "extra": ""
    },
    "ai": {
      "llms": true,
      "llmsFull": true,
      "summary": "",
      "details": "",
      "include": {
        "pages": true,
        "services": true,
        "projects": true,
        "posts": true,
        "caseStudies": true
      }
    },
    "indexnow": {
      "enabled": false,
      "key": ""
    },
    "redirects": {
      "autoSlug": true,
      "monitor404": true
    }
  },
  "aiwriter": {
    "provider": "auto",
    "fallback": true,
    "autoPolish": true,
    "model": "",
    "geminiModels": "",
    "groqModels": "",
    "openrouterModels": "",
    "brandVoice": "Plain, practical and honest, like a small agency team explaining things to a client over coffee. Short words. Real examples. No hype. Write as \"we\".",
    "audience": "small business owners",
    "tone": "friendly",
    "language": "English",
    "words": 1500,
    "semrushDatabase": "us",
    "feeds": [
      {
        "name": "Google News: AI",
        "url": "https://news.google.com/rss/search?q=artificial+intelligence+when:7d&hl=en-US&gl=US&ceid=US:en"
      },
      {
        "name": "TechCrunch AI",
        "url": "https://techcrunch.com/category/artificial-intelligence/feed/"
      },
      {
        "name": "The Verge AI",
        "url": "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml"
      },
      {
        "name": "MIT Technology Review AI",
        "url": "https://www.technologyreview.com/topic/artificial-intelligence/feed"
      },
      {
        "name": "Google AI blog",
        "url": "https://blog.google/technology/ai/rss/"
      },
      {
        "name": "OpenAI news",
        "url": "https://openai.com/news/rss.xml"
      },
      {
        "name": "VentureBeat AI",
        "url": "https://venturebeat.com/category/ai/feed/"
      }
    ]
  },
  "announcement": {
    "enabled": false,
    "preset": "brand",
    "bg": "#2F63E6",
    "text": "#FFFFFF",
    "size": "normal",
    "dismissible": true,
    "rememberDays": 7,
    "rotate": 6,
    "messages": [
      {
        "icon": "🎉",
        "text": "This month only: 20% off every website package with code",
        "code": "WELCOME20",
        "linkLabel": "See packages",
        "href": "/pricing",
        "newTab": false
      }
    ],
    "countdownTo": "",
    "countdownLabel": "Ends in",
    "pages": "all",
    "paths": [],
    "startAt": "",
    "endAt": "",
    "hideOnMobile": false
  },
  "popups": {
    "enabled": true,
    "maxPerVisit": 2,
    "gapSeconds": 30,
    "mobileFriendly": true
  },
  "payments": {
    "currency": "USD",
    "bdtRate": 122,
    "instructions": "Send the exact amount, then enter the transaction ID below. We confirm the payment and start within one working day.",
    "bkash": {
      "enabled": true,
      "accountType": "Personal",
      "number": "01650043801",
      "note": "Use Send Money. Add your order number as the reference."
    },
    "nagad": {
      "enabled": true,
      "accountType": "Personal",
      "number": "01650043801",
      "note": "Use Send Money. Add your order number as the reference."
    },
    "rocket": {
      "enabled": true,
      "accountType": "Personal",
      "number": "016500438011",
      "note": "Rocket numbers have 12 digits. Use Send Money."
    },
    "bank": {
      "enabled": false,
      "bankName": "Your bank name",
      "accountName": "NextGen Agency",
      "accountNumber": "0000000000000",
      "branch": "Branch name",
      "routing": "",
      "swift": "",
      "note": "International clients: include the SWIFT code above."
    },
    "card": {
      "enabled": true,
      "note": "Visa, Mastercard and Amex through SSLCommerz secure checkout."
    },
    "paypal": {
      "enabled": true,
      "email": "admin@manikhossain.in",
      "link": "",
      "note": "Send as Goods and Services, then enter the PayPal transaction ID."
    },
    "payoneer": {
      "enabled": true,
      "email": "admin@manikhossain.in",
      "note": "We will send a Payoneer payment request to your email within a few hours."
    }
  }
};

const tpl = (id) => JSON.parse(JSON.stringify(FORM_TEMPLATES.find((t) => t.id === id).form));
const mk = (name, slug, id, extra = {}) => {
  const t = tpl(id);
  return { ...FORM_DEFAULTS, ...t, name, slug, settings: { ...FORM_DEFAULTS.settings, ...(t.settings || {}) }, notify: { ...FORM_DEFAULTS.notify }, autoReply: { ...FORM_DEFAULTS.autoReply }, payment: { ...FORM_DEFAULTS.payment, ...(t.payment || {}) }, style: { ...FORM_DEFAULTS.style, ...(t.style || {}) }, ...extra };
};
export const forms = [
  mk('Project enquiry', 'project-enquiry', 'quote'),
  mk('Client survey', 'client-survey', 'survey'),
  mk('Newsletter', 'newsletter', 'newsletter'),
];

const ptpl = (id) => JSON.parse(JSON.stringify(POPUP_TEMPLATES.find((t) => t.id === id).doc));
const deep = (a, b) => { const o = { ...a }; for (const k of Object.keys(b || {})) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' ? deep(a[k], b[k]) : b[k]; return o; };
export const popups = [
  { ...deep(POPUP_DEFAULTS, ptpl('lead-magnet')), name: 'Free audit offer', slug: 'free-audit', template: 'lead-magnet', active: false },
  { ...deep(POPUP_DEFAULTS, ptpl('exit-intent')), name: 'Exit intent', slug: 'exit-intent', template: 'exit-intent', active: false },
];

/* Starter answers for the chat assistant, the /faq page and the Help center. */
export const knowledge = [...faqs, ...catalogue.knowledge];
export const knowledgeMore = [];
export const answerUpdates = [];
export const homeFaqUpdates = { add: [], replace: [] };
export const knowledgeV5 = [];

export const areaCategories = [
  { name: 'United States', slug: 'united-states', kind: 'Country', flag: '🇺🇸', accent: '#6391FF', summary: 'Websites for local businesses across the United States, built and managed remotely.', featured: true, published: true, order: 1, blocks: [] },
  { name: 'New York', slug: 'new-york', kind: 'City', parent: 'united-states', flag: '🗽', accent: '#8B7CFF', summary: 'Landing pages and websites for New York businesses that need calls and bookings from local search.', featured: true, published: true, order: 2, blocks: [] },
  { name: 'Los Angeles', slug: 'los-angeles', kind: 'City', parent: 'united-states', flag: '🌴', accent: '#F59E0B', summary: 'Websites for Los Angeles service businesses, built to rank for the neighbourhoods they serve.', featured: false, published: true, order: 3, blocks: [] },
  { name: 'Houston', slug: 'houston', kind: 'City', parent: 'united-states', flag: '🤠', accent: '#10B981', summary: 'Websites for Houston trades and home services, built to turn searches into calls.', featured: false, published: true, order: 4, blocks: [] },
  { name: 'Canada', slug: 'canada', kind: 'Country', flag: '🇨🇦', accent: '#EF4444', summary: 'Websites for Canadian small businesses, with local search set up for each city.', featured: false, published: true, order: 5, blocks: [] },
];
export const serviceAreas = [
  { title: 'Website design for dentists in New York', slug: 'website-design-for-dentists-in-new-york', area: 'new-york', niche: 'Dental clinics', service: 'web-development', headline: 'A dental website that fills New York appointment books', summary: 'A fast, trustworthy website for dental clinics in New York, with online booking, treatment pages and local SEO from day one.', heroNote: 'Free 15-minute call. No contracts.', template: 'aurora', accent: '#8B7CFF', showForm: true, highlights: [{ title: 'Treatment pages that rank', body: 'One clear page per treatment, written for what patients in New York search for.', icon: 'Search' }, { title: 'Booking that works on phones', body: 'A short form or booking link on every page, so a patient can book in under a minute.', icon: 'CalendarCheck' }, { title: 'Local trust signals', body: 'Reviews, insurance and team photos placed where patients decide.', icon: 'ShieldCheck' }], stats: [], content: 'Patients in New York choose a dentist from a phone, usually in a few seconds. This page shows what we build for dental clinics there: a quick site, clear treatment pages, easy booking and Google Business Profile links that match.', projects: [], caseStudies: [], blocks: [], featured: true, published: true, order: 1 },
  { title: 'Website design for car repair shops in New York', slug: 'website-design-for-car-repair-in-new-york', area: 'new-york', niche: 'Auto repair shops', service: 'web-development', headline: 'Get more New York drivers calling your garage', summary: 'A simple, fast website for auto repair shops in New York: services, prices, reviews and a tap-to-call button on every page.', heroNote: 'Free 15-minute call. No contracts.', template: 'split', accent: '#F59E0B', showForm: true, highlights: [{ title: 'Tap to call, everywhere', body: 'A call button that follows the visitor on phones.', icon: 'Phone' }, { title: 'Service pages for each repair', body: 'Brakes, oil, tyres and more, each with its own page for search.', icon: 'Wrench' }, { title: 'Reviews up front', body: 'Show real customer reviews next to every service.', icon: 'Star' }], stats: [], content: '', projects: [], caseStudies: [], blocks: [], featured: false, published: true, order: 2 },
  { title: 'Website design for dentists in Los Angeles', slug: 'website-design-for-dentists-in-los-angeles', area: 'los-angeles', niche: 'Dental clinics', service: 'web-development', headline: 'Dental websites that rank across Los Angeles', summary: 'A website for Los Angeles dental clinics built around treatment pages, neighbourhood search and simple booking.', heroNote: 'Free 15-minute call. No contracts.', template: 'spotlight', accent: '#F59E0B', showForm: true, highlights: [{ title: 'Neighbourhood pages', body: 'Pages for the areas of Los Angeles your clinic serves.', icon: 'MapPin' }, { title: 'Fast on every phone', body: 'Pages that load quickly on mobile connections.', icon: 'Gauge' }, { title: 'Clear next step', body: 'One booking action patients can find at once.', icon: 'CalendarCheck' }], stats: [], content: '', projects: [], caseStudies: [], blocks: [], featured: false, published: true, order: 3 },
  { title: 'Website design for plumbers in Houston', slug: 'website-design-for-plumbers-in-houston', area: 'houston', niche: 'Plumbing companies', service: 'web-development', headline: 'A plumbing website that rings the phone in Houston', summary: 'A fast, call-first website for Houston plumbers, with emergency service pages and local search set up.', heroNote: 'Free 15-minute call. No contracts.', template: 'minimal', accent: '#10B981', showForm: true, highlights: [{ title: 'Emergency page', body: 'A page for urgent jobs with a big call button.', icon: 'Phone' }, { title: 'Service area list', body: 'The Houston areas you cover, each with its own page.', icon: 'MapPin' }, { title: 'Quote request form', body: 'A short form that sends jobs straight to your phone.', icon: 'ClipboardList' }], stats: [], content: '', projects: [], caseStudies: [], blocks: [], featured: false, published: true, order: 4 },
];

/* Everything the knowledge base starts with (used when there is no database yet). */
export const knowledgeAll = knowledge;

import { CaseStudy } from '@/types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    "id": "cs1",
    "category": "SaaS & AI Products",
    "title": "Post-launch AI-Powered SMS Optimization for Shopify Merchants",
    "subtitle": "Postscript - SMS Marketing Platform",
    "role": "Senior Product Manager",
    "summary": "Owned post-launch product direction and iteration of Infinity Testing, an AI-powered message optimization system that generated hundreds of brand-aligned message variants and evaluated them against live subscriber segments. Used Brand Center as the brand-voice control layer and preserved merchant review before activation, defining product-specific quality criteria across brand fit, predicted click-through rate (CTR), and earnings-per-message (EPM). Infinity Testing campaigns delivered a 28% increase in EPM. In parallel, redesigned subscriber acquisition around SMS compliance and built analytics instrumentation across 18,000+ merchant accounts.",
    "challenge": "Standard A/B testing compared a small set of messages. Infinity Testing could explore hundreds of variants, but merchants hesitated to let generated copy speak for their brands. A message could score well on predicted performance and still be wrong for the merchant sending it. The post-launch work was to make brand fit and merchant control part of the product.",
    "approach": [
      {
        "title": "Owned Post-Launch Message Optimization",
        "description": "Owned post-launch product direction and iteration of Infinity Testing, where generative AI produced hundreds of brand-aligned message variants and predictive analytics tested them against live subscriber segments. Used Brand Center as the brand-voice control layer and preserved merchant review before activation to address the trust barrier that initially slowed adoption. Defined product-specific quality criteria across brand fit, predicted CTR, and earnings-per-message."
      },
      {
        "title": "Redesigned Subscriber Acquisition Around Compliance",
        "description": "Redesigned the opt-in flow around one-tap mobile opt-in as default, incentive timing repositioned from 'discount upfront' to 'discount after first purchase', simplified consent language, and compliance safeguards baked into the experience rather than added after the fact. Proved that compliance and growth could reinforce each other rather than trade off."
      },
      {
        "title": "Built Analytics Instrumentation at Merchant Scale",
        "description": "Designed analytics instrumentation establishing earnings-per-message and click-through rate as primary product KPIs across 18,000+ merchant accounts. Used engagement data to identify SMS-specific decay patterns and prioritize a re-engagement automation roadmap."
      }
    ],
    "outcomes": [
      {
        "title": "Revenue Impact",
        "description": "28% increase in earnings-per-message across Infinity Testing campaigns."
      },
      {
        "title": "Acquisition Improvement",
        "description": "32% increase in opt-in conversion and 18% reduction in acquisition cost through redesigned subscriber acquisition flow."
      },
      {
        "title": "Analytics Scale",
        "description": "Instrumentation deployed across 18,000+ merchant accounts with EPM and CTR established as product-wide primary KPIs."
      }
    ],
    "keyMetric": {
      "label": "Earnings Per Message",
      "value": "+28%",
      "description": "Increase in revenue per SMS sent"
    },
    "lessons": [
      {
        "title": "Trust Is the Prerequisite for AI Adoption",
        "description": "Infinity Testing adoption was slower than projected because merchants didn't trust AI-generated copy for their brand voice. Using Brand Center as a prerequisite for AI features and preserving merchant review before activation addressed the trust barrier before asking merchants to adopt AI-generated messaging."
      }
    ],
    "slug": "ai-sms-personalization-postscript"
  },
  {
    "id": "cs2",
    "category": "B2B E-Commerce",
    "title": "Unifying a B2B E-Commerce Platform Post-Merger",
    "subtitle": "FORVIA HELLA - B2B E-Commerce Platform",
    "role": "Senior Product Manager",
    "summary": "The unified catalog delivered €12M+ in first-year cross-sell revenue across 60,000+ workshops following the Faurecia-HELLA combination. The challenge was integrating Faurecia's 15,000+ SKUs into a single-vendor catalog without breaking the existing search and checkout experience. We drove adoption by establishing digital order share as the North Star Metric and redesigning the multi-item checkout flow.",
    "challenge": "HELLA Partner World operated as a single-vendor catalog optimized for lighting and electronics products. Post-merger, three core challenges emerged: integrating Faurecia's 15,000+ SKUs without degrading search/navigation; commercial misalignment with cross-functional stakeholders operating in silos with conflicting priorities; and UX debt in checkout flows optimized for single-vendor ordering that created friction for multi-item, cross-brand purchases.",
    "approach": [
      {
        "title": "Phased Catalog Integration",
        "description": "Partnered with data teams to audit Faurecia catalog quality, defined MVP scope with top 500 SKUs by revenue potential, validated search/filter functionality before full 15,000 SKU integration at Month 12."
      },
      {
        "title": "Cross-Functional Alignment",
        "description": "Established weekly syncs with engineering, data, and commercial teams. Translated business requirements ('maximize cross-sell') into product specs (unified search, cross-brand recommendations, multi-item cart UX)."
      },
      {
        "title": "B2B UX Optimization",
        "description": "Conducted workshop user research to identify friction points, redesigned cart and checkout for mobile optimization and multi-item ordering, implemented Userlane digital adoption platform for contextual guidance."
      },
      {
        "title": "Measurement & Iteration",
        "description": "Defined success metrics (order completion time, self-service adoption, NPS), launched GA4 analytics instrumentation, ran iterative A/B tests on catalog navigation and checkout variants."
      }
    ],
    "outcomes": [
      {
        "title": "Revenue Impact",
        "description": "First-year cross-sell revenue from the unified catalog reached €12M+"
      },
      {
        "title": "Operational Efficiency",
        "description": "Reduced order completion time by 35% through streamlined checkout flow and multi-item cart optimization."
      },
      {
        "title": "User Adoption",
        "description": "Increased self-service adoption by 40% via Userlane digital adoption tools, reducing customer support tickets for catalog navigation issues."
      },
      {
        "title": "Customer Satisfaction",
        "description": "Improved Net Promoter Score by 22 points post-optimization."
      }
    ],
    "keyMetric": {
      "label": "First-Year Cross-Sell",
      "value": "€12M+",
      "description": "Revenue through unified catalog"
    },
    "lessons": [
      {
        "title": "MVP Scope Prevents Paralysis",
        "description": "Early alignment on 500-SKU MVP (vs. full 15,000) enabled faster validation and reduced risk. Phased rollout mitigated integration failures that could have disrupted revenue for 60,000 workshop customers."
      },
      {
        "title": "Earlier User Research Saves Rework",
        "description": "Conducted workshop interviews in Month 4 (mid-project); earlier research in Month 1 would have informed catalog taxonomy decisions and avoided rework on search/filter architecture."
      }
    ],
    "slug": "unifying-b2b-ecommerce-forvia"
  },
  {
    "id": "cs3",
    "category": "E-Commerce Expansion",
    "title": "Expanding E-Commerce Operations Across 4 LatAm Markets",
    "subtitle": "Natura & Co (via Accenture) - Multi-Country E-Commerce Platform",
    "role": "Senior Product Manager / Digital Commerce",
    "summary": "Drove a 45% increase in checkout conversion for Natura Brazil and expanded the platform across 4 LatAm markets in just 6 months. The challenge was optimizing for a unique social commerce model where consultant-shared links were the primary acquisition path, requiring country-specific payment localization (Mercado Pago, PSE, WebPay, OXXO), languages, and regulatory requirements. We achieved rapid scale by standardizing a rollout playbook across a 50+ person distributed team.",
    "challenge": "Brazil's e-commerce checkout suffered from high abandonment due to complex address entry and fragmented payment preferences. A key nuance: Natura's acquisition model relied on beauty consultants sharing product links directly with customers, meaning checkout optimization had to account for the full social commerce funnel. Phase 2 required expanding to LatAm markets with distinct localization requirements while maintaining an aggressive 6-month timeline.",
    "approach": [
      {
        "title": "Data-Driven Experimentation",
        "description": "Conducted comprehensive funnel analysis and heatmaps. Ran structured A/B experiments across simplified checkout flows, Google Maps address autocomplete, and expanded payment methods in Brazil (Pix, Mercado Pago, Buy Now Pay Later)."
      },
      {
        "title": "Playbook Development",
        "description": "Documented Brazil learnings into standardized rollout playbook covering technical implementation sequences, localization requirements framework, QA testing protocols, and stakeholder communication cadences."
      },
      {
        "title": "Phased Market Launch",
        "description": "Used Argentina as full-cycle pilot (10-12 weeks) to validate playbook despite smaller market size, then parallelized Colombia, Chile, and Mexico (5-6 weeks each) using standardized approach and shared platform components."
      },
      {
        "title": "Distributed Coordination",
        "description": "Aligned engineering, UX, data, and commercial teams across 5 countries without direct authority, translating technical complexity into business outcomes for client leadership."
      }
    ],
    "outcomes": [
      {
        "title": "Conversion Performance",
        "description": "+45% conversion rate and -15% cart abandonment in Brazil through simplified checkout, address autocomplete, and expanded payment methods."
      },
      {
        "title": "Market Expansion",
        "description": "4 countries launched in 6 months with 90%+ feature parity, expanding addressable market by approximately 40%."
      },
      {
        "title": "Efficiency Gains",
        "description": "The rollout programme reported a 35% reduction in time to market for subsequent launches. The team reused the Argentina playbook and shared platform components."
      }
    ],
    "keyMetric": {
      "label": "Conversion Rate",
      "value": "+45%",
      "description": "Increase in checkout conversion"
    },
    "lessons": [
      {
        "title": "Pilot Market Investment Pays Dividends",
        "description": "Argentina gave us a full localization cycle to test the playbook before using it for subsequent markets. The pilot exposed what needed to be standardized and what had to remain local."
      },
      {
        "title": "Feature Parity Thresholds Prevent Perfectionism",
        "description": "Accepting 90% feature parity (vs. 100%) allowed faster market entry while deferring edge cases to post-launch iterations. Diminishing returns beyond 90% would have delayed launches without proportional business value."
      }
    ],
    "slug": "expanding-e-commerce-latam"
  },
  {
    "id": "cs4",
    "category": "Mobile Checkout",
    "title": "Boosting Mobile Conversion for a Major Fashion Retailer",
    "subtitle": "C&A Brasil - Fashion E-Commerce Platform",
    "role": "Product Manager",
    "summary": "C&A’s mobile checkout programme recorded 28% higher conversion and 18% lower cart abandonment. Funnel analysis and heatmaps showed friction in address entry, multi-item carts and payment presentation. We tested changes to the flow alongside more visible installment pricing and expanded payment options.",
    "challenge": "Most traffic was mobile, but shoppers faced long forms and a cart that made it hard to review multiple items. Showing only the lump-sum price also hid installment options that mattered to customers deciding whether they could afford an order.",
    "approach": [
      {
        "title": "Funnel Analysis and Diagnosis",
        "description": "Used Google Analytics 360 for funnel analysis identifying drop-off points. Deployed Hotjar heatmaps to reveal mobile UX friction (form fields, CTA placement, multi-item cart complexity)."
      },
      {
        "title": "Mobile-First Checkout Redesign",
        "description": "Reduced form fields from 12 to 7 (removed redundant shipping info), implemented Google Maps API address autocomplete (reduced input errors by ~30%), streamlined multi-item cart flow."
      },
      {
        "title": "Payment Method Expansion",
        "description": "Introduced boleto bancário and made installment pricing visible by default. This addressed payment access alongside the changes to the mobile checkout flow."
      },
      {
        "title": "Experimentation Rigor",
        "description": "Ran controlled A/B tests with 7-day minimum runtime and statistical significance thresholds. Created experimentation playbook in Confluence for team reuse."
      }
    ],
    "outcomes": [
      {
        "title": "Conversion Impact",
        "description": "28% higher conversion across the checkout programme."
      },
      {
        "title": "Abandonment Reduction",
        "description": "18% lower cart abandonment across the checkout programme."
      },
      {
        "title": "Career Growth",
        "description": "As Product Manager, expanded ownership to the Checkout & Payments vertical."
      }
    ],
    "keyMetric": {
      "label": "Conversion Rate",
      "value": "+28%",
      "description": "Increase in checkout conversion"
    },
    "lessons": [
      {
        "title": "Mobile-First Prioritization",
        "description": "With 80% mobile traffic, desktop optimization would have been wasted effort. Accepted temporary desktop conversion dip for larger mobile gains."
      },
      {
        "title": "Stakeholder Negotiation Protects Long-Term Wins",
        "description": "Pushed back on marketing's request for email capture at cart stage. Negotiated post-purchase email capture instead, protecting conversion funnel while still meeting marketing's needs."
      }
    ],
    "slug": "boosting-mobile-conversion-ca"
  },
  {
    "id": "cs5",
    "category": "Conversational Commerce",
    "title": "Product Foundations for C&A's WhatsApp Commerce Channel",
    "subtitle": "C&A Brasil - WhatsApp Business Strategy",
    "role": "Product Manager",
    "summary": "While responsible for Checkout & Payments, I launched a WhatsApp Business API messaging integration with Salesforce Marketing Cloud for order notifications and lifecycle messages. Separately, I helped prepare C&A Brasil’s assisted-sales pilot by scoping the MVP, associate workflows and success measures. Sales and Commercial ran the pilot and owned the later rollout.",
    "challenge": "Store associates needed a way to help shoppers with sizing, availability and checkout in WhatsApp. Sales wanted richer automation, but C&A’s e-commerce platform, VTEX, did not have a native integration for the proposed workflow. The first decision was what associates could test without building a chatbot.",
    "approach": [
      {
        "title": "Scope an associate-led pilot",
        "description": "Helped define a first version for inventory lookup, order processing and a basic associate dashboard. Deferred chatbot personalization and predictive inventory until there was evidence that shoppers would buy through a conversation."
      },
      {
        "title": "Check integration feasibility",
        "description": "Mapped the API and inventory-sync constraints and specified how the proposed flow would hand off to checkout."
      },
      {
        "title": "Define how to judge the pilot",
        "description": "Defined measures for conversation-to-order conversion, response time and orders per associate, so Sales and Commercial could test buying behavior and associate workload together."
      }
    ],
    "outcomes": [
      {
        "title": "Messaging Integration",
        "description": "Launched the WhatsApp Business API integration with Salesforce Marketing Cloud for notifications and lifecycle messaging."
      },
      {
        "title": "Pilot Foundations",
        "description": "Delivered MVP scope, associate workflows and a measurement plan. Sales and Commercial led the H1 2020 pilot and the later scale-up."
      }
    ],
    "keyMetric": {
      "label": "Product contribution",
      "value": "Pilot scope & measurement",
      "description": "Technical requirements and associate workflows for the Sales and Commercial pilot."
    },
    "lessons": [
      {
        "title": "Test the service before automating it",
        "description": "The pilot needed to show that associates could complete orders without disproportionate manual effort. That was the signal to look for before investing in more automation."
      }
    ],
    "slug": "whatsapp-commerce-brazil"
  }
];

# ViktryLabs Product Bible
*The Experience Blueprint, Motion Language, and Psychological Conversion Blueprint*
*Version 1.0.0 — Target Standard: Apple/Vercel-Tier Digital Experience*

---

## 1. Complete User Journey Flow

The user journey is structured to take a visitor from initial curiosity to scheduling a consultation:

```
[ Visit / ] ──────────► [ Explore /services ] ──► [ Review /portfolio ] ──► [ Book Call /contact ]
     │                         │                        │                         ▲
     └─────────────────────────┴────────────────────────┴─────────────────────────┘
```

1. **Discovery**: The visitor lands on the Home Page (`/`). They immediately see the display headline, clean layouts, and client validation elements.
2. **Evaluation**: The visitor navigates to `/services` or `/portfolio` to review our technical capabilities and completed case studies.
3. **Validation**: The visitor reads a deep-dive Case Study (`/portfolio/[slug]`) to understand our problem-solving process and review metrics.
4. **Action**: The visitor enters the Contact Page (`/contact`) or opens the scheduler modal to book a discovery call.

---

## 2. Page-by-Page Experience Specifications

---

### 2.1 Home Page (`/`)

* **Why it exists**: The primary entry point. Sets the brand positioning and acts as the navigation hub.
* **Psychological Objective**: Move the visitor from curiosity to trust. Show them that ViktryLabs is an elite engineering team, not a low-cost outsourcing shop.
* **Visitor Action**: Book a discovery call or explore specialized services.
* **Target Emotions**: Respect, curiosity, trust, and alignment with our engineering standards.
* **Component Layout**:
  - `HeroSection`: Display typography, visual representation of clean code, and initial action buttons.
  - `TrustBanner`: Logos of high-profile client teams and certifications (Vercel, AWS).
  - `CapabilitiesGrid`: Previews of our core services (AI platforms, Next.js setups, database clustering).
  - `FeaturedCaseStudy`: Highlight of a successful project showing positive outcome metrics.
  - `ProcessTimeline`: 4-step diagram showing how we scope, architect, build, and test.
  - `TestimonialCarousel`: Verified quotes from technical founders.
  - `DiscoveryCTA`: Highlighted panel leading to the contact form.
* **Trust Signals**: Verified partner badges, customer metrics, and client logos.
* **Animations**:
  - Hero text elements slide up through overflow masks on load.
  - Subtle interactive cursor glows follow mouse movements.
  - Core section panels fade in as the user scrolls down the page.
* **Call to Action**: Primary button: "Book Discovery Call" (links to contact); Secondary button: "Explore Services".

---

### 2.2 Services Page (`/services`)

* **Why it exists**: Explains our technical capabilities in detail.
* **Psychological Objective**: Establish technical competency and answer "How do they build?".
* **Visitor Action**: Read specific services and click through to case studies.
* **Target Emotions**: Reassurance, trust, and technical clarity.
* **Component Layout**:
  - `ServicesHero`: Headline focusing on our engineering capabilities.
  - `TechnicalCapabilitiesGrid`: Detail blocks on AI integrations, server performance, and design systems.
  - `TechStackSection`: Visual interface displaying our core technologies (Next.js, TypeScript, Supabase, Tailwind, etc.).
  - `ArchitectureFaq`: Frequently asked questions about our process, IP ownership, and hosting setups.
  - `IntakeCTA`: Direct scheduling container.
* **Trust Signals**: Details on our security standards, uptime, and database schemas.
* **Animations**:
  - Staggered entry transitions on the tech stack grid.
  - Expandable FAQ accordions using smooth height reveals.
* **Call to Action**: Primary: "Book Technical Scoping Session"; Secondary: "Read Case Studies".

---

### 2.3 Portfolio Page (`/portfolio`)

* **Why it exists**: Proof of capability.
* **Psychological Objective**: Establish authority and validate our quality claims with real examples.
* **Visitor Action**: Click through to read individual case studies.
* **Target Emotions**: Interest, validation, and desire for similar results.
* **Component Layout**:
  - `PortfolioHero`: Headline focusing on the impact of our builds.
  - `ProjectFilterBar`: Categorizes projects (e.g. AI Automation, B2B SaaS, Mobile Portals).
  - `ProjectGrid`: Large preview cards displaying completed work and outcome metrics.
  - `MicroTestimonial`: Direct quote from a featured client.
  - `OutcomeCTA`: Standard conversion panel.
* **Trust Signals**: High-contrast, unedited screenshots of live platforms and real metrics.
* **Animations**:
  - Smooth grid filtering transitions using layout animation components.
  - Preview images scale up slightly on hover.
* **Call to Action**: Primary: "View Case Study"; Secondary: "Discuss Your Project".

---

### 2.4 Case Study Page (`/portfolio/[slug]`)

* **Why it exists**: A deep-dive explanation of a specific project.
* **Psychological Objective**: Build confidence by detailing how we solve complex technical challenges.
* **Visitor Action**: Book a discovery call.
* **Target Emotions**: Alignment with our technical values, confidence, and trust.
* **Component Layout**:
  - `CaseStudyHeader`: Large title, project details (role, tech stack, timeline), and core metric highlight.
  - `ChallengeSection`: Outlines the client's business problems.
  - `ArchitectureSection`: Diagram showing our technology choices and database structures.
  - `BuildSection`: Chronological breakdown of how we completed the sprints.
  - `OutcomeSection`: Real client metrics (e.g. load speed improvements, conversion lifts).
  - `ClientReviewBlock`: Direct testimonial from the project sponsor.
  - `FooterCTA`: Focuses on starting a similar project.
* **Trust Signals**: Complete screenshots of live software, code snippets, and verified client quotes.
* **Animations**:
  - Structural diagrams reveal as they enter the viewport.
  - Metrics numbers count up dynamically on scroll.
* **Call to Action**: Primary: "Start Your Project Setup"; Secondary: "Back to Portfolio".

---

### 2.5 Insights Page (`/blog`)

* **Why it exists**: Serves as our technical content hub and drives organic search traffic (SEO).
* **Psychological Objective**: Establish industry leadership by sharing deep technical insights.
* **Visitor Action**: Read articles and sign up for our newsletter.
* **Target Emotions**: Focus, learning, and recognition of our expertise.
* **Component Layout**:
  - `InsightsHero`: Headline focusing on technical engineering topics.
  - `FeaturedArticle`: Highlights our latest in-depth technical write-up.
  - `ArticleGrid`: List of blog articles filterable by category (Engineering, AI, Product Design).
  - `NewsletterForm`: Minimalist email signup form.
* **Trust Signals**: Author profiles, technical code examples, and citations.
* **Animations**:
  - Text fades and shifts upward on scroll.
* **Call to Action**: Primary: "Read Article"; Secondary: "Subscribe to Insights".

---

### 2.6 About Page (`/about`)

* **Why it exists**: Humanizes the company.
* **Psychological Objective**: Show the people behind the code and build personal trust.
* **Visitor Action**: Book a call or meet the team.
* **Target Emotions**: Safety, connection, and alignment with our company values.
* **Component Layout**:
  - `AboutHero`: Headline detailing our engineering philosophy.
  - `StorySection`: Our history, founding, and why we build.
  - `ValuesGrid`: Detailed cards outlining our focus on quality and transparency.
  - `TeamGrid`: Headshots, bios, and social links of key contributors.
  - `CompanyCTA`: Standard call to action panel.
* **Trust Signals**: Developer profiles, social links, and physical location details.
* **Animations**:
  - Values cards display subtle hover movements.
  - Images fade in smoothly as they enter the screen.
* **Call to Action**: Primary: "Partner with Us"; Secondary: "View Open Positions".

---

### 2.7 Contact Page (`/contact`)

* **Why it exists**: The conversion point.
* **Psychological Objective**: Make scheduling a scoping session simple and professional.
* **Visitor Action**: Complete the scoping form or book a call directly.
* **Target Emotions**: Clarity, focus, and intent to collaborate.
* **Component Layout**:
  - `ContactHero`: Headline welcoming prospects.
  - `DiscoveryForm`: Multi-step form with fields for budget, timeline, and tech specs.
  - `CalendlyWidget`: Integrates directly with our calendar.
  - `ContactSidebar`: Displays quick contact info, address details, and FAQs.
* **Trust Signals**: Secure data badges and privacy policy details.
* **Animations**:
  - Clean slide transitions between form steps.
  - Form validation states alert the user immediately.
* **Call to Action**: Primary: "Submit Project Brief"; Secondary: "Select Calendar Slot".

# Accredian Enterprise Page Clone

This project is a partial clone of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page, built using Next.js (App Router) and Tailwind CSS.

## 🚀 Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd accredian-clone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application running.

## 🛠 Approach Taken

1. **Analysis & Planning:**
   - Evaluated the reference website to understand its structure, color palette, typography (Inter font), and layout strategies.
   - Designed a component-driven architecture breaking the page into modular functional components (e.g., `HeroSection`, `StatsSection`, `CatFramework`).

2. **Development:**
   - Used Next.js App Router for modern file-based routing and performance.
   - Styled everything using Tailwind CSS with custom configuration for brand colors (`universal`: `#1A73E8`).
   - Implemented a responsive mobile-first design, ensuring navigation and grid layouts degrade gracefully on smaller screens.
   - Added Lucide React for consistent, scalable icons.

3. **API Integration (Bonus):**
   - Built a Next.js API route (`/api/lead/route.ts`) to handle submissions from the `CtaBanner` lead capture form, simulating a backend interaction with artificial network delay and success states.

## 🤖 AI Usage Explanation

During the development of this project, I paired with **Antigravity** (Google DeepMind's agentic AI assistant).

- **Where AI helped me:**
  - Analyzing the structure of the target website and breaking it down into distinct sections.
  - Scaffolding the Next.js project and setting up Tailwind configuration.
  - Generating the boilerplate code for the React functional components and mapping out the responsive Tailwind utility classes.
  - Implementing the mock API route for the lead capture form.

- **What I modified/improved manually:**
  - I orchestrated the overall architecture and guided the AI on exactly which sections to build.
  - Reviewed and refined the responsive behavior (padding, margins, grid structures).
  - Managed the final project assembly, verifying the UI components, and deploying to Vercel/GitHub.

## 🔮 Improvements with More Time

If I had more than 48 hours to refine this project, I would implement:
1. **Real Backend Integration:** Connect the `/api/lead` route to a database (e.g., Supabase or PostgreSQL) or a CRM (like HubSpot or Salesforce) to actually store leads.
2. **Animations & Micro-interactions:** Add Framer Motion to create smooth scroll reveals, parallax effects on the hero image, and hover state animations for the cards to make the page feel more "alive".
3. **Dynamic Content (CMS):** Integrate a Headless CMS (like Sanity or Contentful) so the marketing team could update FAQs, domains, and testimonials without a code deployment.
4. **Unit & E2E Testing:** Write Jest/React Testing Library tests for the components and Cypress/Playwright tests for the user flows (especially the form submission).
5. **Image Assets:** Replace the CSS placeholders and generic icons with exact brand imagery and custom SVG illustrations from the original site.

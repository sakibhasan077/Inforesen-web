# Inforisen — SMM Panel Platform

A modern, responsive, and premium SMM (Social Media Marketing) Panel website designed to help resellers, creators, agencies, and businesses grow their social media presence through affordable marketing services.

Inforisen focuses on a professional user experience, modern visual design, smooth interactions, and accessibility across desktop, tablet, and mobile devices.

---

## Preview

<!-- Replace with your actual deployed website URL and screenshots -->

**Live Website:** [Visit Live Website]( https://inforesen-web.vercel.app)

**Project Screenshots:** ![Homepage Screenshot](./public/images/web-home-page.png)

---

## Features

- **Modern UI/UX:** Premium design with a clean layout, orange accent colors, and elegant visual effects.
- **Dark & Light Themes:** Complete theme support with consistent styling across sections.
- **Fully Responsive:** Optimized layouts for desktop, tablet, and mobile devices.
- **Hero Section:** Engaging landing experience with custom illustrations and clear calls to action.
- **Growth Statistics:** Animated counters highlighting platform statistics.
- **Social Media Services:** Platform-based service navigation and featured service showcases.
- **How It Works:** Step-by-step explanation of the ordering process.
- **Payment Methods:** Visual presentation of international and local payment options.
- **Key Features:** Interactive feature cards and carousel.
- **Affiliate & Child Panel:** Dedicated section explaining earning opportunities.
- **Advantages:** Highlights the platform's major benefits.
- **Testimonials:** Customer feedback presentation.
- **Country-Based Services:** Dedicated service information for different markets.
- **FAQ:** Interactive accordion for frequently asked questions.
- **Blog:** Recent articles and marketing resources.
- **Smooth Animations:** Subtle scroll reveals, hover effects, transitions, and floating elements.
- **Reusable Components:** Modular and maintainable frontend architecture.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | Reusable UI components |
| Motion | Animations and transitions |
| Swiper.js | Interactive carousels |

---

## Project Structure

The project follows a modular and component-based architecture.

```text
inforisen/
├── public/
│   └── assets/
│       ├── images/
│       ├── icons/
│       └── backgrounds/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── GlobalGrowth.tsx
│   │   │   ├── Counter.tsx
│   │   │   ├── SmmServices.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── PaymentMethods.tsx
│   │   │   ├── KeyFeatures.tsx
│   │   │   ├── Story.tsx
│   │   │   ├── Advantages.tsx
│   │   │   ├── WhoCanBenefit.tsx
│   │   │   ├── AffiliatePanel.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── Faq.tsx
│   │   │   └── Blog.tsx
│   │   │
│   │   └── ui/
│   │
│   ├── hooks/
│   ├── lib/
│   └── types/
│
├── components.json
├── package.json
├── tsconfig.json
└── README.md
```

*Note: The structure above is an illustrative reference. Adjust it to match the actual project directories and filenames.*

---

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm, pnpm, or yarn
- Git

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd inforisen
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs the configured linter |

*Check `package.json` and update these commands if your project uses different scripts.*

---

## Design & User Experience

Inforisen follows a modern dark-first visual direction with warm orange accents.

### Design Principles

- Consistent typography and spacing.
- Reusable UI components.
- Subtle gradients and ambient background glows.
- Carefully balanced borders and shadows.
- Smooth and meaningful animations.
- Consistent light and dark theme experiences.
- Responsive layouts across screen sizes.

### Animation

The project uses Motion for React to provide:

- Scroll-triggered reveal animations.
- Staggered card entrances.
- Floating visual elements.
- Smooth hover interactions.
- Animated counters.
- Subtle background effects.

Swiper.js is used for interactive carousel experiences.

---

## Responsive Support

The website is designed to adapt to:

- Desktop screens.
- Laptop screens.
- Tablets.
- Mobile devices.

All major sections should maintain visual consistency and usability across different screen sizes.

---

## Development Guidelines

When contributing to this project:

1. Follow the existing component structure.
2. Use TypeScript for type safety.
3. Prefer reusable components over duplicated code.
4. Follow existing Tailwind CSS conventions.
5. Maintain both light and dark theme compatibility.
6. Preserve responsive behavior.
7. Avoid unnecessary dependencies.
8. Keep animations subtle and performance-friendly.
9. Test changes before committing.
10. Avoid modifying unrelated components.

---

## Future Improvements

Potential future enhancements include:

- Backend API integration.
- User authentication and account management.
- Service ordering and order tracking.
- Payment gateway integration.
- Affiliate dashboard.
- Child panel management.
- Customer support integration.
- Blog management system.

---

## License

This project is proprietary and intended for Inforisen.

Unauthorized copying, redistribution, or commercial use is not permitted without permission from the project owner.

---

## Acknowledgements

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Motion](https://motion.dev/)
- [Swiper.js](https://swiperjs.com/)

---

**Built with care for Inforisen.**
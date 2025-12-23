# Photography Portfolio

A stunning, modern photography portfolio built with Next.js 14, Sanity CMS, and beautiful animations. Perfect for photographers who want to showcase their work professionally.

## ✨ Features

- **Beautiful Gallery System** - Organize photos into collections with masonry grid layouts
- **Blog/Journal** - Share stories behind the lens with rich text content
- **E-commerce Ready** - Sell prints and photography sessions with Stripe integration
- **Contact Form** - Professional contact form with email notifications via Resend
- **Smooth Animations** - Page transitions and micro-interactions with Framer Motion
- **SEO Optimized** - Full metadata, Open Graph, structured data, and sitemap generation
- **Fully Responsive** - Gorgeous on all devices
- **Easy Content Management** - Sanity Studio for non-technical content editing

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **CMS**: Sanity.io
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Payments**: Stripe
- **Email**: Resend
- **Icons**: Lucide React
- **Typography**: Cormorant Garamond & Playfair Display

## 📦 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Sanity account (free tier available)
- Stripe account (for e-commerce)
- Resend account (for contact form)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo>
   cd tuvala
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `env.local.example` to `.env.local` and fill in your values:
   ```bash
   cp env.local.example .env.local
   ```

4. **Create a Sanity project**
   ```bash
   npx sanity init
   ```
   
   Copy the project ID and dataset name to your `.env.local`

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open the Sanity Studio**
   
   Visit `http://localhost:3000/studio` to start adding content

## 🎨 Customization

### Theme Colors

Edit the CSS variables in `src/app/globals.css`:

```css
:root {
  --background: #0a0a0a;
  --foreground: #fafafa;
  --accent: #e5c07b;
  /* ... more variables */
}
```

### Fonts

Change fonts in `src/app/layout.tsx` by importing different Google Fonts.

### Content Schema

Modify Sanity schemas in `src/sanity/schemas/` to fit your needs.

## 📁 Project Structure

```
src/
├── app/
│   ├── (site)/           # Main site routes
│   │   ├── page.tsx      # Homepage
│   │   ├── gallery/      # Gallery pages
│   │   ├── blog/         # Blog pages
│   │   ├── shop/         # Shop pages
│   │   └── contact/      # Contact page
│   ├── studio/           # Sanity Studio
│   └── api/              # API routes
├── components/
│   ├── ui/               # Reusable UI components
│   ├── home/             # Homepage sections
│   ├── gallery/          # Gallery components
│   ├── blog/             # Blog components
│   ├── shop/             # Shop components
│   ├── contact/          # Contact components
│   └── seo/              # SEO components
├── sanity/
│   ├── schemas/          # Content schemas
│   └── lib/              # Sanity utilities
└── lib/                  # App utilities
```

## 🔧 Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset (usually "production") |
| `SANITY_API_TOKEN` | Sanity API token for server-side operations |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret |
| `RESEND_API_KEY` | Resend API key for emails |
| `NEXT_PUBLIC_SITE_URL` | Your production site URL |

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy!

### Build Commands

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📝 Content Management

Access the Sanity Studio at `/studio` to manage:

- **Photos** - Individual images with metadata
- **Galleries** - Collections of photos
- **Blog Posts** - Rich text articles with images
- **Products** - Prints and services for sale
- **Site Settings** - Global site configuration

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this for your own portfolio!

---

Built with ❤️ for photographers who want to share their vision with the world.

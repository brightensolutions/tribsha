# TRIBSHA website (Next.js 15 + Tailwind 3 + Framer Motion)

    npm install
    npm run dev      # http://localhost:3000

Pages: Home, About, Services (+ /services/[slug]), Products (+ /products/[slug], one per industry), Contact.
- Copy: `lib/content.ts`. All image URLs: `lib/images.ts` (swap for files in /public).
- Logo: `public/logo.png` (your original artwork, cropped).
- Contact form is front-end only: wire `app/contact/Form.tsx` to an API route or email service, and add your address, phone and email on the contact page.

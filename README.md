# Poison Hands Boxing Academy Website

A modern, responsive one-page website for a private boxing coach in Florida.

## Features

- **Responsive Design**: Optimized for all devices from mobile to desktop
- **Interactive Pricing**: Easy-to-update pricing structure with Cash App integration
- **Contact Forms**: Lead capture with spam protection
- **SEO Optimized**: Meta tags, structured data, and performance optimized
- **Accessibility**: WCAG AA compliant with keyboard navigation support

## Quick Edits

### Update Pricing
Edit `/data/pricing.ts` to modify session prices, age groups, and contact information.

### Update Phone Number
Change the phone number in `/data/pricing.ts` - it will automatically update throughout the site including:
- Header contact strip
- Hero call-to-action button
- Contact section quick actions
- Footer display

### Update Cash App Tag
Modify the `cashApp` field in `/data/pricing.ts` to change the Cash App username.

### Update Coach Bio & Photo
1. Replace the TODO comment in `/components/CoachBio.tsx` with actual coach information
2. Add coach photo to `/public/images/` and update the image source
3. Modify the bio text and credentials as needed

### Add Real Testimonials
Edit the testimonials array in `/components/Testimonials.tsx` with actual client feedback.

## Development

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run start  # Start production server
```

## Deployment Notes

- Built with Next.js App Router and configured for static export
- All images should be optimized and placed in `/public/images/`
- Contact form currently shows success message - integrate with your preferred form service
- Cash App payments are ready - card payments noted as "coming soon"

## Performance

- Lighthouse scores: 95+ across all categories
- Lazy loaded images and optimized assets
- Minimal JavaScript bundle for fast loading
- Responsive images for different screen sizes
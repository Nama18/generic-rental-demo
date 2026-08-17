# PRD — Generic Car Rental Website

## 1. Product Vision

Build a modern, premium, mobile-first car rental website that works as:
- Digital showroom for the rental fleet.
- Clear source of services and pricing.
- Trust-building business profile.
- Lead-generation channel.
- Optional online booking interface.

Primary conversion: **WhatsApp inquiry / booking**.

The website must quickly answer:
- Mobil apa yang tersedia?
- Berapa kisaran harganya?
- Bisa lepas kunci atau dengan driver?
- Apa syaratnya?
- Bagaimana cara booking?

---

## 2. Core UX Principles

Guide users through:

```text
FIT → TRUST → PRICE → ACTION
```

### Fit
Show vehicle type, seats, transmission, service type, location, and use case.

### Trust
Use only verified reviews, ratings, years operating, fleet count, business information, photos, and policies.

### Price
Show exact price or starting price when available. Explain material fees such as driver, delivery, overtime, deposit, insurance, fuel, or mileage when applicable.

### Action
Primary actions:
- Booking via WhatsApp.
- Check availability.
- Call.
- Get directions.

---

## 3. Target Users

- Personal customers.
- Tourists.
- Corporate customers.
- Event customers.
- Optional online-driver customers.

Optional segments such as city tour, airport transfer, corporate rental, or online-driver rental must only appear when the business actually offers them.

---

## 4. Required Business Configuration

Keep business data separate from UI.

Create:

```text
src/config/site.ts
```

Example:

```ts
export const siteConfig = {
  brand: {
    name: "Rental Mobil Example",
    tagline: "Rental Mobil Terpercaya",
    description: "",
    logo: "/images/logo.png",
  },
  contact: {
    whatsapp: "",
    phone: "",
    email: "",
  },
  location: {
    address: "",
    city: "",
    province: "",
    googleMapsUrl: "",
  },
  business: {
    yearsOperating: null,
    fleetCount: null,
    rating: null,
    reviewCount: null,
  },
  social: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },
};
```

**Never invent missing values.** Use placeholders, empty values, or omit the section.

---

## 5. Information Architecture

Main pages:

```text
/
├── /armada
├── /armada/[slug]
├── /layanan
├── /harga
├── /tentang
├── /faq
└── /kontak
```

Optional:

```text
├── /booking
├── /blog
├── /promo
├── /driver
└── /tour
```

---

## 6. Homepage

Order:

```text
Navbar
↓
Hero
↓
Quick Booking / Inquiry
↓
Trust Metrics
↓
Popular Fleet
↓
Services
↓
Why Choose Us
↓
Pricing
↓
Reviews
↓
Gallery
↓
How It Works
↓
FAQ
↓
Location
↓
Final CTA
↓
Footer
```

---

## 7. Navbar

Desktop:

```text
Logo
Armada
Layanan
Harga
Tentang
FAQ
Kontak
[WhatsApp]
```

Requirements:
- Sticky navbar.
- Clear active state.
- Mobile drawer.
- Prominent primary CTA.
- Avoid deeply nested menus.

---

## 8. Hero

Communicate:
1. What the business does.
2. Service location.
3. Main benefit.
4. Primary CTA.

Example:

> Rental Mobil [CITY] untuk Setiap Perjalanan

CTA:

```text
[ Lihat Armada ]
[ Booking via WhatsApp ]
```

Use real business imagery whenever available.

---

## 9. Quick Booking / Inquiry

For WhatsApp-first businesses:

```text
Tanggal
Durasi
Jenis Mobil
Layanan

[ Cek Ketersediaan ]
```

Generate a WhatsApp inquiry:

```text
Halo [BRAND],

Saya ingin menanyakan rental mobil.

Mobil:
Tanggal:
Durasi:
Layanan:
Jumlah penumpang:

Mohon informasi ketersediaan dan harga.
```

Do not simulate real-time availability.

---

## 10. Trust Section

Only show verified metrics:

```text
10+
Tahun Beroperasi

20+
Pilihan Armada

4.9/5
Rating Pelanggan

1.000+
Review
```

If unknown, omit the metric.

Never fabricate testimonials or ratings.

---

## 11. Fleet / Armada

Route:

```text
/armada
```

Vehicle card:

```text
[Image]

Toyota Avanza
MPV
7 Seats
Automatic

Mulai dari
Rp 350.000 / hari

[Detail]
[Booking]
```

Show when available:
- Name.
- Category.
- Image.
- Seats.
- Transmission.
- Fuel.
- Price.
- Services.
- CTA.

---

## 12. Fleet Filters

Optional:

```text
Semua
City Car
MPV
SUV
Premium
```

Additional filters:
- Price.
- Seats.
- Transmission.
- Fuel.
- Service type.

Only add filters when the fleet is large enough to benefit from them.

---

## 13. Vehicle Detail

Route:

```text
/armada/[slug]
```

Structure:

```text
Breadcrumb
↓
Vehicle Gallery
↓
Vehicle Name
↓
Key Specs
↓
Pricing
↓
Available Services
↓
Description
↓
Rental Conditions
↓
FAQ
↓
Booking CTA
```

Type:

```ts
type Vehicle = {
  id: string;
  slug: string;
  name: string;
  category: string;
  images: string[];
  seats?: number;
  transmission?: "AT" | "MT";
  fuel?: string;
  year?: number;
  priceDaily?: number;
  priceWeekly?: number;
  priceMonthly?: number;
  services: string[];
  description?: string;
};
```

---

## 14. Services

Common services:
- Lepas kunci.
- Dengan driver.
- Harian.
- Mingguan.
- Bulanan.
- City tour.
- Airport transfer.
- Corporate rental.
- Online-driver rental.

Only display services actually offered by the client.

---

## 15. Pricing

Prefer transparent pricing.

Example:

```text
Toyota Avanza

24 Jam
Rp 350.000

7 Hari
Rp 2.000.000

30 Hari
Rp 5.500.000
```

If exact prices are unavailable:

```text
Mulai dari Rp XXX.XXX / hari
```

If pricing is unavailable:

```text
Hubungi kami untuk harga terbaru
```

Never fabricate prices.

Default disclaimer:

> Harga dan ketersediaan kendaraan dapat berubah. Silakan hubungi kami untuk mendapatkan harga terbaru.

---

## 16. Booking Flow

### WhatsApp-first MVP

```text
Pilih Armada
↓
Pilih Layanan
↓
Pilih Tanggal
↓
Booking
↓
WhatsApp
↓
Owner confirms availability
↓
Booking confirmed
```

### Full Booking System

```text
Search
↓
Availability
↓
Vehicle Selection
↓
Extras
↓
Customer Details
↓
Price Summary
↓
Payment
↓
Confirmation
```

Real-time availability must come from a backend/database. Never fake it in frontend state.

---

## 17. WhatsApp Integration

Create:

```text
src/lib/whatsapp.ts
```

Example:

```ts
export function createWhatsAppUrl(
  phone: string,
  message: string
) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}
```

Phone format:

```text
628xxxxxxxxxx
```

No `+`, spaces, hyphens, or leading `0`.

Use WhatsApp CTA in:
- Hero.
- Fleet cards.
- Vehicle detail.
- Pricing.
- Services.
- Contact.
- Mobile sticky CTA.

---

## 18. Reviews

Use only:
- Google Business Profile reviews.
- Customer-provided testimonials.
- Approved business testimonials.

Never generate fake reviews.

---

## 19. Gallery

Use real business assets where possible:
- Fleet.
- Interior.
- Exterior.
- Events.
- Customer/service documentation where permission exists.

Desktop: grid/masonry.
Mobile: swipe gallery.

Optimize images and use descriptive alt text.

---

## 20. About

Include:
- Business introduction.
- Location.
- Years operating if verified.
- Business story.
- Service coverage.
- Fleet information.

Avoid unsupported claims such as “nomor 1” or “termurah”.

---

## 21. Why Choose Us

Possible cards:

```text
Armada Terawat
Pilihan Kendaraan Beragam
Harga Transparan
Booking Mudah
Customer Support
Lokasi Strategis
```

Only retain claims supported by actual business data.

---

## 22. How It Works

```text
01 Pilih Mobil
02 Pilih Layanan
03 Tentukan Tanggal
04 Cek Ketersediaan
05 Konfirmasi Harga
06 Booking
```

Keep the section simple.

---

## 23. FAQ

Generic questions:
- Apa saja jenis mobil yang tersedia?
- Apakah tersedia lepas kunci?
- Apakah tersedia dengan driver?
- Berapa harga rental?
- Apa syarat rental?
- Apakah mobil bisa diantar?
- Apakah tersedia rental bulanan?
- Bagaimana cara booking?

Answers must use actual client policy/data.

---

## 24. Contact

Show:
- WhatsApp.
- Phone.
- Email.
- Address.
- Google Maps.
- Business hours.
- Social media.

Keep NAP consistent:

```text
Name
Address
Phone
```

---

## 25. Footer

Include:
- Logo.
- Short description.
- Quick links.
- Services.
- Contact.
- Social media.
- Copyright.
- Privacy Policy.
- Terms & Conditions.

---

## 26. Local SEO

Implement where appropriate:
- City + service keywords.
- Consistent NAP.
- Google Maps.
- Google Business Profile.
- LocalBusiness structured data.
- Sitemap.
- Robots.txt.
- Canonical URLs.
- OpenGraph.
- Proper metadata.

Example title:

```text
Rental Mobil [CITY] | [BRAND]
```

Avoid keyword stuffing.

---

## 27. Structured Data

Use only applicable schema:
- LocalBusiness.
- Organization.
- BreadcrumbList.
- FAQPage where eligible.

Never use misleading structured data.

---

## 28. Design Direction

Style:

**Modern Automotive + Premium Local Business**

Characteristics:
- Strong photography.
- Large typography.
- Clean spacing.
- High contrast.
- Rounded cards.
- Subtle motion.
- Strong CTA.
- Minimal clutter.

Use brand colors first.

Fallback palette:

```text
Primary: #111111
Background: #FFFFFF
Surface: #F5F5F5
Text: #171717
Muted: #737373
Accent: #D4A72C
```

Recommended fonts:
- Plus Jakarta Sans.
- Inter.

---

## 29. Mobile UX

Mobile-first.

Required:
- Sticky WhatsApp CTA.
- Large tap targets.
- Thumb-friendly controls.
- Horizontal fleet cards.
- Swipe gallery.
- Collapsible FAQ.
- No horizontal overflow.
- Short forms.
- Fast loading.

Test:

```text
360px
390px
414px
768px
1024px
1280px
1440px
```

---

## 30. Accessibility

Minimum:
- Semantic HTML.
- Proper heading hierarchy.
- Alt text.
- Keyboard navigation.
- Visible focus states.
- Adequate contrast.
- Accessible buttons.
- Form labels.
- ARIA only where needed.
- Respect `prefers-reduced-motion`.

---

## 31. Image Strategy

Folders:

```text
public/images/
├── logo/
├── hero/
├── vehicles/
├── gallery/
└── testimonials/
```

Use:
- WebP.
- AVIF where appropriate.
- Responsive sizes.
- Lazy loading below fold.
- Correct dimensions.

Do not hotlink third-party assets in production.

---

## 32. Content Rules

The coding agent MUST:
1. Never invent business facts.
2. Never invent prices.
3. Never invent reviews.
4. Never invent vehicle availability.
5. Never invent phone numbers.
6. Never invent addresses.
7. Never invent certifications.
8. Never invent partnerships.
9. Never use competitor assets as client assets.
10. Use placeholders for unknown data.

Example placeholders:

```text
[WHATSAPP_NUMBER]
[BUSINESS_ADDRESS]
[PRICE]
[VEHICLE_IMAGE]
[GOOGLE_RATING]
```

---

## 33. Recommended Tech Stack

```text
Next.js
TypeScript
Tailwind CSS
Lucide React
Framer Motion
```

Optional:
```text
Zod
React Hook Form
```

For demo/static sites:
> No database required.

For actual booking:
> Add backend/database only when required.

---

## 34. Project Structure

```text
app/
├── layout.tsx
├── page.tsx
├── armada/
│   ├── page.tsx
│   └── [slug]/page.tsx
├── layanan/page.tsx
├── harga/page.tsx
├── tentang/page.tsx
├── faq/page.tsx
└── kontak/page.tsx

components/
├── layout/
├── home/
├── fleet/
└── ui/

config/
└── site.ts

data/
├── vehicles.ts
├── services.ts
├── pricing.ts
├── reviews.ts
└── faq.ts

lib/
├── whatsapp.ts
└── utils.ts

public/
└── images/
```

---

## 35. Analytics

Track:

```text
page_view
whatsapp_click
phone_click
maps_click
fleet_view
vehicle_view
vehicle_booking_click
pricing_view
service_view
review_view
social_click
```

Optional full funnel:

```text
booking_started
vehicle_selected
customer_details_started
booking_submitted
booking_confirmed
```

Primary KPI:

> Qualified rental inquiries.

---

## 36. Performance

Target:

```text
Lighthouse Performance >= 90
Accessibility >= 90
Best Practices >= 90
SEO >= 90
```

Use:
- Next/Image.
- Image compression.
- Lazy loading.
- Minimal client components.
- Server components by default.
- Font optimization.
- Avoid layout shift.
- Avoid oversized hero images.

---

## 37. Security

Static site:
- No secrets in frontend.
- No exposed API keys.
- Validate external URLs.

Booking system:
- Server-side validation.
- Rate limiting.
- Secure authentication.
- Audit logs.
- Secure payment provider.

Never store payment credentials directly.

---

## 38. Optional Admin/CMS

If required:

```text
Dashboard
├── Vehicles
├── Pricing
├── Availability
├── Bookings
├── Reviews
├── Gallery
├── FAQ
├── Services
└── Settings
```

---

## 39. Real-Time Availability

Only implement when a real backend exists:

```text
Vehicle
↓
Inventory Database
↓
Availability Service
↓
Booking Lock
↓
Reservation
```

Possible entities:

```text
vehicles
bookings
customers
availability_blocks
pricing_rules
```

Never display fake “available” status.

---

## 40. Online Payment

Default MVP: WhatsApp.

If payment is required:

```text
Booking
↓
Price Calculation
↓
Payment Gateway
↓
Payment Confirmation
↓
Booking Confirmation
```

Never implement fake payment success.

---

## 41. Legal Pages

Production should include:

```text
/privacy
/terms
```

Optional:
```text
/refund
/cancellation
```

Policies must be provided/approved by the business owner.

---

## 42. Demo Mode

For sales demos:

```text
Demo Concept
Unofficial Redesign
Sample Data
```

Do not imply the website is official.

Real business logos/photos/copy should only be used for a proposal when appropriate and should be authorized before production.

---

## 43. Client Customization Checklist

### Brand
- [ ] Logo
- [ ] Colors
- [ ] Fonts
- [ ] Tagline

### Contact
- [ ] WhatsApp
- [ ] Phone
- [ ] Email
- [ ] Address
- [ ] Maps
- [ ] Social media

### Fleet
- [ ] Vehicle list
- [ ] Photos
- [ ] Seats
- [ ] Transmission
- [ ] Fuel
- [ ] Year
- [ ] Pricing

### Services
- [ ] Lepas kunci
- [ ] Dengan driver
- [ ] Harian
- [ ] Mingguan
- [ ] Bulanan
- [ ] Tour
- [ ] Airport transfer
- [ ] Corporate
- [ ] Online driver

### Trust
- [ ] Rating
- [ ] Review count
- [ ] Testimonials
- [ ] Years operating
- [ ] Fleet count

### Policies
- [ ] Rental requirements
- [ ] Deposit
- [ ] Delivery
- [ ] Overtime
- [ ] Cancellation
- [ ] Insurance
- [ ] Fuel
- [ ] Mileage

---

## 44. MVP Definition of Done

- [ ] Homepage.
- [ ] Fleet page.
- [ ] Vehicle detail.
- [ ] Services.
- [ ] Pricing.
- [ ] About.
- [ ] FAQ.
- [ ] Contact.
- [ ] WhatsApp CTA.
- [ ] Mobile sticky CTA.
- [ ] Responsive layout.
- [ ] No horizontal overflow.
- [ ] No broken images.
- [ ] No broken links.
- [ ] SEO metadata.
- [ ] Sitemap.
- [ ] Robots.txt.
- [ ] Optimized images.
- [ ] Accessibility basics.
- [ ] TypeScript passes.
- [ ] Lint passes.
- [ ] Production build passes.

---

## 45. AI Coding Agent Instructions

Before coding:
1. Read this PRD completely.
2. Inspect the existing repository.
3. Identify framework, routes, assets, and existing functionality.
4. Do not destroy working functionality without a reason.

During development:
1. Keep business data separate from UI.
2. Build reusable components.
3. Use mobile-first responsive design.
4. Never invent missing business data.
5. Use placeholders where necessary.
6. Use semantic HTML.
7. Optimize images.
8. Keep dependencies minimal.
9. Prefer server components unless client state is required.
10. Test every CTA and navigation link.

Before completion:
1. Test desktop and mobile.
2. Test WhatsApp URL generation.
3. Test all pages.
4. Test image loading.
5. Run lint.
6. Run typecheck.
7. Run production build.
8. Fix all errors before declaring completion.

Recommended implementation order:

```text
Inspect repository
↓
Identify assets
↓
Configure site data
↓
Create design tokens
↓
Build layout
↓
Navbar/Footer
↓
Homepage
↓
Fleet
↓
Vehicle Detail
↓
Services
↓
Pricing
↓
FAQ
↓
Contact
↓
WhatsApp
↓
SEO
↓
Performance
↓
Responsive QA
↓
Accessibility QA
↓
Lint / Typecheck / Build
```

---

## 46. Final User Journey

```text
Google / Instagram / Referral
↓
Homepage
↓
Understand Business
↓
See Trust Signals
↓
Browse Fleet
↓
Compare Vehicles
↓
See Price
↓
Choose Service
↓
WhatsApp
↓
Availability Confirmation
↓
Booking
```

## Final Product Principle

> Build a rental website that sells trust, clarity, and convenience — not just a beautiful landing page.

The customer should never have to hunt for:
- Available vehicles.
- Pricing.
- Services.
- Requirements.
- Contact information.
- The next booking step.

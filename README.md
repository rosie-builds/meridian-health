# Meridian Health — a global academic medical centre

**Live site:** https://meridian-health-delta.vercel.app

A full hospital-group website: eighteen departments, a searchable consultant directory, a four-step appointment flow, emergency and urgent-care guidance, insurance and international-patient pages, a patient-portal preview, a health library, a newsroom and four campus locations.

English is the default language, with a complete Arabic version (RTL, El Messiri) and a light/dark theme that persists.

![Homepage](screenshots/01-home-desktop.jpg)

## Pages

| Route | What it does |
| --- | --- |
| `#/` | Home: hero, capability band, specialty marquee, centres of excellence, consultants, care process, portal teaser, campuses, library, newsroom, second-opinion band |
| `#/departments` | 18 departments with category filters and search |
| `#/departments/:slug` | Department page: overview, what we treat, services, consultants, campuses |
| `#/doctors` | Consultant directory: search plus department, language and campus filters |
| `#/doctors/:slug` | Profile: bio, clinical focus, training, languages, clinics, next available slot |
| `#/book` | Four-step booking: specialty → consultant → day and time → details → review, with validation, a reference and an `.ics` download |
| `#/emergency` | Emergency and urgent care: emergency numbers by country, when to come in, when urgent care is enough, how triage works |
| `#/patients` | Visiting hours, what to bring, getting here, feedback |
| `#/insurance` | Direct-billing insurers, indicative self-pay prices, the pre-authorisation process, FAQ |
| `#/international` | Records review, estimates, visa letters, arrival, interpretation, going home |
| `#/portal` | Patient-portal preview with appointments, results, prescriptions, messages and bills (sample data) |
| `#/library`, `#/library/:slug` | Health library with category filters and full articles |
| `#/news` | Newsroom |
| `#/locations` | Four campuses with addresses, hours, departments and map links |
| `#/about` | Who we are, leadership, values, recruitment |
| `#/contact` | Contact form with topic routing, telephone lines, records office |

## Screenshots

| | |
| --- | --- |
| ![Centres of excellence](screenshots/02-home-centres.jpg) | ![Departments](screenshots/03-departments.jpg) |
| ![Consultant directory](screenshots/04-doctors.jpg) | ![Booking](screenshots/05-booking.jpg) |
| ![Emergency](screenshots/06-emergency.jpg) | ![Patient portal](screenshots/07-portal.jpg) |
| ![Dark theme](screenshots/08-home-dark.jpg) | ![Arabic RTL](screenshots/09-home-arabic.jpg) |

<p>
  <img src="screenshots/10-mobile-home.jpg" width="250" alt="Mobile home" />
  <img src="screenshots/11-mobile-doctors.jpg" width="250" alt="Mobile consultant directory" />
  <img src="screenshots/12-mobile-booking.jpg" width="250" alt="Mobile booking, Arabic" />
</p>

## Built with

- React 18 + Vite 5, no UI framework
- One hand-written design system in `src/styles.css` (tokens, light/dark themes, RTL rules, motion)
- Hash-based routing so every route works on any static host
- `Newsreader` + `DM Sans` for English, `El Messiri` for Arabic
- Generated imagery in `public/img` (no stock photography)
- Deployed to Vercel (`vercel.json` builds to `dist`)

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static build in dist/
```

## Notes

Meridian Health is a **fictional brand** built as a design demonstration. Clinicians, credentials, prices, insurers, addresses, telephone numbers and articles are sample content — not medical advice, not a real offer, and not affiliated with any existing hospital. No accreditations, awards or patient volumes are claimed anywhere on the site. The booking flow and portal store nothing and send nothing; the portal shows clearly-labelled sample data.

In an emergency, call your local emergency number.

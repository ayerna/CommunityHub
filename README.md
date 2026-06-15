<div align="center">

<img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
<img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
<img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" />
<img src="https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white" />

# 🇮🇳 Community Resource Hub India

**A modern, responsive web application helping Indian citizens quickly find hospitals, blood banks, ambulance services, pharmacies, NGOs, and emergency helplines.**

[🌐 Live Demo](#) · [🐛 Report Bug](https://github.com/ayerna/CommunityHub/issues) · [✨ Request Feature](https://github.com/ayerna/CommunityHub/issues)

</div>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Pages](#-pages)
- [Getting Started](#-getting-started)
- [Supabase Setup](#-supabase-setup)
- [Admin Dashboard](#-admin-dashboard)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🏥 About the Project

**Community Resource Hub India** is a citizen-first web platform designed to connect people with essential community services across India. Whether you need to find the nearest hospital, locate a blood bank, call an ambulance, or reach an NGO — this platform puts critical information at your fingertips.

### Why this project?

- 🚨 **Emergency access is fragmented** — different websites for different services
- 📱 **Mobile-first India** — designed to work beautifully on all screen sizes
- 🏛️ **Government-service aesthetic** — trustworthy, professional, accessible
- 🔍 **Search & filter** — find resources by name, category, or city in seconds

---

## 📸 Screenshots

| Home Page | Resource Directory |
|---|---|
| Hero search + category cards | Filtered resource grid |

| Emergency Helplines | Admin Dashboard |
|---|---|
| 12 helplines with click-to-call | Full CRUD management |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18 + Vite 8 |
| **Routing** | React Router v7 |
| **Database** | Supabase (PostgreSQL) |
| **Maps** | Leaflet.js + OpenStreetMap |
| **Icons** | Lucide React |
| **Notifications** | React Hot Toast |
| **Styling** | Vanilla CSS (custom design system) |
| **Fonts** | Google Fonts — Inter |

---

## ✨ Features

- 🔍 **Instant Search** — debounced search across resource names and descriptions
- 🗂️ **Smart Filtering** — filter by category (hospitals/blood banks/NGOs etc.) and city
- 🗺️ **Interactive Maps** — Leaflet + OpenStreetMap on each resource detail page
- 📞 **Click-to-Call** — tap any phone number to call directly on mobile
- 🧭 **Get Directions** — deep-links to Google Maps for navigation
- 📊 **Animated Stats** — count-up animations triggered on scroll
- 📋 **Notice Board** — community announcements with category filters
- 🔐 **Admin Dashboard** — full CRUD for resources and announcements
- 📱 **Fully Responsive** — hamburger menu, responsive grids (3→2→1 columns)
- ♿ **Accessible** — semantic HTML, `aria` attributes, click-to-call `tel:` links
- 🔗 **SEO Friendly** — meta tags, Open Graph, descriptive titles
- 🌐 **Offline-ready mock data** — works without Supabase for local development

---

## 📄 Pages

| Route | Page | Description |
|---|---|---|
| `/` | **Home** | Hero with search bar, 6 category quick-access cards, animated community impact stats, emergency banner, recent announcements |
| `/resources` | **Resource Directory** | Search by name · Filter by category & city · URL-synced filters · Paginated resource cards |
| `/resources/:id` | **Resource Details** | Full description · Leaflet map · Contact sidebar · Operating hours · Get Directions · Related resources |
| `/emergency` | **Emergency Helplines** | 12 national helplines (112, 100, 101, 108, 1091, 1098...) with gradient cards and click-to-call |
| `/notice-board` | **Community Notice Board** | Tab-filtered announcements · Upcoming vs past events · Health camps, blood donation, volunteer & awareness |
| `/admin/login` | **Admin Login** | Secure email/password login with show/hide password toggle |
| `/admin` | **Admin Dashboard** | Stats overview · Resource & announcement tables · Add/Edit/Delete modals |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/ayerna/CommunityHub.git
cd CommunityHub

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your Supabase credentials (see Supabase Setup below)

# 4. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

> **Note:** The app works without Supabase! It ships with 20 pre-loaded resources and 8 announcements using in-memory mock data.

### Available Scripts

```bash
npm run dev      # Start development server at localhost:5173
npm run build    # Build for production
npm run preview  # Preview production build locally
```

---

## 🗄️ Supabase Setup

To use a live database instead of mock data:

### 1. Create a Supabase Project

Go to [supabase.com](https://supabase.com), create a new project, and note your **Project URL** and **Anon Key**.

### 2. Run the Database Migration

In your Supabase dashboard → **SQL Editor**, paste and run the contents of:

```
supabase/schema.sql
```

This creates the `resources` and `announcements` tables with:
- ✅ Row Level Security (RLS) policies
- ✅ Public read access
- ✅ Auth-protected write access
- ✅ Rich seed data (20 resources across 6 categories, 8 announcements)

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Restart the Dev Server

```bash
npm run dev
```

The app automatically detects Supabase config and switches from mock data to live data.

### Database Schema

**`resources` table**

| Column | Type | Description |
|---|---|---|
| `id` | `uuid` | Primary key (auto) |
| `name` | `text` | Resource name |
| `category` | `text` | `hospitals` \| `blood_banks` \| `ambulance` \| `pharmacies` \| `ngos` \| `helplines` |
| `city` | `text` | City name |
| `address` | `text` | Full address |
| `phone` | `text` | Contact number |
| `availability_status` | `text` | `available` \| `limited` \| `unavailable` |
| `description` | `text` | About the resource |
| `latitude` | `numeric` | For map display |
| `longitude` | `numeric` | For map display |
| `operating_hours` | `text` | e.g. `24/7` or `Mon-Sat 9AM-6PM` |

**`announcements` table**

| Column | Type | Description |
|---|---|---|
| `id` | `uuid` | Primary key (auto) |
| `title` | `text` | Event title |
| `description` | `text` | Full details |
| `category` | `text` | `health_camp` \| `blood_donation` \| `volunteer` \| `awareness` |
| `event_date` | `date` | Date of the event |
| `location` | `text` | Venue/location |
| `organizer` | `text` | Organizing body |

---

## 🔐 Admin Dashboard

The admin dashboard at `/admin` lets you manage all resources and announcements.

### Demo Credentials

```
Email:    admin@community.gov.in
Password: Admin@1234
```

> These demo credentials work even when Supabase is connected — no Supabase Auth user needs to be created.

### Admin Features

- 📊 **Stats Cards** — total resources, available count, announcements, cities covered
- 🏥 **Resource Management** — add, edit, delete resources with a full-form modal
- 📋 **Announcement Management** — add, edit, delete community announcements
- 🔒 **Session-based Auth** — login state stored in `sessionStorage`

---

## 📁 Project Structure

```
CommunityHub/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AdminRoute.jsx      # Auth guard for admin pages
│   │   ├── AnnouncementCard.jsx
│   │   ├── Footer.jsx          # Emergency contacts grid + links
│   │   ├── MapView.jsx         # Leaflet + OpenStreetMap
│   │   ├── Navbar.jsx          # Responsive nav with hamburger
│   │   ├── ResourceCard.jsx    # Category icon, status badge, click-to-call
│   │   └── StatCard.jsx        # Animated count-up on scroll
│   ├── lib/
│   │   ├── db.js               # CRUD helpers + Supabase/mock fallback
│   │   ├── mockData.js         # 20 resources + 8 announcements seed
│   │   └── supabase.js         # Supabase client init
│   ├── pages/
│   │   ├── AdminDashboard.jsx  # Full admin CRUD UI
│   │   ├── AdminLogin.jsx      # Login form
│   │   ├── EmergencyHelplines.jsx
│   │   ├── Home.jsx
│   │   ├── NoticeBoard.jsx
│   │   ├── ResourceDetails.jsx
│   │   └── ResourceDirectory.jsx
│   ├── App.jsx                 # React Router routes
│   ├── index.css               # Full design system (tokens, components)
│   └── main.jsx                # Entry point
├── supabase/
│   └── schema.sql              # DB migration + RLS + seed data
├── .env.example                # Environment variable template
├── .gitignore
├── index.html                  # SEO meta tags + OG tags
├── package.json
└── README.md
```

---

## 🎨 Design System

The app uses a custom CSS design system defined in `src/index.css`:

| Token | Value |
|---|---|
| `--clr-primary` | `#1A3C6E` (Deep Blue) |
| `--clr-red` | `#C0392B` (Government Red) |
| `--clr-white` | `#FFFFFF` |
| Font | Inter (Google Fonts) |
| Border radius | `sm: 6px` · `md: 8px` · `lg: 12px` · `xl: 16px` |

### Prebuilt Components

- **Buttons**: `.btn`, `.btn-primary`, `.btn-red`, `.btn-outline`, `.btn-sm`, `.btn-lg`
- **Cards**: `.card`, `.card-body`, `.card-header`
- **Badges**: `.badge-available`, `.badge-limited`, `.badge-hospital`, `.badge-blood`, etc.
- **Forms**: `.form-control`, `.form-group`, `.form-label`
- **Layout**: `.container`, `.grid-2`, `.grid-3`, `.grid-4`, `.grid-6`
- **Modals**: `.modal-overlay`, `.modal`, `.modal-header`, `.modal-body`

---

## 🗺️ Seeded Data

The app ships with pre-loaded data for immediate use:

**20 Resources** across 6 categories:
- 🏥 5 Hospitals (AIIMS Delhi, KEM Mumbai, Rajiv Gandhi Chennai...)
- 🩸 3 Blood Banks (Red Cross Delhi, Tata Memorial Mumbai...)
- 🚑 3 Ambulance Services (CATS 102, MEMS 1916, 108 Karnataka)
- 💊 3 Pharmacies (Jan Aushadhi, Apollo, Medplus)
- 🤝 3 NGOs (HelpAge India, CRY, Smile Foundation)
- 📞 3 Helplines (112, 1091, 1098)

**8 Announcements**: Health camps, blood donation drives, volunteer events, awareness programs

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📝 License

Distributed under the MIT License.

---

<div align="center">

Made with ❤️ for India 🇮🇳

**[⬆ Back to top](#)**

</div>

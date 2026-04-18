# FindMe Bot - Automated Micro-Influencer Outreach System

## 1. Project Overview

**Project Name:** FindMe Bot
**Type:** Full-stack Web Application (Next.js + React)
**Core Functionality:** Automated discovery, enrichment, and personalized outreach generation for micro-influencers (5K-100K followers)
**Target Users:** Marketers, brand managers, and small businesses seeking micro-influencer partnerships

---

## 2. UI/UX Specification

### Layout Structure

**Page Sections:**
- **Header:** Fixed top navigation with logo, tagline, and dark mode toggle
- **Hero Dashboard:** Main workspace with 4-stage pipeline visualization
- **Stage Cards:** Discovery → Filter → Enrich → Generate (horizontal flow)
- **Results Panel:** Influencer cards grid with action buttons
- **Sidebar:** Settings panel (collapsible) for API keys and preferences

**Responsive Breakpoints:**
- Mobile: < 768px (stacked vertical layout)
- Tablet: 768px - 1024px (2-column grid)
- Desktop: > 1024px (full 4-stage horizontal pipeline)

### Visual Design

**Color Palette:**
- Background: `#0A0A0F` (near-black)
- Card Background: `#12121A` (dark slate)
- Card Border: `#1E1E2E` (subtle border)
- Primary Accent: `#F97316` (vibrant orange)
- Secondary Accent: `#22D3EE` (cyan)
- Success: `#10B981` (emerald)
- Text Primary: `#F8FAFC` (off-white)
- Text Secondary: `#94A3B8` (slate gray)
- Gradient Accent: `linear-gradient(135deg, #F97316 0%, #FB923C 100%)`

**Typography:**
- Headings: "Outfit" (Google Fonts) - weights 600, 700
- Body: "DM Sans" (Google Fonts) - weights 400, 500
- Monospace (metrics): "JetBrains Mono"
- H1: 48px, H2: 32px, H3: 24px, Body: 16px, Small: 14px

**Spacing System:**
- Base unit: 8px
- Section padding: 64px vertical, 32px horizontal
- Card padding: 24px
- Component gap: 16px
- Border radius: 12px (cards), 8px (buttons), 4px (inputs)

**Visual Effects:**
- Card hover: translateY(-4px) with glow effect `box-shadow: 0 0 30px rgba(249, 115, 22, 0.15)`
- Stage active: pulsing glow border animation
- Buttons: scale(1.02) on hover with 200ms transition
- Gradient text for key metrics: `background-clip: text`
- Subtle grid pattern overlay on background

### Components

**Stage Card (Discovery/Filter/Enrich/Generate):**
- Icon (48px), Title, Description
- Input controls specific to each stage
- "Run" button with loading spinner
- Status indicator (idle/running/complete)
- Result count badge

**Influencer Card:**
- Avatar (64px rounded)
- Name, Handle, Platform badges
- Key metrics: Followers (formatted K/M), Engagement Rate, Niche
- Trust score indicator (0-100)
- Actions: View Profile, Generate Outreach, Download

**Pipeline Progress Bar:**
- 4 connected nodes with stage names
- Active stage highlighted with gradient
- Connecting lines animate on completion

**Input Controls:**
- Dropdown (Niche selection): Beauty, Fashion, Fitness, Finance, Crypto, Lifestyle, Education
- Platform selector: Instagram, YouTube, LinkedIn, Hashtag-based, Public Directories
- Range sliders (followers, engagement rate)
- Multi-select checkboxes (collaboration types)
- Geographic filter (India regions)

**Modal/Drawer:**
- Detailed influencer profile view
- Enriched data display
- Generated outreach messages with copy buttons
- Edit/regenerate options

---

## 3. Functionality Specification

### Stage 1: Discovery

**Inputs:**
- Niche selection (multi-select from: Beauty, Fashion, Fitness, Finance, Crypto, Lifestyle, Education)
- Platform selection (multi-select from: Instagram, YouTube, LinkedIn, Hashtag-based, Public Directories)
- Target count: slider 10-50 (default 20)

**Process:**
- Call external influencer discovery API based on selections
- Fetch mock/demo data for prototype (since real APIs require auth)
- Return array of discovered influencers with basic profile data

**Output:**
- List of discovered influencers with: name, handle, platform, follower_count, avatar_url, bio

### Stage 2: Filter & Classify

**Inputs:**
- Follower range: 5,000 - 100,000 (slider)
- Minimum engagement rate: 0% - 10% (slider)
- Brand-fit criteria: checkboxes (Content Quality, Consistency, Authenticity, Audience Match)
- Geography: India-focused regions (North, South, East, West, All India)

**Process:**
- Filter discovered list by follower count and engagement
- Apply brand-fit scoring algorithm
- Classify by geography (for demo, random assignment)

**Output:**
- Filtered list with classification badges and fit scores

### Stage 3: Enrich

**Required Enrichment Fields:**
- Contact email (mandatory) - generate valid-format emails for demo
- Profile metrics (follower count, engagement, avg likes, avg comments)
- Content themes/tags
- All profile links (Instagram, YouTube, LinkedIn, etc.)
- Niche context

**Process:**
- For each filtered influencer, enrich with additional data
- Generate realistic contact emails based on handle
- Add content themes based on niche
- Add mock engagement metrics

**Output:**
- Enriched influencer profiles with all required fields

### Stage 4: Generate Outreach

**Collaboration Types:**
- Paid Sponsorship
- Affiliate Campaigns
- UGC Creation
- Brand Ambassador
- Barter Collaboration

**Outputs Generated per Influencer:**

a) **Email Collaboration Pitch** (60-90 words):
- Personalized greeting
- Reference to influencer's niche and content style
- Mention specific recent content/themes
- Clear collaboration value proposition
- Call to action
- Professional sign-off

b) **Instagram DM** (15-30 words):
- Casual, direct tone
- Quick value proposition
- Clear ask
- Link to portfolio/brand kit

**Process:**
- Use GROQ API to generate personalized messages
- Pass enriched data as context
- Template the messages based on collaboration type selected

### User Interactions & Flows

1. **Discovery Flow:** Select niche → Select platform → Set count → Click "Discover" → View results
2. **Filter Flow:** Adjust filters → Click "Apply" → View filtered results
3. **Enrich Flow:** Click "Enrich All" or select individual → View enriched data in cards
4. **Generate Flow:** Select collaboration type → Click "Generate" → View/copy messages
5. **Export Flow:** Select influencers → Click "Export CSV" or "Download All"

### Edge Cases

- No influencers found for criteria: Show friendly "No results" message with suggestions
- API rate limits: Queue requests with delay, show progress
- Missing email: Mark as "Needs Review" and exclude from generation
- GROQ API failure: Fallback to template-based generation with error message

---

## 4. Technical Specification

**Tech Stack:**
- Framework: Next.js 14 (App Router)
- Frontend: React 18, Tailwind CSS
- State Management: React Context + useState
- API Integration: GROQ SDK for outreach generation
- Icons: Lucide React

**Project Structure:**
```
/app
  /page.tsx (main dashboard)
  /layout.tsx
  /globals.css
/components
  /Header.tsx
  /StageCard.tsx
  /InfluencerCard.tsx
  /Pipeline.tsx
  /Filters.tsx
  /OutreachModal.tsx
/lib
  /api.ts (GROQ integration)
  /mockData.ts (demo influencer data)
  /types.ts
```

**Environment Variables:**
- `GROQ_API_KEY` - GROQ API key for message generation

---

## 5. Acceptance Criteria

### Visual Checkpoints
- [ ] Dark theme dashboard loads with 4-stage pipeline visible
- [ ] Stage cards have orange accent glow on hover
- [ ] Pipeline progress bar animates between stages
- [ ] Influencer cards display in responsive grid
- [ ] All text uses specified fonts (Outfit, DM Sans)
- [ ] Gradient accents on key metrics and buttons

### Functional Checkpoints
- [ ] Can select multiple niches and platforms
- [ ] Discovery returns mock influencer data
- [ ] Filters correctly reduce influencer list
- [ ] Enrichment adds email, metrics, and links
- [ ] GROQ generates personalized email (60-90 words)
- [ ] GROQ generates personalized DM (15-30 words)
- [ ] Messages reference niche, content style, and collaboration type
- [ ] Copy buttons work for generated messages
- [ ] Export functionality available

### Success Conditions
1. Full pipeline executes without errors
2. Generated messages meet word count requirements
3. Messages include all required personalization elements (niche, tone, content themes, value)
4. UI is responsive and visually polished
5. GROQ API integration functional (or graceful fallback)
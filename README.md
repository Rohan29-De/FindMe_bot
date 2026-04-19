# FindMe Bot - Automated Micro-Influencer Outreach System

An automated system for discovering Indian micro-influencers, enriching their profiles, and generating personalized collaboration outreach messages.

## Overview

FindMe Bot streamlines the influencer outreach process through a 4-stage pipeline:

1. **Discovery** - Find micro-influencers (5K-100K followers) using multiple platforms and niches
2. **Filter** - Refine by follower count, engagement rate, brand-fit score, and geography
3. **Enrich** - Add contact emails, profile metrics, content themes, and platform links
4. **Generate** - Create personalized email pitches and Instagram DMs using AI

## Features

- **Multi-platform Discovery**: Instagram, YouTube, LinkedIn, Hashtag-based, Public Directories
- **Niche Selection**: Beauty, Fashion, Fitness, Finance, Crypto, Lifestyle, Education
- **Smart Filtering**: Follower range, engagement rate, brand-fit criteria, India geography
- **Profile Enrichment**: Contact emails, follower counts, engagement metrics, content themes, profile links
- **AI-Powered Outreach**: NVIDIA Llama 3.1 API integration for generating personalized messages
- **Collaboration Types**: Paid Sponsorship, Affiliate Campaigns, UGC Creation, Brand Ambassador, Barter

## Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **State Management**: React hooks (useState, useEffect)
- **APIs**: NVIDIA Llama 3.1, Google Serper, YouTube Data API, Playwright
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm/yarn/pnpm/bun

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd FindMe_bot

# Install dependencies
npm install
```

### Environment Variables (Optional)

Create a `.env.local` file for enhanced functionality:

```env
# For real-time influencer discovery via Google Search
SERPER_API_KEY=your_serper_api_key

# For YouTube channel discovery
YOUTUBE_DATA_API_KEY=your_youtube_data_api_key

# For AI-powered message generation (optional - falls back to templates if not set)
NVIDIA_API_KEY=your_nvidia_api_key
```

### Running the Application

```bash
# Development
npm run dev

# Production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage Guide

### Step 1: Discovery

1. Select one or more niches (e.g., Beauty, Fashion, Fitness)
2. Choose platforms (Instagram, YouTube, LinkedIn, etc.)
3. Set target number of influencers (10-50)
4. Click "Run Discovery"

### Step 2: Filtering

1. Adjust follower range (default: 5,000 - 100,000)
2. Set minimum engagement rate
3. Choose geography filter (North/South/East/West/All India)
4. Click "Run Filter"

### Step 3: Enrichment

1. Click "Run Enrich" to add:
   - Contact email (auto-generated if not found)
   - Profile metrics (followers, engagement)
   - Content themes
   - All profile links

### Step 4: Generate Outreach

1. Click "Generate" on any influencer card
2. Select collaboration type
3. Click "Generate Personalized Outreach"
4. Get personalized email (60-90 words) and Instagram DM (15-30 words)
5. Use copy buttons to copy messages

## Project Structure

```
/app
  /api
    /discover/route.ts      - Influencer discovery API
    /enrich/route.ts        - Profile enrichment API
  /page.tsx                 - Main dashboard
  /layout.tsx               - App layout
  /globals.css              - Global styles
/components
  /Header.tsx               - Navigation header
  /Pipeline.tsx             - 4-stage pipeline visualization
  /StageCard.tsx            - Stage card components
  /Filters.tsx              - Filter controls
  /InfluencerCard.tsx       - Influencer display card
  /OutreachModal.tsx        - Outreach generation modal
/lib
  /types.ts                 - TypeScript types & constants
  /api.ts                   - GROQ/NVIDIA API integration
  /mockData.ts              - Demo influencer data
  /services
    /discoveryService.ts    - Serper/YouTube discovery
    /extractionService.ts   - Playwright web scraping
```

## Assignment 4 Submission

This project fulfills all requirements for the Automated Micro-Influencer Outreach System assignment:

- ✅ Influencer Discovery (50 Indian micro-influencers)
- ✅ Filtering/Classification (niche, platform, engagement, geography)
- ✅ Profile Enrichment (email, metrics, content themes, links)
- ✅ Message Personalization (email 60-90 words, DM 15-30 words)
- ✅ API Integration for outreach

## Screenshots

The dashboard features:
- Dark-themed UI with orange/cyan accents
- 4-stage pipeline visualization
- Responsive grid layout for influencer cards
- Interactive modal for outreach generation

## License

MIT
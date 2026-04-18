import { Influencer, Niche, Platform, Geography, NICHE_LABELS, PLATFORM_LABELS } from './types';

const firstNames = [
  'Aria', 'Vivaan', 'Diya', 'Arjun', 'Myra', 'Krishna', 'Saanvi', 'Reyansh',
  'Ananya', 'Aryan', 'Priya', 'Rahul', 'Sneha', 'Vikram', 'Meera', 'Aditya',
  'Riya', 'Sahil', 'Anika', 'Dev', 'Kavya', 'Ishaan', 'Zara', 'Kabir',
  'Neha', 'Raj', 'Tara', 'Armaan', 'Pooja', 'Deepak', 'Fatima', 'Omar',
  'Lakshmi', 'Raj', 'Gauri', 'Nakul', 'Ira', 'Shaurya', 'Avni', 'Yash',
  'Siddhi', 'Manav', 'Riddhi', 'Harsh', 'Ishita', 'Parth', 'Nisha', 'Kunal',
  'Radhika', 'Gaurav', 'Shruti', 'Amit'
];

const lastNames = [
  'Sharma', 'Patel', 'Singh', 'Gupta', 'Kumar', 'Joshi', 'Mehta', 'Shah',
  'Verma', 'Reddy', 'Khanna', 'Malhotra', 'Kapoor', 'Chopra', 'Bhatia', 'Sinha'
];

const contentThemeSets: Record<Niche, string[]> = {
  beauty: ['Skincare Tips', 'Makeup Tutorials', 'Product Reviews', 'Self-Care Routines', 'Anti-Aging', 'Natural Glow'],
  fashion: ['Street Style', 'Designer Wear', 'Budget Fashion', 'Saree Styling', 'Accessories', 'Seasonal Trends'],
  fitness: ['Home Workouts', 'Diet Plans', 'Yoga Flow', 'Strength Training', 'Marathon Prep', 'Mindfulness'],
  finance: ['Budgeting Tips', 'Investment Strategies', 'Tax Savings', 'Stock Market', 'Retirement Planning', 'Side Hustles'],
  crypto: ['Bitcoin Analysis', 'DeFi Projects', 'NFT Collections', 'Trading Signals', 'Web3 Education', 'Altcoin Picks'],
  lifestyle: ['Travel Diaries', 'Food Reviews', 'Home Decor', 'Pet Life', 'Minimalism', 'Productivity Hacks'],
  education: ['Exam Prep', 'Language Learning', 'Skill Development', 'Online Courses', 'Career Guidance', 'Study Tips']
};

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateHandle(firstName: string, lastName: string, platform: Platform): string {
  const prefixes = ['', 'the', 'real', 'iam', 'official'];
  const suffixes = ['', '_official', 'official', 'world', 'life', 'zone'];

  const prefix = randomElement(['', ...prefixes]);
  const suffix = randomElement(['', ...suffixes]);

  if (platform === 'instagram') {
    return `@${prefix ? prefix + '_' : ''}${firstName.toLowerCase()}${suffix}`;
  }
  if (platform === 'youtube') {
    return `${firstName}${lastName}TV`;
  }
  if (platform === 'linkedin') {
    return `${firstName.toLowerCase()}-${lastName.toLowerCase()}`;
  }
  return `${firstName.toLowerCase()}${randomInt(100, 999)}`;
}

function generateEmail(handle: string, name: string): string {
  const cleanHandle = handle.replace('@', '').replace(/[^a-zA-Z0-9]/g, '');
  const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'mail.com'];
  return `${cleanHandle}@${randomElement(domains)}`;
}

function generateBio(niche: Niche): string {
  const bios: Record<Niche, string[]> = {
    beauty: [
      'Your daily dose of skincare secrets ✨ | DM for collabs',
      'Making beauty accessible to everyone 💄 | Brand collaborations',
      'Skincare enthusiast turned content creator | BTS daily',
    ],
    fashion: [
      'Fashion is my language 📸 | Styling tips & lookbooks',
      'From runway to real life | Saree lover | Fashion blogger',
      'Your personal style consultant 👗 | Wardrobe hacks',
    ],
    fitness: [
      'Transforming bodies, changing lives 💪 | Fitness coach',
      'No gym, no problem 🏋️‍♀️ | Home workout specialist',
      'Your fitness journey starts here | PT certified',
    ],
    finance: [
      'Breaking down finance in simple terms 💰 | CA by day',
      'Invest wisely, live richly | SEBI registered',
      'Your money, your future | Financial freedom seeker',
    ],
    crypto: [
      'Web3 enthusiast |Crypto analyst |DCA king',
      'DeFi degens unite | Tokenomics nerd',
      'Bitcoin maximalist 🐂 | Since 2017',
    ],
    lifestyle: [
      'Living my best life ✈️ | Travel & lifestyle creator',
      'Minimalist vibes | Sustainable living advocate',
      'Food | Travel | Life | Creating content daily',
    ],
    education: [
      'Making learning fun 📚 | EdTech enthusiast',
      'Your study partner | Exam tips & tricks',
      'Lifelong learner sharing knowledge | Mentor',
    ],
  };
  return randomElement(bios[niche]);
}

function generateContentThemes(niche: Niche): string[] {
  const themes = contentThemeSets[niche];
  const count = randomInt(2, 4);
  const shuffled = [...themes].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function getFollowerCountForNiche(niche: Niche): number {
  const ranges: Record<Niche, [number, number]> = {
    beauty: [8000, 95000],
    fashion: [12000, 88000],
    fitness: [6000, 100000],
    finance: [5000, 75000],
    crypto: [7000, 90000],
    lifestyle: [10000, 85000],
    education: [5000, 70000],
  };
  return randomInt(...ranges[niche]);
}

function getEngagementRate(followers: number): number {
  const baseRate = Math.max(1, Math.min(8, (100000 / followers) * 0.5 + Math.random() * 3));
  return Math.round(baseRate * 10) / 10;
}

export function generateMockInfluencers(
  niches: Niche[],
  platforms: Platform[],
  count: number
): Influencer[] {
  const influencers: Influencer[] = [];
  const usedHandles = new Set<string>();

  const geogs: Geography[] = ['north', 'south', 'east', 'west'];

  for (let i = 0; i < count; i++) {
    const niche = randomElement(niches);
    const platform = randomElement(platforms);
    const firstName = randomElement(firstNames);
    const lastName = randomElement(lastNames);
    const handle = generateHandle(firstName, lastName, platform);

    if (usedHandles.has(handle)) {
      continue;
    }
    usedHandles.add(handle);

    const followerCount = getFollowerCountForNiche(niche);

    influencers.push({
      id: `inf_${Date.now()}_${i}`,
      name: `${firstName} ${lastName}`,
      handle,
      platform,
      niche,
      followerCount,
      engagementRate: getEngagementRate(followerCount),
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${handle}&backgroundColor=b6e3f4,c0aede,d1d4f9`,
      bio: generateBio(niche),
      geography: randomElement(geogs),
      contentThemes: generateContentThemes(niche),
      brandFitScore: randomInt(65, 98),
    });
  }

  return influencers;
}

export function enrichInfluencer(influencer: Influencer): Influencer {
  const emailHandle = influencer.handle.replace('@', '').replace(/[^a-zA-Z0-9]/g, '.');

  return {
    ...influencer,
    enriched: true,
    email: generateEmail(emailHandle, influencer.name),
    avgLikes: Math.round(influencer.followerCount * (influencer.engagementRate / 100) * 0.7),
    avgComments: Math.round(influencer.followerCount * (influencer.engagementRate / 100) * 0.08),
    profileLinks: {
      instagram: `https://instagram.com/${influencer.handle.replace('@', '')}`,
      youtube: influencer.platform === 'youtube'
        ? `https://youtube.com/@${influencer.handle}`
        : `https://youtube.com/@${influencer.handle.replace('@', '')}`,
      linkedin: influencer.platform === 'linkedin'
        ? `https://linkedin.com/in/${influencer.handle}`
        : undefined,
      website: `https://${influencer.handle.replace('@', '').toLowerCase()}.com`,
    },
  };
}

export function filterInfluencers(
  influencers: Influencer[],
  followerMin: number,
  followerMax: number,
  engagementMin: number,
  geography?: Geography
): Influencer[] {
  return influencers.filter((inf) => {
    const followerMatch = inf.followerCount >= followerMin && inf.followerCount <= followerMax;
    const engagementMatch = inf.engagementRate >= engagementMin;
    const geoMatch = !geography || geography === 'all' || inf.geography === geography;
    return followerMatch && engagementMatch && geoMatch;
  });
}
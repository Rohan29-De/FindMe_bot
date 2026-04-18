import type { Influencer, CollaborationType } from './types';
import { COLLABORATION_LABELS } from './types';

interface OutreachResult {
  email: string;
  dm: string;
}

const COLLABORATION_VALUE_PROPS: Record<CollaborationType, { email: string; dm: string }> = {
  paid_sponsorship: {
    email: 'offering a paid sponsorship opportunity with competitive rates and creative freedom',
    dm: 'paying collaboration opportunity for upcoming campaign',
  },
  affiliate: {
    email: 'proposing an affiliate partnership with attractive commission rates',
    dm: 'exciting affiliate opportunity with great commissions',
  },
  ugc: {
    email: 'interested in commissioning you for authentic UGC content',
    dm: 'would love to hire you for UGC content creation',
  },
  ambassador: {
    email: 'extending an invitation to become a long-term brand ambassador',
    dm: 'inviting you to be a brand ambassador for our campaign',
  },
  barter: {
    email: 'offering a product exchange with potential paid components',
    dm: 'cool product collab - will send you stuff + pay for content',
  },
};

function buildOutreachPrompt(
  influencer: Influencer,
  collaborationType: CollaborationType,
  type: 'email' | 'dm'
): string {
  const valueProp = COLLABORATION_VALUE_PROPS[collaborationType];
  const nicheList = Array.isArray(influencer.niche)
    ? influencer.niche.join(', ')
    : influencer.niche;
  const themeList = influencer.contentThemes?.join(', ') || nicheList;
  const platformName = influencer.platform.charAt(0).toUpperCase() + influencer.platform.slice(1);

  if (type === 'email') {
    return `You are a professional outreach specialist. Write a 60-90 word personalized email collaboration pitch for a micro-influencer.

Influencer Details:
- Name: ${influencer.name}
- Niche: ${nicheList}
- Platform: ${platformName}
- Content themes: ${themeList}
- Follower count: ${formatFollowers(influencer.followerCount)}
- Engagement rate: ${influencer.engagementRate}%

Collaboration Type: ${COLLABORATION_LABELS[collaborationType]}
Value proposition: ${valueProp.email}

Requirements:
1. Reference their specific niche and content style
2. Mention their content themes or recent work
3. Be professional yet warm
4. Include clear call to action
5. Exact word count: 60-90 words
6. Start with personalized greeting using their name
7. Be specific - no generic templates

Write only the email body, no subject line, no signing off with "Best regards" - just the message content in a natural, conversational tone.`;
  } else {
    return `You are a professional outreach specialist. Write a 15-30 word Instagram DM collaboration pitch for a micro-influencer.

Influencer Details:
- Name: ${influencer.name}
- Niche: ${nicheList}
- Content themes: ${themeList}

Collaboration Type: ${COLLABORATION_LABELS[collaborationType]}
Value proposition: ${valueProp.dm}

Requirements:
1. Must be 15-30 words exactly
2. Casual, friendly tone (this is a DM)
3. Reference their content/niche briefly
4. Clear value proposition
5. Direct call to action
6. No emoji, keep it professional but casual
7. Start conversation naturally

Write ONLY the DM message, nothing else.`;
  }
}

function formatFollowers(count: number): string {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
}

export async function generateOutreachWithGROQ(
  influencer: Influencer,
  collaborationType: CollaborationType,
  useGroq: boolean = true
): Promise<OutreachResult> {
  const apiKey = process.env.NVIDIA_API_KEY;

  if (!apiKey) {
    console.warn('NVIDIA API key not found, using fallback template generation');
    return generateFallbackOutreach(influencer, collaborationType);
  }

  try {
    const [emailPrompt, dmPrompt] = [
      buildOutreachPrompt(influencer, collaborationType, 'email'),
      buildOutreachPrompt(influencer, collaborationType, 'dm'),
    ];

    const [emailContent, dmContent] = await Promise.all([
      callNVIDIAAPI(emailPrompt, apiKey),
      callNVIDIAAPI(dmPrompt, apiKey),
    ]);

    return {
      email: emailContent || generateFallbackOutreach(influencer, collaborationType).email,
      dm: dmContent || generateFallbackOutreach(influencer, collaborationType).dm,
    };
  } catch (error) {
    console.error('NVIDIA API error, falling back to template:', error);
    return generateFallbackOutreach(influencer, collaborationType);
  }
}

async function callNVIDIAAPI(prompt: string, apiKey: string): Promise<string> {
  const response = await fetch('https://integrate.api.nvidia.com/v1/chat/llama-3.1-nemotron-70b-instruct', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 200,
    }),
  });

  if (!response.ok) {
    throw new Error(`NVIDIA API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content?.trim() || '';
}

function generateFallbackOutreach(
  influencer: Influencer,
  collaborationType: CollaborationType
): OutreachResult {
  const niche = Array.isArray(influencer.niche) ? influencer.niche[0] : influencer.niche;
  const themes = influencer.contentThemes?.slice(0, 2).join(' and ') || niche;
  const valueProp = COLLABORATION_VALUE_PROPS[collaborationType];

  const email = `Hi ${influencer.name.split(' ')[0]},

I've been following your ${themes} content on ${influencer.platform} and I'm impressed by your authentic voice and engaged community. I'm ${valueProp.email}.

We believe your content style aligns perfectly with our brand values, and we'd love to discuss how we can create something mutually beneficial together.

Would you be open to a quick call to explore this opportunity?

Looking forward to hearing from you!`;

  const dm = `Hey ${influencer.name.split(' ')[0]}! Love your ${themes} content - really connects with your audience. We're ${valueProp.dm} and think you'd be a great fit. Mind if I DM you the details?`;

  return { email, dm };
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}
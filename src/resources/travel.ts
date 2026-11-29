export const pillars = {
  "inside-the-work": { title: "Inside the work", description: "What happens when a travel company tries AI. What worked, what flopped and what changed." },
  "this-weeks-news": { title: "This week’s news", description: "What a new AI announcement means for someone running a travel business or selling a holiday." },
  "how-to": { title: "How to", description: "Practical lessons for travel teams, from choosing a first project to helping colleagues use it." },
} as const;

export type TravelPillar = keyof typeof pillars;

export const channels = {
  linkedIn: "https://linkedin.com/in/jsmithsales",
  tiktok: process.env.TRAVEL_TIKTOK_PROFILE_URL || "",
};

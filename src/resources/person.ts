import type { Person } from "@/types";

export const jobTitle = "Head of AI Enablement";
export const employer = "Travel Counsellors";
export const featuredProjects = ["travelbench", "rehearsal", "miles-away"];
export const projects = { name: "Jez Ships Stuff", url: "https://jezshipsstuff.xyz/" };

export const person: Person = {
  firstName: "Jeremy",
  lastName: "Smith",
  name: `Jeremy Smith`,
  role: `${jobTitle} at ${employer}`,
  avatar: "/images/jeremy-smith-portrait.webp",
  email: "jezalexandersmith@gmail.com",
  location: "Europe/London", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English"], // optional: Leave the array empty if you don't want to display languages
};

import type { Person } from "@/types";

export const person: Person = {
  firstName: "Jeremy",
  lastName: "Smith",
  name: `Jeremy Smith`,
  role: "AI Innovation Partner at Travel Counsellors",
  avatar: "/images/jeremy-smith-portrait.webp",
  email: "jezalexandersmith@gmail.com",
  location: "Europe/London", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English"], // optional: Leave the array empty if you don't want to display languages
};

import Link from "next/link";
import { channels } from "@/resources/travel";
import { person } from "@/resources/person";

export function Footer() {
  return (
    <footer className="broadcast-footer">
      <strong>Jeremy Smith</strong>
      <nav aria-label="Follow and explore">
        <a href={channels.linkedIn}>LinkedIn</a>
        {channels.tiktok && <a href={channels.tiktok}>TikTok</a>}
        <a href="/api/rss">Series RSS</a>
        <Link href="/work">Project archive</Link>
        <Link href="/gallery">Photos</Link>
        <a href={`mailto:${person.email}`}>Contact</a>
      </nav>
      <small>© {new Date().getFullYear()} {person.name}</small>
    </footer>
  );
}

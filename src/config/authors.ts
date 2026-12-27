import type { ImageMetadata } from "astro";
import logo from "@/assets/logo.png";

export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  longBio: string;
  avatar: ImageMetadata;
}

export const authors: Author[] = [
  {
    slug: "editorial",
    name: "Discover Bhubaneswar",
    role: "Editorial team",
    bio: "Stories, people, places and happenings from Bhubaneswar and Odisha.",
    longBio: "Stories, people, places and happenings from Bhubaneswar and Odisha.",
    avatar: logo,
  },
];

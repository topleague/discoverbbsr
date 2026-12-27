export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink extends NavLink {
  /** A file name from `src/icons/bootstrap`, used as `social-<name>`. */
  icon: string;
}

export const siteConfig = {
  name: "Discover Bhubaneswar",
  title: "Discover Bhubaneswar - People, places and stories of the city",
  description:
    "An independent magazine on places, people, and the stories of Bhubaneswar and Odisha.",
  siteUrl: "https://discoverbbsr.com",
  language: "en",
  locale: "en_IN",
  dateLocale: "en-IN",
  socialImage: "/og-image.png",

  /** Used to estimate read time when a post has no `readingTime`. */
  wordsPerMinute: 220,

  email: "hello@discoverbbsr.com",

  /**
   * POST endpoints for the forms. Leave a value empty and that form runs in demo mode:
   * it validates and confirms, but sends nothing.
   */
  forms: {
    newsletter: "",
    contact: "",
  },

  socials: [] satisfies SocialLink[],
};

export const navigation: NavLink[] = [
  { label: "Writing", href: "/blog/" },
  { label: "Sections", href: "/categories/" },
  { label: "Places", href: "/categories/places/" },
  { label: "About", href: "/about/" },
];

export const footerLinks: NavLink[] = [
  { label: "Archive", href: "/blog/" },
  { label: "Tags", href: "/tags/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
  { label: "Sitemap", href: "/sitemap/" },
  { label: "RSS feed", href: "/rss.xml" },
];

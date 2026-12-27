export interface Term {
  slug: string;
  name: string;
}
export interface Category extends Term {
  description: string;
}

/** The first five appear on the homepage and in the footer. */
export const categories: Category[] = [
  { slug: "places", name: "Places", description: "Temples, lakes, markets and corners of the city worth knowing." },
  { slug: "editorials", name: "Editorials", description: "Our take on the issues that shape Bhubaneswar and Odisha." },
  { slug: "guest-articles", name: "Guest Articles", description: "Stories and opinions from readers and friends of the city." },
  { slug: "documentaries", name: "Documentaries", description: "Films and videos about Odisha and its people." },
  { slug: "people", name: "People", description: "The people who give the city its character." },
  { slug: "latest-news", name: "Latest News", description: "Latest News from Discover Bhubaneswar." },
  { slug: "city-info", name: "City Info", description: "City Info from Discover Bhubaneswar." },
  { slug: "photos-and-promotions", name: "Photos and Promotions", description: "Photos and Promotions from Discover Bhubaneswar." },
  { slug: "odisha-featured", name: "Odisha Featured", description: "Odisha Featured from Discover Bhubaneswar." },
  { slug: "food", name: "Food", description: "Food from Discover Bhubaneswar." },
  { slug: "timeline", name: "Timeline", description: "Timeline from Discover Bhubaneswar." },
  { slug: "interviews", name: "Interviews", description: "Interviews from Discover Bhubaneswar." },
];

export const tags: Term[] = [
  { slug: "governance", name: "Governance" },
  { slug: "bhubaneswar", name: "Bhubaneswar" },
  { slug: "tourism", name: "Tourism" },
  { slug: "temples", name: "Temples" },
  { slug: "pics-and-vids", name: "Pics And Vids" },
  { slug: "editors-choice", name: "Editors Choice" },
  { slug: "people-featured", name: "People Featured" },
  { slug: "food-featured", name: "Food Featured" },
  { slug: "culture", name: "Culture" },
  { slug: "editorials", name: "Editorials" },
  { slug: "schools", name: "Schools" },
  { slug: "interviews", name: "Interviews" },
];

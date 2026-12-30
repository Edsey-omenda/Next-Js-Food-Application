import { cooks, threads } from "@/data/community";
import { guides } from "@/data/guides";
import { meals } from "@/data/meals";

export default function sitemap() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const base = host ? `https://${host}` : "http://localhost:3000";
  const paths = [
    "", "/meals", "/guides", "/community", "/community/cooks", "/community/events", "/community/discussions", "/about",
    ...meals.map(({ slug }) => `/meals/${slug}`),
    ...guides.map(({ slug }) => `/guides/${slug}`),
    ...cooks.map(({ slug }) => `/community/cooks/${slug}`),
    ...threads.map(({ slug }) => `/community/discussions/${slug}`),
  ];
  return paths.map((path) => ({ url: `${base}${path}` }));
}

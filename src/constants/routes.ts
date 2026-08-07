export const ROUTES = {
  home: "/",
  services: "/services",
  portfolio: "/portfolio",
  about: "/about",
  blog: "/blog",
  contact: "/contact",
} as const;

export type Routes = typeof ROUTES;

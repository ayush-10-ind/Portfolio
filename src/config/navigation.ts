export interface INavigationItem {
  title: string;
  href: string;
  description?: string;
}

export const navigationConfig = {
  mainNav: [
    { title: "Services", href: "/services" },
    { title: "Portfolio", href: "/portfolio" },
    { title: "About", href: "/about" },
    { title: "Blog", href: "/blog" },
  ] as INavigationItem[],
  footerNav: [
    {
      title: "Solutions",
      items: [
        { title: "Product Engineering", href: "/services#engineering" },
        { title: "AI & Automation", href: "/services#ai" },
        { title: "Enterprise Scaling", href: "/services#enterprise" },
      ],
    },
    {
      title: "Company",
      items: [
        { title: "About Us", href: "/about" },
        { title: "Case Studies", href: "/portfolio" },
        { title: "Blog & Insights", href: "/blog" },
      ],
    },
    {
      title: "Resources",
      items: [
        { title: "Terms of Service", href: "/terms" },
        { title: "Privacy Policy", href: "/privacy" },
      ],
    },
  ],
};

export type NavigationConfig = typeof navigationConfig;

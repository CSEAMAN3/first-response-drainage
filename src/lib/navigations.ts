import { Nav } from "../../types";

export const headerNav: Nav[] = [
  {
    href: "/",
    title: "Home",
  },
  {
    href: "/drainage-services",
    title: "Services",
  },
  {
    href: "/locations",
    title: "Areas We Cover",
  },
  {
    href: "/faq",
    title: "FAQs",
  },
  {
    href: "/blog",
    title: "Blog",
  },
  {
    href: "/contact",
    title: "Contact",
  },
];

interface NavDropdown {
  items: Nav[];
  overviewTitle: string;
}

export const headerDropdowns: Partial<Record<string, NavDropdown>> = {
  "/drainage-services": {
    overviewTitle: "View all services",
    items: [
      {
        href: "/drainage-services/blocked-drains",
        title: "Drain Unblocking",
      },
      {
        href: "/drainage-services/cctv-drainage-surveys",
        title: "CCTV Drain Surveys",
      },
      {
        href: "/drainage-services/high-pressure-water-jetting",
        title: "High-Pressure Jetting",
      },
      {
        href: "/drainage-services/patch-liners-and-no-dig-repairs",
        title: "Drain Repairs",
      },
      {
        href: "/drainage-services/root-intrusion-removal",
        title: "Tree Root Removal",
      },
      {
        href: "/drainage-services/commercial-drainage",
        title: "Commercial Drainage",
      },
      {
        href: "/drainage-services/sonde-and-tracing",
        title: "Drain Tracing & Location",
      },
    ],
  },

  "/locations": {
    overviewTitle: "View all locations",
    items: [
      {
        href: "/locations/norfolk",
        title: "Norfolk",
      },
      {
        href: "/locations/suffolk",
        title: "Suffolk",
      },
      {
        href: "/locations/cambridgeshire",
        title: "Cambridgeshire",
      },
    ],
  },
};

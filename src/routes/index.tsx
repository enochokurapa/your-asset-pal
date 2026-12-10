import * as jsxRuntimeExports from "react/jsx-runtime";
import { publicHead } from "@/lib/public-seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicShell } from "@/components/public-site-shell";
import { HomeHeroCarousel } from "@/components/home-hero-carousel";
import { getPublicStats } from "@/lib/platform-public-stats.functions";
import { HomeLiveStats } from "@/components/home-public-effects";
import { PublicPartners } from "@/components/public-partners";
import {
  Layers,
  CalendarCheck2,
  FileChartColumn,
  ShieldCheck,
  Package,
  MapPinned,
  ClipboardCheck,
  FileSpreadsheet,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Home,
  loader: async () => ({ initialStats: await getPublicStats().catch(() => []) }),
  head: () =>
    publicHead(
      "/",
      "Fixed Asset Management Software | AssetFlow360",
      "AssetFlow360 is fixed asset management software for organisations worldwide. Register, tag, track, inspect, verify and depreciate assets, with location-based reporting and audit-ready records.",
    ),
});

function Home() {
  const { initialStats } = Route.useLoaderData();
  return jsxRuntimeExports.jsx(PublicShell, {
    children: jsxRuntimeExports.jsxs("main", {
      className: "assetflow-homepage",
      children: [
        jsxRuntimeExports.jsx(HomeHeroCarousel, {}),
        jsxRuntimeExports.jsx("section", {
          "aria-label": "Platform statistics",
          className: "af-v4-stats-zone",
          children: jsxRuntimeExports.jsxs("div", {
            className: "af-v4-stats",
            children: [
              jsxRuntimeExports.jsx("h2", {
                className: "af-v4-stats-heading",
                children: "AssetFlow360 in numbers",
              }),
              jsxRuntimeExports.jsx(HomeLiveStats, { initialStats: initialStats }),
            ],
          }),
        }),
        jsxRuntimeExports.jsx("section", {
          className: "af-v4-section af-v4-section-soft af-v5-platform",
          children: jsxRuntimeExports.jsxs("div", {
            className: "af-v4-content",
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "af-v4-center",
                children: [
                  jsxRuntimeExports.jsx("p", {
                    className: "af-v4-section-label",
                    children: "Our platform",
                  }),
                  jsxRuntimeExports.jsx("h2", {
                    children: "A complete fixed asset management solution",
                  }),
                ],
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "af-v4-cards",
                children: [
                  jsxRuntimeExports.jsxs("article", {
                    className: "af-v4-card",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "af-v4-card-icon",
                        children: jsxRuntimeExports.jsx(Layers, { "aria-hidden": true }),
                      }),
                      jsxRuntimeExports.jsx("h3", { children: "Asset Tracking" }),
                      jsxRuntimeExports.jsx("p", {
                        children: "Register and track assets across all locations.",
                      }),
                    ],
                  }),
                  jsxRuntimeExports.jsxs("article", {
                    className: "af-v4-card",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "af-v4-card-icon",
                        children: jsxRuntimeExports.jsx(CalendarCheck2, { "aria-hidden": true }),
                      }),
                      jsxRuntimeExports.jsx("h3", { children: "Maintenance Management" }),
                      jsxRuntimeExports.jsx("p", {
                        children: "Plan, schedule and monitor maintenance.",
                      }),
                    ],
                  }),
                  jsxRuntimeExports.jsxs("article", {
                    className: "af-v4-card",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "af-v4-card-icon",
                        children: jsxRuntimeExports.jsx(FileChartColumn, { "aria-hidden": true }),
                      }),
                      jsxRuntimeExports.jsx("h3", { children: "Depreciation & Accounting" }),
                      jsxRuntimeExports.jsx("p", {
                        children: "Automate depreciation in line with accounting policies.",
                      }),
                    ],
                  }),
                  jsxRuntimeExports.jsxs("article", {
                    className: "af-v4-card",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "af-v4-card-icon",
                        children: jsxRuntimeExports.jsx(ShieldCheck, { "aria-hidden": true }),
                      }),
                      jsxRuntimeExports.jsx("h3", { children: "Compliance & Audit" }),
                      jsxRuntimeExports.jsx("p", {
                        children: "Stay audit-ready with verification trails and asset history.",
                      }),
                    ],
                  }),
                ],
              }),
              jsxRuntimeExports.jsx("div", {
                className: "af-v4-more",
                children: jsxRuntimeExports.jsx(Link, {
                  to: "/features",
                  children: "Explore all features →",
                }),
              }),
            ],
          }),
        }),
        jsxRuntimeExports.jsx("section", {
          className: "af-v4-section ",
          children: jsxRuntimeExports.jsxs("div", {
            className: "af-v4-content",
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "af-v4-center",
                children: [
                  jsxRuntimeExports.jsx("p", {
                    className: "af-v4-section-label",
                    children: "How it works",
                  }),
                  jsxRuntimeExports.jsx("h2", { children: "A simple asset lifecycle." }),
                ],
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "af-v4-cards",
                children: [
                  jsxRuntimeExports.jsxs("article", {
                    className: "af-v4-card",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "af-v4-card-icon",
                        children: jsxRuntimeExports.jsx(Package, {
                          className: "h-5 w-5",
                          "aria-hidden": true,
                        }),
                      }),
                      jsxRuntimeExports.jsx("h3", { children: "01 · Register" }),
                      jsxRuntimeExports.jsx("p", { children: "Build your asset register." }),
                    ],
                  }),
                  jsxRuntimeExports.jsxs("article", {
                    className: "af-v4-card",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "af-v4-card-icon",
                        children: jsxRuntimeExports.jsx(MapPinned, {
                          className: "h-5 w-5",
                          "aria-hidden": true,
                        }),
                      }),
                      jsxRuntimeExports.jsx("h3", { children: "02 · Locate" }),
                      jsxRuntimeExports.jsx("p", { children: "Assign assets to locations." }),
                    ],
                  }),
                  jsxRuntimeExports.jsxs("article", {
                    className: "af-v4-card",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "af-v4-card-icon",
                        children: jsxRuntimeExports.jsx(ClipboardCheck, {
                          className: "h-5 w-5",
                          "aria-hidden": true,
                        }),
                      }),
                      jsxRuntimeExports.jsx("h3", { children: "03 · Verify" }),
                      jsxRuntimeExports.jsx("p", { children: "Record status and checks." }),
                    ],
                  }),
                  jsxRuntimeExports.jsxs("article", {
                    className: "af-v4-card",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "af-v4-card-icon",
                        children: jsxRuntimeExports.jsx(FileSpreadsheet, {
                          className: "h-5 w-5",
                          "aria-hidden": true,
                        }),
                      }),
                      jsxRuntimeExports.jsx("h3", { children: "04 · Report" }),
                      jsxRuntimeExports.jsx("p", { children: "Turn records into decisions." }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
        jsxRuntimeExports.jsx("section", {
          className: "af-v4-section af-v4-section-soft",
          children: jsxRuntimeExports.jsx("div", {
            className: "af-v4-content",
            children: jsxRuntimeExports.jsxs("div", {
              className: "af-v4-split",
              children: [
                jsxRuntimeExports.jsx("img", {
                  src: "/hero/assetflow-auth-team-v1.webp",
                  alt: "Two professionals collaborating on asset records",
                  loading: "lazy",
                  decoding: "async",
                  width: 900,
                  height: 750,
                }),
                jsxRuntimeExports.jsxs("div", {
                  children: [
                    jsxRuntimeExports.jsx("p", {
                      className: "af-v4-section-label",
                      children: "Built for real work",
                    }),
                    jsxRuntimeExports.jsx("h2", { children: "One platform. Every team." }),
                    jsxRuntimeExports.jsx("p", {
                      children: "Connect finance, operations and field teams across your organisation.",
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "af-v4-actions",
                      children: [
                        jsxRuntimeExports.jsx(Link, {
                          to: "/solutions",
                          className: "af-v4-btn af-v4-btn-primary",
                          children: "Explore solutions",
                        }),
                        jsxRuntimeExports.jsx(Link, {
                          to: "/pricing",
                          className: "af-v4-btn af-v4-btn-light",
                          children: "View pricing",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
        jsxRuntimeExports.jsx(PublicPartners, {}),
        jsxRuntimeExports.jsx("section", {
          className: "af-v4-section af-v4-section-dark",
          children: jsxRuntimeExports.jsxs("div", {
            className: "af-v4-cta",
            children: [
              jsxRuntimeExports.jsxs("div", {
                children: [
                  jsxRuntimeExports.jsx("h2", { children: "Make every asset count." }),
                  jsxRuntimeExports.jsx("p", {
                    children: "Start with the right plan for your organisation.",
                  }),
                ],
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "af-v4-actions",
                children: [
                  jsxRuntimeExports.jsx(Link, {
                    to: "/register",
                    className: "af-v4-btn af-v4-btn-primary",
                    children: "Get started",
                  }),
                  jsxRuntimeExports.jsx(Link, {
                    to: "/contact",
                    className: "af-v4-btn af-v4-btn-outline",
                    children: "Book a demo",
                  }),
                ],
              }),
            ],
          }),
        }),
        jsxRuntimeExports.jsx("section", {
          className: "af-v4-section ",
          children: jsxRuntimeExports.jsxs("div", {
            className: "af-v4-content",
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "af-v4-center",
                children: [
                  jsxRuntimeExports.jsx("p", {
                    className: "af-v4-section-label",
                    children: "Resources",
                  }),
                  jsxRuntimeExports.jsx("h2", { children: "Asset management guides" }),
                ],
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "af-v4-guide-links",
                children: [
                  jsxRuntimeExports.jsx("a", {
                    href: "/best-asset-management-software",
                    children: "Choosing asset software",
                  }),
                  jsxRuntimeExports.jsx("a", {
                    href: "/asset-tracking-software",
                    children: "Barcode and QR asset tracking",
                  }),
                  jsxRuntimeExports.jsx("a", {
                    href: "/fixed-asset-register-software",
                    children: "Fixed asset registers",
                  }),
                  jsxRuntimeExports.jsx("a", {
                    href: "/asset-verification-software",
                    children: "Physical verification and audits",
                  }),
                  jsxRuntimeExports.jsx("a", {
                    href: "/fixed-asset-management-africa",
                    children: "Asset management in Africa",
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    }),
  });
}

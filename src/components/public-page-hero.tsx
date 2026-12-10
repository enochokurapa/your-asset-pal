import * as jsxRuntimeExports from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getHeroImage } from "@/lib/platform-hero.functions";
const DEFAULT_HERO = "/hero/assetflow-public-team-20261210.webp";
export function PublicPageHero({ page }: { page: "features" | "solutions" | "pricing" | "about" }) {
  const get = useServerFn(getHeroImage);
  const { data } = useQuery({
    queryKey: ["public-hero-image", page],
    queryFn: () => get({ data: { page } }),
    staleTime: 300000,
    retry: 1,
  });
  const heroImage =
    data?.updatedAt && Date.parse(data.updatedAt) > Date.parse("2026-12-10T13:50:11.442Z") && data.url
      ? data.url
      : DEFAULT_HERO;
  switch (page) {
    case "features":
      return jsxRuntimeExports.jsxs("section", {
        className: "af-v4-hero af-v4-hero-compact",
        children: [
          jsxRuntimeExports.jsx("img", {
            src: heroImage,
            srcSet:
              heroImage === DEFAULT_HERO
                ? "/hero/assetflow-public-team-mobile-20261210.webp 900w, /hero/assetflow-public-team-20261210.webp 1600w"
                : undefined,
            sizes: "(max-width:767px) 100vw, 68vw",
            alt: "",
            loading: "eager",
            fetchPriority: "high",
            decoding: "async",
            width: 1600,
            height: 1060,
            className: "af-v4-hero-photo",
          }),
          jsxRuntimeExports.jsx("div", {
            className: "af-v4-hero-inner",
            children: jsxRuntimeExports.jsxs("div", {
              className: "af-v4-hero-copy",
              children: [
                jsxRuntimeExports.jsx("p", { className: "af-v4-kicker", children: "Platform features" }),
                jsxRuntimeExports.jsxs("h1", {
                  children: [
                    "Everything you need. ",
                    jsxRuntimeExports.jsx("span", { children: "One connected platform." }),
                  ],
                }),
                jsxRuntimeExports.jsx("p", { children: "Track, verify and manage your fixed assets." }),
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
        ],
      });
    case "solutions":
      return jsxRuntimeExports.jsxs("section", {
        className: "af-v4-hero af-v4-hero-compact",
        children: [
          jsxRuntimeExports.jsx("img", {
            src: heroImage,
            srcSet:
              heroImage === DEFAULT_HERO
                ? "/hero/assetflow-public-team-mobile-20261210.webp 900w, /hero/assetflow-public-team-20261210.webp 1600w"
                : undefined,
            sizes: "(max-width:767px) 100vw, 68vw",
            alt: "",
            loading: "eager",
            fetchPriority: "high",
            decoding: "async",
            width: 1600,
            height: 1060,
            className: "af-v4-hero-photo",
          }),
          jsxRuntimeExports.jsx("div", {
            className: "af-v4-hero-inner",
            children: jsxRuntimeExports.jsxs("div", {
              className: "af-v4-hero-copy",
              children: [
                jsxRuntimeExports.jsx("p", { className: "af-v4-kicker", children: "Solutions" }),
                jsxRuntimeExports.jsxs("h1", {
                  children: [
                    "Built for your ",
                    jsxRuntimeExports.jsx("span", { children: "organisation." }),
                  ],
                }),
                jsxRuntimeExports.jsx("p", {
                  children: "Connected asset management for finance, operations and field teams.",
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
        ],
      });
    case "pricing":
      return jsxRuntimeExports.jsxs("section", {
        className: "af-v4-hero af-v4-hero-compact",
        children: [
          jsxRuntimeExports.jsx("img", {
            src: heroImage,
            srcSet:
              heroImage === DEFAULT_HERO
                ? "/hero/assetflow-public-team-mobile-20261210.webp 900w, /hero/assetflow-public-team-20261210.webp 1600w"
                : undefined,
            sizes: "(max-width:767px) 100vw, 68vw",
            alt: "",
            loading: "eager",
            fetchPriority: "high",
            decoding: "async",
            width: 1600,
            height: 1060,
            className: "af-v4-hero-photo",
          }),
          jsxRuntimeExports.jsx("div", {
            className: "af-v4-hero-inner",
            children: jsxRuntimeExports.jsxs("div", {
              className: "af-v4-hero-copy",
              children: [
                jsxRuntimeExports.jsx("p", { className: "af-v4-kicker", children: "Pricing" }),
                jsxRuntimeExports.jsxs("h1", {
                  children: [
                    "Simple, flexible ",
                    jsxRuntimeExports.jsx("span", { children: "asset management." }),
                  ],
                }),
                jsxRuntimeExports.jsx("p", {
                  children: "Choose a plan that grows with your organisation.",
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "af-v4-actions",
                  children: [
                    jsxRuntimeExports.jsx(Link, {
                      to: "/contact",
                      className: "af-v4-btn af-v4-btn-outline",
                      children: "Talk to our team",
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      });
    case "about":
      return jsxRuntimeExports.jsxs("section", {
        className: "af-v4-hero af-v4-hero-compact",
        children: [
          jsxRuntimeExports.jsx("img", {
            src: heroImage,
            srcSet:
              heroImage === DEFAULT_HERO
                ? "/hero/assetflow-public-team-mobile-20261210.webp 900w, /hero/assetflow-public-team-20261210.webp 1600w"
                : undefined,
            sizes: "(max-width:767px) 100vw, 68vw",
            alt: "",
            loading: "eager",
            fetchPriority: "high",
            decoding: "async",
            width: 1600,
            height: 1060,
            className: "af-v4-hero-photo",
          }),
          jsxRuntimeExports.jsx("div", {
            className: "af-v4-hero-inner",
            children: jsxRuntimeExports.jsxs("div", {
              className: "af-v4-hero-copy",
              children: [
                jsxRuntimeExports.jsx("p", { className: "af-v4-kicker", children: "Our platform" }),
                jsxRuntimeExports.jsxs("h1", {
                  children: [
                    "Every asset. ",
                    jsxRuntimeExports.jsx("span", { children: "Accounted for." }),
                  ],
                }),
                jsxRuntimeExports.jsx("p", {
                  children: "Clear records. Better decisions. One connected platform.",
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "af-v4-actions",
                  children: [
                    jsxRuntimeExports.jsx(Link, {
                      to: "/contact",
                      className: "af-v4-btn af-v4-btn-outline",
                      children: "Contact us",
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      });
    default:
      return null;
  }
}

import * as jsxRuntimeExports from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CalendarCheck2 } from "lucide-react";
import { getHeroImage } from "@/lib/platform-hero.functions";

const DEFAULT_HERO = "/hero/assetflow-approved-asset-scene-desktop.webp";
export function HomeHeroCarousel() {
  const get = useServerFn(getHeroImage);
  const { data } = useQuery({
    queryKey: ["public-hero-image", "home"],
    queryFn: () => get({ data: { page: "home" } }),
    staleTime: 300000,
    retry: 1,
  });
  const heroImage =
    data?.updatedAt && Date.parse(data.updatedAt) > Date.parse("2026-12-10T14:22:43.860Z") && data.url
      ? data.url
      : DEFAULT_HERO;
  return jsxRuntimeExports.jsxs("section", {
    className: "af-v4-hero af-v5-home-hero",
    children: [
      jsxRuntimeExports.jsxs("picture", {
        className: "af-v5-picture",
        children: [
          heroImage === DEFAULT_HERO &&
            jsxRuntimeExports.jsx("source", {
              media: "(max-width:1099px)",
              srcSet: "/hero/assetflow-approved-asset-scene-mobile.webp",
            }),
          jsxRuntimeExports.jsx("img", {
            className: "af-v4-hero-photo",
            src: heroImage,
            alt:
              heroImage === DEFAULT_HERO
                ? "Two African asset management professionals working with a laptop, barcode scanner, tagged printer, hard hat and blue asset binders. Asset verification, maintenance, depreciation and compliance."
                : data?.altText || "AssetFlow360 workspace",
            loading: "eager",
            fetchPriority: "high",
            decoding: "async",
            width: 1058,
            height: 546,
          }),
        ],
      }),
      jsxRuntimeExports.jsx("div", {
        className: "af-v4-hero-inner",
        children: jsxRuntimeExports.jsxs("div", {
          className: "af-v4-hero-copy",
          children: [
            jsxRuntimeExports.jsx("p", {
              className: "af-v4-kicker",
              children: "Fixed asset management software",
            }),
            jsxRuntimeExports.jsxs("h1", {
              children: ["Every asset. ", jsxRuntimeExports.jsx("span", { children: "Accounted for." })],
            }),
            jsxRuntimeExports.jsx("p", {
              children:
                "Track, verify, maintain and depreciate your organisation’s fixed assets in one secure workspace.",
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "af-v4-actions",
              children: [
                jsxRuntimeExports.jsxs(Link, {
                  to: "/register",
                  className: "af-v4-btn af-v4-btn-primary",
                  children: ["Get started", jsxRuntimeExports.jsx(ArrowRight, { "aria-hidden": true })],
                }),
                jsxRuntimeExports.jsxs(Link, {
                  to: "/contact",
                  className: "af-v4-btn af-v4-btn-outline",
                  children: [
                    jsxRuntimeExports.jsx(CalendarCheck2, { "aria-hidden": true }),
                    "Book a demo",
                  ],
                }),
              ],
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "af-v4-assurances",
              children: [
                jsxRuntimeExports.jsx("span", { children: "Full asset lifecycle" }),
                jsxRuntimeExports.jsx("span", { children: "Audit & compliance ready" }),
                jsxRuntimeExports.jsx("span", { children: "Secure & scalable" }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}

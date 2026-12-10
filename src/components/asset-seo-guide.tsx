import * as jsxRuntimeExports from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { PublicShell } from "@/components/public-site-shell";
export function AssetSeoGuide({
  guide,
}: {
  guide: {
    heading: string;
    intro: string;
    sections: { title: string; text: string }[];
    questions: { q: string; a: string }[];
  };
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PublicShell, {
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("main", {
      className: "bg-white text-[#17394d]",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", {
          className: "af-v4-guide-hero px-5 py-14 text-white sm:px-8 sm:py-20",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "mx-auto af-content-fluid",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                className: "text-xs font-semibold uppercase tracking-[.18em] text-[#ffb386]",
                children: "AssetFlow360 · Asset management guides",
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", {
                className: "mt-4 max-w-4xl text-3xl font-bold tracking-tight sm:text-5xl",
                children: guide.heading,
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                className: "mt-5 max-w-3xl leading-8 text-[#e0eaf0]",
                children: guide.intro,
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, {
                to: "/features",
                className: "mt-7 inline-flex rounded-lg bg-[#c76b38] px-5 py-3 font-semibold text-white",
                children: "Explore AssetFlow360 features",
              }),
            ],
          }),
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", {
          className: "px-5 py-12 sm:px-8",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "mx-auto af-content-fluid grid gap-6 md:grid-cols-2",
            children: guide.sections.map((s) =>
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "article",
                {
                  className: "rounded-xl border border-[#dee4e7] p-6",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", {
                      className: "text-xl font-bold",
                      children: s.title,
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                      className: "mt-3 leading-7 text-[#506c7d]",
                      children: s.text,
                    }),
                  ],
                },
                s.title,
              ),
            ),
          }),
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", {
          className: "bg-[#f7fafb] px-5 py-12 sm:px-8",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "mx-auto af-content-fluid",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", {
                className: "text-2xl font-bold",
                children: "Frequently asked questions",
              }),
              guide.questions.map((q) =>
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "article",
                  {
                    className: "mt-5 max-w-4xl rounded-xl border bg-white p-5",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
                        className: "font-bold",
                        children: q.q,
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                        className: "mt-2 leading-7 text-[#506c7d]",
                        children: q.a,
                      }),
                    ],
                  },
                  q.q,
                ),
              ),
            ],
          }),
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", {
          className: "px-5 py-12 sm:px-8",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "mx-auto af-content-fluid",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", {
                className: "text-2xl font-bold",
                children: "Explore related guides",
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "mt-4 flex flex-wrap gap-4 text-[#a6572c] font-semibold",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("a", {
                    href: "/best-asset-management-software",
                    children: "Choosing asset software",
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("a", {
                    href: "/asset-tracking-software",
                    children: "Asset tracking",
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("a", {
                    href: "/fixed-asset-register-software",
                    children: "Fixed asset registers",
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("a", {
                    href: "/asset-verification-software",
                    children: "Asset verification",
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, {
                    to: "/fixed-asset-management-africa",
                    children: "Asset management in Africa",
                  }),
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "mt-8 flex flex-wrap gap-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, {
                    to: "/pricing",
                    className: "rounded-lg border border-[#c76b38] px-5 py-3 font-semibold",
                    children: "Compare plans",
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, {
                    to: "/register",
                    className: "rounded-lg bg-[#c76b38] px-5 py-3 font-semibold text-white",
                    children: "Start free trial",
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

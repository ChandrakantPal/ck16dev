import createMDX from "@next/mdx";
import type { NextConfig } from "next";

/*
 * The host is restated from `site.resume` in src/config/site.ts because this
 * file is loaded before the `@/` alias exists. Keep the two in sync.
 */
const RESUME_HOST = "resume.ck16.dev";
const RESUME_PDF_PATH = "/resume.pdf";

const nextConfig: NextConfig = {
  /*
   * resume.ck16.dev is the same deployment as ck16.dev. `beforeFiles` is
   * needed because `/` is a real page: without it the subdomain would render
   * the home page instead of the PDF.
   */
  rewrites: async () => ({
    beforeFiles: [
      {
        source: "/",
        has: [{ type: "host", value: RESUME_HOST }],
        destination: RESUME_PDF_PATH,
      },
    ],
    afterFiles: [],
    fallback: [],
  }),
  redirects: async () => [
    { source: "/resume", destination: RESUME_PDF_PATH, permanent: false },
  ],
};

/*
 * Turbopack resolves these in its own loader, so plugins are named rather than
 * imported. remark-frontmatter only teaches the parser to recognise the `---`
 * block so it stops rendering as a thematic break; gray-matter is what actually
 * reads the values out of it.
 *
 * rehype-pretty-code highlights at build time via Shiki, so no highlighter
 * ships to the browser. keepBackground: false drops Shiki's own background so
 * the `pre` styling in src/mdx-components.tsx keeps the bunker palette.
 */
const withMDX = createMDX({
  options: {
    remarkPlugins: [["remark-frontmatter", "yaml"], ["remark-gfm", {}]],
    rehypePlugins: [
      [
        "rehype-pretty-code",
        { theme: "github-dark-default", keepBackground: false },
      ],
    ],
  },
});

export default withMDX(nextConfig);

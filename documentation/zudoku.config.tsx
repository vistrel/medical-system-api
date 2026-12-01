import type { ZudokuConfig } from "zudoku";

const config: ZudokuConfig = {
  basePath: "/medical-system-api",

  site: {
    title: "Medical System API",
  },

  navigation: [
    {
      type: "category",
      label: "Documentation",
      items: [
        {
          type: "doc",
          file: "installation",
          path: "/",
          label: "Installation",
        },
        "authorization",
        "about",
      ],
    },
    {
      type: "link",
      to: "/api",
      label: "API Reference",
    },
    {
      type: "doc",
      file: "author",
      label: "About",
    },
  ],

  apis: {
    type: "file",
    input: "../openapi.yaml",
    path: "/api",
    options: {
      disablePlayground: true,
      disableSecurity: false,
    },
  },

  docs: {
    files: "/pages/**/*.{md,mdx}",
  },
};

export default config;

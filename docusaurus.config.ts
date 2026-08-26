import { themes as prismThemes } from "prism-react-renderer"
import type { Config } from "@docusaurus/types"
import type * as Preset from "@docusaurus/preset-classic"

const config: Config = {
  title: "Guía del Usuario · Plataforma SaaS",
  tagline: "Manual de uso de Elaine y Gauss",

  url: "https://docs.ilia.maytok.com",
  baseUrl: "/",

  organizationName: "Maytok",
  projectName: "elaine-docs",
  trailingSlash: false,

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",

  i18n: {
    defaultLocale: "es",
    locales: ["es"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          routeBasePath: "/",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      title: "Manual del usuario",
      items: [
        { type: "doc", docId: "intro", label: "Inicio", position: "left" },
        {
          // Reemplaza por la URL pública del backoffice de la organización.
          href: "https://ilia.maytok.com",
          label: "Ingresar",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      copyright: `Manual del usuario · ${new Date().getFullYear()}`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
}

export default config

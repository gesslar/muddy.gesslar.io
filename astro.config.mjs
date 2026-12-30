// @ts-check
import {defineConfig} from "astro/config"
import starlight from "@astrojs/starlight"

// https://astro.build/config
export default defineConfig({
  site: "https://muddy.gesslar.io",
  integrations: [
    starlight({
      title: "muddy",
      description:
        "A Node.js command-line tool that builds Mudlet packages from a muddler-style project, with watch mode, unpacking, version management, and package signing.",
      logo: {
        src: "./src/assets/muddy.svg",
        alt: "muddy",
      },
      favicon: "/favicon.svg",
      customCss: ["./src/styles/custom.css"],
      head: [
        // Fallback favicon for browsers that don't support SVG icons.
        {
          tag: "link",
          attrs: {
            rel: "icon",
            href: "/muddy-256.png",
            sizes: "256x256",
            type: "image/png",
          },
        },
      ],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/gesslar/muddy",
        },
      ],
      lastUpdated: true,
      sidebar: [
        {
          label: "Start Here",
          items: [
            {label: "Introduction", slug: "introduction"},
            {label: "Installation", slug: "start/installation"},
            {label: "Quick Start", slug: "start/quick-start"},
          ],
        },
        {
          label: "Project Format",
          items: [
            {label: "Project Layout", slug: "format/layout"},
            {label: "The mfile", slug: "format/mfile"},
            {label: "Aliases", slug: "format/aliases"},
            {label: "Buttons", slug: "format/buttons"},
            {label: "Keybindings", slug: "format/keys"},
            {label: "Scripts", slug: "format/scripts"},
            {label: "Timers", slug: "format/timers"},
            {label: "Triggers", slug: "format/triggers"},
            {label: "muddy and muddler", slug: "format/muddler"},
          ],
        },
        {
          label: "Guides",
          items: [
            {label: "Add Modules", slug: "guides/add-modules"},
            {label: "Ignore Patterns", slug: "guides/ignore-patterns"},
            {label: "Watch Mode", slug: "guides/watch-mode"},
            {label: "Version Management", slug: "guides/version-management"},
            {label: "Unpack an mpackage", slug: "guides/unpack"},
            {label: "Hot Reload in Mudlet", slug: "guides/hot-reload"},
          ],
        },
        {
          label: "Signing",
          items: [
            {label: "Sign a Package", slug: "signing/sign"},
            {label: "Verify a Package", slug: "signing/verify"},
            {label: "See Who Signed", slug: "signing/signer"},
            {label: "Sign in CI", slug: "signing/ci"},
          ],
        },
        {
          label: "Reference",
          items: [
            {label: "Command Line", slug: "reference/cli"},
          ],
        },
        {
          label: "More",
          items: [
            {label: "Changelog", slug: "changelog"},
            {label: "Credits & License", slug: "credits"},
          ],
        },
      ],
    }),
  ],
})

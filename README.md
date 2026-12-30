# muddy.gesslar.io

Documentation for [`@gesslar/muddy`](https://github.com/gesslar/muddy), a
Node.js command-line tool that builds Mudlet packages from a muddler-style
project.

Built with [Astro](https://astro.build) and
[Starlight](https://starlight.astro.build).

## Development

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:4321
npm run build    # build the static site to ./dist
npm run preview  # preview the production build locally
```

## Structure

```
src/
  content/docs/        Markdown/MDX documentation pages
    index.mdx          Landing page
    introduction.md
    start/             Installation, quick start
    format/            Project layout, the mfile, one page per item type, muddler comparison
    guides/            Add modules, ignore patterns, watch mode, versions, unpack, hot reload
    signing/           Sign, verify, signer, CI
    reference/         Command-line reference
    changelog.md       One entry per muddy release, newest first
    credits.md
  content.config.ts    Starlight content collection config
astro.config.mjs       Site + sidebar configuration
```

To add or reorder pages, edit the `sidebar` array in `astro.config.mjs` and add
the corresponding Markdown file under `src/content/docs/`.

## License

Documentation content follows the same terms as muddy
([0BSD](https://github.com/gesslar/muddy/blob/main/LICENSE.txt)).

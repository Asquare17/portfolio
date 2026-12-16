# portfolio

Personal site for Shola Abdulrasaq. A career told as a game of chess, on a board in Arsenal red.

Astro 7, TypeScript and plain CSS. Static output. No UI framework and no animation library.

## Run it

~~~bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes ./dist
npm run preview  # serves ./dist
~~~

Needs Node 22.12 or newer.

## How to update my content and write a post

### Profile content

Everything on the homepage comes from one file: `src/data/profile.ts`.

- Change a value, save, and the page updates.
- Anything with `show: false` is hidden. Fill it in, then set `show: true`.
- Search the file for `TODO` to find every placeholder.
- To move a skill, cut a player from one line in `xi.lines` and paste it into another.
- To feature a different project, move `featured: true` to it.

### Write a post

1. Copy `src/content/blog/leading-an-18-person-team.mdx` and rename it. The file name becomes the URL: `my-post.mdx` is served at `/blog/my-post/`.
2. Edit the frontmatter: `title`, `description`, `pubDate`, `tags`.
3. Write the post in Markdown below the frontmatter.
4. Set `draft: false` (or delete the line) to publish.

Drafts show while you run `npm run dev`, with a red "Draft" tag. They never reach a production build. With no published posts, the homepage says "First analysis coming soon."

Each post gets reading time, tags, an entry in `/rss.xml` and its own link preview image at `/og/<file-name>.png`.

## TODO list

All of these live in `src/data/profile.ts` unless noted.

- [ ] CV: add `public/cv.pdf`, then set `cv.show` to `true`.
- [ ] Photo: add `public/images/profile.jpg` (square), then set `photo.show` to `true`.
- [ ] FoodCourt app: confirm React Native or Flutter and add it to the stack.
- [ ] FoodCourt app: add the link.
- [ ] Moneey: add the link.
- [ ] Linux DevOps Bootcamp: add the live demo link, if there is one.
- [ ] Chess: add your Lichess or Chess.com username and URL. Rating is optional.
- [ ] X/Twitter: add the URL.
- [ ] After adding a custom domain: set the `SITE_URL` environment variable on your host.

## Deploy

### Vercel

1. Push this repo to GitHub.
2. In Vercel: Add New, Project, then import `portfolio`.
3. Keep the detected settings: framework Astro, build `npm run build`, output `dist`.
4. Deploy.

### Netlify

`netlify.toml` already sets the build command, the publish folder and Node 22.

- New site: Add new site, Import an existing project, pick `portfolio`.
- Existing site (asquare-dev): Site configuration, Build and deploy, Continuous deployment, Manage repository, Link to a different repository, pick `portfolio`.

### Custom domain

1. Add the domain in your host: Vercel under Settings, Domains. Netlify under Domain management.
2. Add the DNS records it shows you at your registrar.
3. Set the environment variable `SITE_URL` to `https://yourdomain.com` and redeploy. It feeds the canonical tags, sitemap, RSS and link previews.

## How it is built

- `src/data/profile.ts`: all profile content, typed.
- `src/content/blog/`: posts.
- `src/components/`: one file per section. Interactive parts are small custom elements: the hero knight, the theme toggle and the pitch.
- `src/styles/global.css`: colours, type, the 8-column board and motion rules.
- Fonts: Instrument Serif, Inter Tight and JetBrains Mono, latin subset, downloaded at build time and served from this site.
- Motion: CSS and IntersectionObserver only. Transform and opacity only. Everything shows its final state under `prefers-reduced-motion`.

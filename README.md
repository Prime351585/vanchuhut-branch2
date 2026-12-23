# Vanchu Hut website

Static Astro site for https://vanchuhut.in. Needs Node 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks, then builds to dist/
```

| To change | Edit |
|---|---|
| Dishes and prices | `src/lib/menu.ts` (menu page, home price board, chat helper and structured data all follow) |
| Phone, hours, address, social links | `src/lib/site.ts` |
| Closed days | `src/lib/time.ts` |
| Dish photos | drop files in `src/assets/generated/`, see `IMAGE-PROMPTS.md` |
| Chat helper answers and meal suggestions | `src/scripts/chat.ts` |
| Colours, type and spacing | `src/styles/global.css` |

**New blog post:** copy any file in `src/content/blog/`. The filename becomes the address
(`my-post.md` is `/blogs/my-post/`). It appears on the blog and home pages by itself.

**Kitchen videos:** the clips on the home page are in `src/assets/clips/`. Raw footage stays in `Assets/`, which git ignores.

## Going live on Cloudflare

Connect the GitHub repository in Cloudflare under Workers & Pages. Build command `npm run build`,
deploy command `npx wrangler deploy`. Settings are in `wrangler.jsonc`, cache rules in `public/_headers`.

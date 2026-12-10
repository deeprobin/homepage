---
name: update-content
description: Update the visible content of the homepage (vita, skills, technologies, company text, social links, page titles and descriptions). Use when asked to add a job, change the vita, add a skill or technology, change a link, or refresh SEO texts.
---

# Update homepage content

## Where content lives

| Content                               | File                                               |
| ------------------------------------- | -------------------------------------------------- |
| Hero text                             | `src/components/Hero/Hero.tsx`                     |
| Company teaser                        | `src/components/CompanyBlock/CompanyBlock.tsx`     |
| Vita teaser                           | `src/components/VitaBlock/VitaBlock.tsx`           |
| Full vita (jobs, education, …)        | `src/pages/vita.astro`                             |
| Skills (hover cards)                  | `src/components/SkillGrid/SkillGrid.tsx`           |
| Technologies                          | `src/components/Technologies/Technologies.tsx`     |
| Header navigation                     | `src/components/Header/Header.tsx`                 |
| Footer, social links, copyright       | `src/components/Footer/Footer.tsx`                 |
| Title, description, keywords, JSON-LD | frontmatter of `src/pages/*.astro` (`MetaBuilder`) |
| Summary for LLMs/AI crawlers          | `public/llms.txt`                                  |
| Privacy policy                        | `src/pages/privacy.astro` (update `LAST_UPDATED`)  |

## Steps

1. Edit the relevant file(s). Copy is English, first person on the vita, short and factual.
2. Vita entries follow the existing pattern: `<h3>Role, Company</h3>`, `<h4>Month YYYY – Month YYYY | Present</h4>`,
   then a `<p>` with the description. Use an en dash (–) for ranges and `&amp;` for `&` in `.astro` files.
3. New technology: pick an icon from `solid-icons/si` (Simple Icons) or `solid-icons/fa`; check the export exists
   in `node_modules/solid-icons/si/index.d.ts` before using it.
4. Keep these in sync with the visible content:
   - `public/llms.txt` (profile section)
   - Person JSON-LD (`sameAs`, `jobTitle`, `worksFor`) in `src/pages/index.astro`
   - Social links in the footer
5. Do not invent facts (dates, employers, certificates). If something is unclear, ask the user.
6. Run `pnpm verify`. For visible changes also use the `verify-site` skill.

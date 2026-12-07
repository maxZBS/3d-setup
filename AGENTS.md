<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may
all differ from your training data. Read the relevant guide in
`node_modules/next/dist/docs/` (resolved from this file's directory; in
monorepos the `next` package may not be visible from the repo root) before
writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at
`node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a
diff only re-creates the uncommitted change; committing it with your work keeps
the tree clean.

<!-- END:nextjs-agent-rules -->

# 3D Setup

Next.js 16 (App Router), React 19 with React Compiler, Tailwind CSS v4, Bun.
Lint and format with Biome.

## Principles

- Keep it simple and readable. No overengineering, no hacks. Fix the root
  cause.
- Never duplicate: look for an existing component, hook, util or constant
  first.
- Make minimal, complete changes. No unrelated refactors.
- Do not invent copy or UI. Reuse the existing wording and design.
- Do not run build, lint, typecheck, or tests after making changes. Do not
  start the dev server. I will check the result in the browser myself. Just
  write the code and briefly say what changed.
- Keep answers short.

## Code

- No comments in code.
- Strict TypeScript. Never `any` or unsafe casts. Type all data explicitly.
- Named exports only. Default exports only for `page.tsx`, `layout.tsx` and
  other Next.js route files.
- One component per file. File name equals component name (PascalCase).
- Hooks: `useName.ts`, one per file, called at the top of the component.
- Other files: kebab-case with a kind suffix (`scene.constant.ts`,
  `camera.util.ts`, `scene.type.ts`).
- Props: local `interface Props`.
- Full words for names. No one-letter variables.
- Every `if` has braces. A standalone arrow function has a braced body and an
  explicit `return`.
- Single quotes, no semicolons, no trailing commas, width 80.
- No magic numbers. Repeated values go into constants.

## Structure

- `src/app` holds only routes. A page renders one component.
- UI components only render. State goes in hooks, pure logic in `utils`.
- Keep a file under about 150 lines. Do not split into tiny files: a helper
  used by one file stays in that file.
- Put code by reach: one file stays in place, one feature goes in its own
  folder, several features go in the shared folder.
- New components go into the matching group folder. Create a new group folder
  when none fits.

## Styling

- Tailwind first. Use tokens from `globals.css`. No hex colors or arbitrary
  values like `w-[13px]`.
- Conditional classes with `cn()`. Never build class names dynamically.
- Desktop-first. Touch targets at least 44px.

## Animation and performance

- Animate only `transform` and `opacity`. No `transition: all`.
- Respect `prefers-reduced-motion`.
- Do not write `useMemo`, `useCallback` or `memo` by hand (React Compiler is
  on).
- Stable `key`s from ids, never the index.
- Lazy-load heavy 3D code with `dynamic()`. Use `next/image` for images.
- Show a skeleton while loading, not a spinner.

## Accessibility

- Semantic HTML, one `h1` per page.
- Keyboard support and visible focus.
- Alt text for meaningful images. Decorative icons get `aria-hidden="true"`.

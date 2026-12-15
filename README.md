# Hossein Sharifinia's website

Personal portfolio built with Next.js (Pages Router), React and TypeScript.

## Getting started

Requires Node.js 20.19 or newer.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command             | Purpose                              |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the development server         |
| `npm run build`     | Create a production build            |
| `npm start`         | Serve the production build           |
| `npm run lint`      | Run ESLint (`lint:fix` to autofix)   |
| `npm run typecheck` | Generate route types and check types |
| `npm run format`    | Format the code with Prettier        |

## Structure

- `pages/` – routes
- `containers/` – page sections
- `components/` – reusable components
- `mock/` – site content (bio, resume, skills, blog posts)
- `assets/styles/` – global styles and Sass utility classes

## Version notes

TypeScript stays on 6.0 and ESLint on 9 until `eslint-config-next` and its
plugins support newer major versions.

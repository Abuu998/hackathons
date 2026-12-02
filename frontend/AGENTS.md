# Frontend Contributor Guide

## Stack

- React 19 and TypeScript, built with Vite+ (`vp`) and the React Compiler.
- TanStack Router for file-based routes, TanStack Query for server state, and
  TanStack React Form for forms.
- Tailwind CSS v4 with shadcn-style components built on Base UI.
- Zod for input validation and Better Auth for email/password authentication.
- Bun 1.4.5 is the configured package manager for this package.

## Project structure

- `src/routes/` contains file-based routes. The generated `src/routeTree.gen.ts`
  is maintained by the TanStack Router plugin; do not edit it manually.
- `src/routes/_auth/` contains pathless auth routes. For example,
  `_auth/signin.tsx` maps to `/signin`, not `/_auth/signin`.
- `src/components/` contains app components; `src/components/ui/` contains
  shared shadcn/Base UI primitives. Reuse these before adding new UI.
- `src/queries/` contains shared TanStack Query options.
- `src/schemas/` contains Zod schemas used to validate form inputs.
- `src/lib/rpc.ts` defines the typed Hono client and the frontend `Hackathon`
  type. Prefer this type over duplicating API response shapes.
- `src/index.css` defines the Tailwind theme tokens, fonts, and `.wrapper`
  utility. Use theme classes such as `bg-background`, `text-muted-foreground`,
  and `border-border` rather than hard-coded colors.

The `@/` alias points to `src/`; `@server/` points to the sibling `server/`
package. Vite proxies `/api` requests to `http://localhost:3000`.

## Routing and data

- Define pages with `createFileRoute` in the matching file under `src/routes/`.
- Router context provides a `QueryClient`. Use shared query options from
  `src/queries/` in loaders and components instead of duplicating fetch logic.
- Use TanStack `Link` for internal navigation.
- Check the server route before assuming an API endpoint exists. The typed Hono
  client in `src/lib/rpc.ts` should remain aligned with the server API.
- Let the Router plugin update `routeTree.gen.ts`; do not hand-edit generated
  route registrations.

## Forms and authentication

- Build forms with `useForm` from `@tanstack/react-form` and validate with the
  corresponding Zod schema in `src/schemas/`.
- Follow the existing forms in `src/components/auth/`: use the shared field
  primitives from `src/components/ui/field.tsx` and `Input`, show schema issues
  with `FieldError`, and surface authentication failures in the form.
- Use the shared Better Auth client from `src/lib/auth-client.ts`. The server
  mounts Better Auth under `/api/auth`; do not create a second auth client or
  call its endpoints with ad hoc `fetch` requests.
- Auth routes are `/signin` and `/signup`; keep their page composition in the
  route files and form behavior in reusable components.

## UI conventions

- Prefer existing components and patterns over new abstractions. Keep changes
  focused and preserve existing behavior unless the task calls for a UX change.
- Use Tailwind utilities and the CSS theme in `src/index.css`; do not add a
  separate styling system for one component.
- Use Lucide icons, already used across the frontend, where an icon improves
  clarity.
- Match the surrounding file’s style. Hand-written app TS/TSX generally uses
  tabs and double-quoted strings; generated and shadcn files may differ.

## Development and validation

From the repository root:

- `bun run dev` starts the Hono server and frontend together.
- `bun run build` builds the server and then the frontend.

From `frontend/`, use the package scripts through Vite+:

- `vp run dev` starts the frontend.
- `vp run build` runs `tsc -b` and the Vite+ production build.
- `vp run lint` runs the configured Oxlint checks.
- `vp run preview` serves the production build locally.

Use Bun to change frontend dependencies so `package.json` and `bun.lock` stay
in sync. Check `package.json` and `vite.config.ts` before choosing commands:
`vp <name>` may invoke a Vite+ built-in command, while `vp run <name>` invokes
a package script.

There is no frontend test script currently defined. If adding tests, first
check the configured Vite+ test workflow and keep tests focused on the changed
behavior.

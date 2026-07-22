# Deploying the Pooja Car AC frontend to Vercel

This is a **frontend-only** static React (CRA + CRACO) landing page. It makes no
live backend calls, so it deploys cleanly to Vercel's Hobby plan.

## One-time Vercel project settings

When importing the GitHub repo into Vercel:

| Setting            | Value            |
| ------------------ | ---------------- |
| **Root Directory** | `frontend`       |
| Framework Preset   | Create React App |
| Build Command      | `yarn build`     |
| Output Directory   | `build`          |
| Install Command    | `yarn install`   |

> Set **Root Directory = `frontend`**. This is the most important setting — it
> tells Vercel to build only the React app using its own `yarn.lock`, which
> avoids the npm peer-dependency error
> (`Cannot find module 'ajv/dist/compile/codegen'`).

`vercel.json` in this folder already configures the build command, output
directory and SPA rewrites, so most of the above is auto-applied.

## Why yarn (not npm)

The committed `yarn.lock` pins a fully-resolved, conflict-free dependency tree
(including `ajv`, `ajv-keywords`, `schema-utils`, `terser-webpack-plugin`).
Vercel detects `yarn.lock` and installs with yarn, reproducing the exact tree
that builds successfully here — no `--legacy-peer-deps` needed.

Do **not** generate a root `package-lock.json`; it triggers the npm ajv
resolution bug and is unnecessary for this deployment.

## Environment variables (optional)

The landing page is fully static and needs no environment variables. If you
later wire up an API, add `REACT_APP_BACKEND_URL` in
Vercel → Project → Settings → Environment Variables.

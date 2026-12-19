# arnav singhal — personal site

React + Vite, with GSAP (ScrollTrigger) for animation, Lenis for smooth scroll,
and WebGL shaders for the animated project visuals.

## Run locally

    npm install
    npm run dev        # http://localhost:5173

## Edit content

Everything (bio, projects, focus areas, conferences, course, links) is in `src/data.ts`.

## Use a real video for a project

Put the file in `public/videos/` and set `video: '/videos/your-file.mp4'` on that
project in `src/data.ts`. It replaces the generated visual everywhere.

## Deploy

Pushing to `main` builds and deploys through `.github/workflows/deploy.yml`
(repo Settings → Pages → Source: **GitHub Actions**).

The address depends on the repo name. A repo named `<username>.github.io` is
served at `https://<username>.github.io/`; any other name is served at
`https://<username>.github.io/<repo-name>/`. The workflow detects this and sets
the base path automatically.

### Stanford copy (web.stanford.edu/~arnavsgl/)

The Stanford copy does not update on its own. After a change, run:

```bash
npm run deploy:stanford
```

It builds the site for `/~arnavsgl/` into `dist-stanford/`, then uploads it to
your AFS `WWW` folder through `rice.stanford.edu`. You'll be asked for your
SUNet password and a Duo approval. The new files go into a temporary folder
first and replace the live site only once the upload has finished. Set
`SUNET=<id>` to upload to a different account.

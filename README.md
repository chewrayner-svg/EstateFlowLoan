# EstateFlow — Pre-launch site

The deployable, self-contained website. Upload the **contents** of this
folder (not the folder itself) to your GitHub repo, connect to Netlify,
and you're live. No build step.

## Structure

```
.
├── index.html              ← entry point (Netlify serves this)
├── netlify.toml            ← already configured
├── colors_and_type.css
├── marketing.css
├── *.jsx                   ← React components (in-browser Babel)
└── assets/                 ← logos
```

## Deploy

1. Push to GitHub.
2. Netlify → Add new site → Import from Git → pick the repo.
3. **Leave build settings empty** (netlify.toml takes care of it).
4. Deploy.

Every `git push` triggers a fresh deploy in ~20 seconds.

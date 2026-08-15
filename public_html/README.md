# Darshan Ingalagi — portfolio

A self-contained, server-rendered portfolio. No build step, no Node.js,
no bundler. Upload `public_html/` to your hosting root and the site is live.

## Stack

- **HTML5 + CSS3 + Vanilla JS** — no React / Vue / Svelte.
- **Three.js** — loaded from CDN; you can also drop a local copy in
  `assets/vendor/` and update the script tag in `index.php`.
- **PHP** — single endpoint at `api/contact.php` for the form. No Composer.
- **Google Fonts** — Cormorant Garamond and EB Garamond, with system
  serif fallbacks if Google Fonts is unreachable.

## Folder layout (deployed as-is)

```
public_html/
├── index.php            # The whole site
├── .htaccess            # Apache config (compression, caching, security)
├── robots.txt
├── sitemap.xml
│
├── api/
│   └── contact.php      # Form endpoint
│
├── config/
│   └── config.php       # Mail + social settings
│
├── assets/              # Reserved for future images / fonts / models
│
├── css/                 # main, animations, responsive
│
├── js/                  # All client-side scripts
│   ├── three-scene.js   # The open-book 3D background
│   ├── cursor.js        # Custom cursor
│   ├── skills.js        # Skills index renderer
│   ├── projects.js      # Selected-work list + modal
│   ├── navigation.js    # Masthead + scroll-driven state
│   ├── animations.js    # Reveal-on-scroll
│   ├── easter.js        # Hidden "notes" terminal
│   └── main.js          # Channel links + contact form
│
└── data/
    ├── skills.js
    └── projects.js
```

## Deploying to Serverbyt

1. Upload the entire `public_html/` directory to your `public_html/`
   (or the document root your host exposes).
2. In the Serverbyt control panel, set the PHP version to **7.4+**
   (8.x recommended).
3. Edit `config/config.php` and set:
   - `mail.to` — the inbox that should receive form messages
   - `mail.from` — a no-reply address on your domain
   - `social.github` — your GitHub username
   - `social.linkedin` — your LinkedIn slug
   - `site.url` — your custom domain
4. If your host requires SMTP, set environment variables
   `CONTACT_MAIL_TO`, `CONTACT_MAIL_FROM`, `SOCIAL_GITHUB`,
   `SOCIAL_LINKEDIN` in the control panel — the config file
   reads from `getenv()` first.
5. Visit your domain. The page loads, the book settles, you can scroll.

## Performance

- One shared Three.js renderer attached to a single fixed canvas.
- The 3D scene pauses on `visibilitychange` to save battery.
- Loose pages around the book drop to ⅓ density on touch devices.
- `prefers-reduced-motion` disables the 3D canvas entirely.
- CSS is split into three files; they are cached aggressively via `.htaccess`.

## Accessibility

- Semantic HTML, ARIA labels on interactive controls.
- `<dialog>` element for the project modal (focus trap built in).
- Skip-link to `#system` for keyboard users.
- All interactive elements reachable via Tab + Enter.
- Custom cursor is disabled on touch devices via `matchMedia`.
- `prefers-reduced-motion` short-circuits heavy animations.

## Updating content

- **Projects** → edit `data/projects.js`.
- **Skills** → edit `data/skills.js`.
- **Channel links** → edit `config/config.php`.
- **Email recipient** → edit `config/config.php`.
- **Hero copy / sections / essay** → edit `index.php`.
- No other code changes are required.

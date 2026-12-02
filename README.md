# s4nch0

Personal blog of **s4nch0** — 17-year-old cybersecurity researcher and 3rd-year college student in Information Security.

- `/` — bio, all blog posts, CTF-Writeups archive link, contacts
- `/blogs` — all blog posts

There are **no category pages**. Every blog card shows its category at the top:
`Others`, `CTF-Writeups`, `Offensive`, `Defensive`.

## Structure

```
index.html          home: bio, all posts, archive, contact
blogs/index.html    all posts
assets/site.css     shared design
assets/site.js      renders the post feed
assets/posts.js     blog content (categories + posts)
```

## Adding a post

1. Create `blogs/<slug>/index.html` with the post content.
2. Add an entry to `assets/posts.js`:

```js
{
  title: 'My new post',
  href: '/blogs/<slug>/',          // local post
  category: 'offensive',           // others | ctf-writeups | offensive | defensive
  date: '2026-05-01',
  summary: 'One line that explains what the post is about.',
  tags: ['web', 'medium'],
  event: 'CTF name',               // optional
  read: '6 min',                   // optional
  points: '100 pts'                // optional
}
```

External posts are supported too — use a full URL in `href`:

```js
href: 'https://zentaiva.github.io/CTF-Writeups/Web-Brick-By-Brick/'
```

The feed is rendered automatically on both `/` and `/blogs`.

# s4nch0

Personal blog of **s4nch0** — 17-year-old cybersecurity researcher and 3rd-year college student in Information Security.

- `/` — bio, all blog posts, CTF-Writeups archive link, contacts
- `/blogs` — all blog posts

There are **no category pages**. Every blog card shows its category at the top:
`Others`, `CTF-Writeups`, `Offensive`, `Defensive`.

## Structure

```
index.html                  home: bio, all posts, archive, contact
blogs/index.html            all posts
blogs/_template/index.html  ready-to-copy post template
blogs/<slug>/index.html     a published post
assets/site.css             shared site design
assets/post.css             single post design
assets/site.js              renders the post feed
assets/posts.js             blog content (categories + posts)
```

## Adding a post

### 1. Create the page

Posts live in **`blogs/<slug>/index.html`**, for example:

```
blogs/my-first-others-post/index.html
```

The easiest way is to copy the template folder:

```bash
cp -r blogs/_template blogs/my-first-others-post
```

Then edit `blogs/my-first-others-post/index.html`:

- `<title>` and `<h1>`
- category badge at the top (`Others`, `CTF-Writeups`, `Offensive`, `Defensive`)
- date, read time and description
- article content

The template already links `/assets/site.css` and `/assets/post.css`, so the design matches the rest of the site.

If you work from the GitHub web UI: create `blogs/my-first-others-post/index.html` and paste the contents of `blogs/_template/index.html`.

### 2. Register it in the feed

Open `assets/posts.js` and add an object to the `posts` array:

```js
{
  title: 'My first Others post',
  href: '/blogs/my-first-others-post/',
  category: 'others',              // others | ctf-writeups | offensive | defensive
  date: '2026-12-02',
  summary: 'One line that explains what the post is about.',
  tags: ['notes'],
  read: '4 min'
}
```

### 3. Publish

Commit and push to `main`. GitHub Pages rebuilds automatically.

The post becomes available at:

```
https://zentaiva.github.io/blogs/my-first-others-post/
```

and appears automatically on both `/` and `/blogs` with the category badge on top.

## Categories

| Category      | Key            | Badge class        |
| ------------- | -------------- | ------------------ |
| Others        | `others`       | `cat-others`       |
| CTF-Writeups  | `ctf-writeups` | `cat-ctf-writeups` |
| Offensive     | `offensive`    | `cat-offensive`    |
| Defensive     | `defensive`    | `cat-defensive`    |

## External posts

The feed also supports posts hosted elsewhere — use a full URL in `href`:

```js
href: 'https://zentaiva.github.io/CTF-Writeups/Web-Brick-By-Brick/'
```

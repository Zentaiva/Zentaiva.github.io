// ─────────────────────────────────────────────────────────────
// Blog content
//
// Add a post by appending an object to `posts`.
// `category` must be one of the keys in `categories`.
// `href` can be a local path ("/blogs/my-post/") or an external URL.
// ─────────────────────────────────────────────────────────────
window.SITE = {
  categories: [
    { key: 'others',      label: 'Others' },
    { key: 'ctf-writeups', label: 'CTF-Writeups' },
    { key: 'offensive',   label: 'Offensive' },
    { key: 'defensive',   label: 'Defensive' }
  ],

  posts: [
    {
      title: 'WorldSkills 2026 Kazakhstan, 3 место по ИБ',
      href: '/blogs/worldskills-2026-kazakhstan/',
      category: 'others',
      date: '2026-12-02',
      summary: '3 место на WorldSkills 2026 Kazakhstan по ИБ. Что из себя представляют модули и стоит ли участвовать.',
      tags: ['worldskills', 'infosec'],
      read: '4 min'
    },
    {
      title: 'BrOWSER BOSS FIGHT',
      href: 'https://zentaiva.github.io/CTF-Writeups/Web-Browser-Boss-Fight/',
      category: 'ctf-writeups',
      date: '2026-04-19',
      summary: 'Client-side JS bypass → password leaked in a Server response header → cookie manipulation (hasAxe=false → true).',
      tags: ['web', 'easy'],
      event: 'UMass CTF 2026',
      read: '5 min',
      points: '100 pts'
    },
    {
      title: 'Brick by Brick',
      href: 'https://zentaiva.github.io/CTF-Writeups/Web-Brick-By-Brick/',
      category: 'ctf-writeups',
      date: '2026-04-19',
      summary: 'robots.txt recon → LFI via an unvalidated ?file= parameter → default credentials on the admin panel.',
      tags: ['web', 'easy'],
      event: 'UMass CTF 2026',
      read: '6 min',
      points: '100 pts'
    }
  ]
};

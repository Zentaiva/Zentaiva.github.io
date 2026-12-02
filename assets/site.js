(function () {
  'use strict';

  const data = window.SITE || { categories: [], posts: [] };
  const categories = data.categories || [];
  const categoryMap = new Map(categories.map((category) => [category.key, category]));
  const posts = [...(data.posts || [])].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

  const formatDate = (iso) => {
    if (!iso) return '';
    const date = new Date(iso + 'T00:00:00');
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getCategory = (key) => categoryMap.get(key) || { key: 'others', label: key };

  const postCard = (post) => {
    const category = getCategory(post.category);
    const external = /^https?:\/\//i.test(post.href || '');
    const linkAttrs = external ? ' target="_blank" rel="noopener"' : '';
    const arrow = external ? '↗' : '→';

    const kickerMeta = [
      `<span class="card-date">${escapeHtml(formatDate(post.date))}</span>`
    ];
    if (post.event) kickerMeta.push(`<span class="card-event">${escapeHtml(post.event)}</span>`);

    const kicker = `
      <span class="card-cat cat-${escapeHtml(category.key)}">${escapeHtml(category.label)}</span>
      <span class="card-kicker-meta">${kickerMeta.join('<span class="card-dot">·</span>')}</span>`;

    const tags = (post.tags || [])
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join('');

    const footerMeta = [post.read ? `${post.read} read` : '', post.points]
      .filter(Boolean)
      .join(' · ');
    const metaHtml = footerMeta ? `<span class="card-pts">${escapeHtml(footerMeta)}</span>` : '';

    return `
      <a class="card post-card" href="${escapeHtml(post.href)}"${linkAttrs}>
        <div class="card-kicker">${kicker}</div>
        <div class="card-top">
          <span class="card-name">${escapeHtml(post.title)}</span>
          <span class="card-arrow" aria-hidden="true">${arrow}</span>
        </div>
        <p class="card-desc">${escapeHtml(post.summary)}</p>
        <div class="card-footer">${tags}${metaHtml}</div>
      </a>`;
  };

  const feed = document.querySelector('[data-feed]');
  if (feed) {
    feed.innerHTML = posts.length
      ? posts.map(postCard).join('')
      : `
        <div class="empty">
          <p class="empty-title">nothing here yet</p>
          <p class="empty-desc">New posts will land here soon.</p>
        </div>`;
  }

  // Stat counters
  document.querySelectorAll('[data-stat="posts"]').forEach((el) => {
    el.textContent = String(posts.length);
  });
  document.querySelectorAll('[data-stat="categories"]').forEach((el) => {
    el.textContent = String(categories.length);
  });
  document.querySelectorAll('[data-stat="ctfs"]').forEach((el) => {
    el.textContent = String(new Set(posts.map((post) => post.event).filter(Boolean)).size);
  });

  // Page post count
  document.querySelectorAll('[data-post-count]').forEach((el) => {
    el.textContent = String(posts.length);
  });
})();

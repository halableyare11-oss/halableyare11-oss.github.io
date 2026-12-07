(async function () {
  const list = document.getElementById('article-list');
  if (!list) return;

  try {
    const response = await fetch('data/articles.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Could not load articles');

    const data = await response.json();
    const articles = Array.isArray(data.articles) ? data.articles : [];

    if (articles.length === 0) {
      list.innerHTML = '<p class="article-empty">New articles will appear here soon.</p>';
      return;
    }

    articles.sort((a, b) => (Date.parse(b.date || '') || 0) - (Date.parse(a.date || '') || 0));
    list.replaceChildren();

    articles.forEach((article) => {
      const card = document.createElement('article');
      card.className = 'article-card';

      const type = document.createElement('span');
      type.className = `article-type ${article.category === 'research' ? 'research' : 'free'}`;
      type.textContent = article.category === 'research' ? 'RESEARCH' : 'FREE ARTICLE';
      card.appendChild(type);

      if (article.cover) {
        const image = document.createElement('img');
        image.className = 'article-cover';
        image.src = article.cover;
        image.alt = article.title || 'Article cover';
        image.loading = 'lazy';
        card.appendChild(image);
      }

      const heading = document.createElement('h3');
      heading.textContent = article.title || 'Untitled article';
      card.appendChild(heading);

      const summary = document.createElement('p');
      summary.className = 'article-summary';
      summary.textContent = article.summary || '';
      card.appendChild(summary);

      const link = document.createElement('a');
      link.className = 'text-link';
      link.href = `article.html?slug=${encodeURIComponent(article.slug || '')}`;
      link.textContent = 'Read article';
      card.appendChild(link);

      list.appendChild(card);
    });
  } catch (error) {
    list.innerHTML = '<p class="article-empty">Articles cannot be displayed right now. Please try again.</p>';
  }
})();

(async function () {
  const list = document.getElementById('article-list');
  if (!list) return;

  try {
    const response = await fetch('data/articles.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Could not load articles');
    const articles = await response.json();

    if (!Array.isArray(articles) || articles.length === 0) {
      list.innerHTML = '<p class="article-empty">Maqaallo cusub dhawaan ayay soo bixi doonaan.</p>';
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
      link.textContent = article.category === 'research' ? 'Read research' : 'Read article';
      card.appendChild(link);
      list.appendChild(card);
    });
  } catch (error) {
    list.innerHTML = '<p class="article-empty">Maqaalada hadda lama soo bandhigi karo. Fadlan mar kale isku day.</p>';
  }
})();

(async function () {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');

  const title = document.getElementById('article-title');
  const body = document.getElementById('article-body');
  const category = document.getElementById('article-category');
  const date = document.getElementById('article-date');

  try {
    const response = await fetch('data/articles.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Could not load articles');

    const data = await response.json();
    const articles = Array.isArray(data.articles) ? data.articles : [];

    const article = articles.find((item) => item.slug === slug);
    if (!article) throw new Error('Article not found');

    document.title = `${article.title} | Mohamed Osman Halable`;
    title.textContent = article.title || 'Untitled article';
    category.textContent = article.category || 'ARTICLE';

    if (article.date) date.textContent = ` · ${article.date}`;

    const rendered = window.marked
      ? window.marked.parse(article.body || '')
      : (article.body || '');

    body.innerHTML = window.DOMPurify
      ? window.DOMPurify.sanitize(rendered)
      : rendered;

  } catch (error) {
    title.textContent = 'Article not found';
    body.textContent = 'This article could not be found. Please return to the articles page.';
  }
})();

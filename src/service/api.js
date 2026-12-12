import { INITIAL_CATALOG } from '../data/Catalog';

const simulateNetwork = (ms = 250) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchProducts(catalogSource = INITIAL_CATALOG) {
  await simulateNetwork(250);
  return catalogSource;
}

export async function fetchProductDetail(variantId, catalogSource = INITIAL_CATALOG) {
  await simulateNetwork(200);
  const product = catalogSource.find((item) => item.id === variantId) || null;

  if (!product) {
    return { product: null, related: [] };
  }

  const related = catalogSource
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  return { product, related };
}

const BATIK_REFERENCE_API =
  'https://id.wikipedia.org/w/api.php?action=query&list=search&srsearch=motif%20batik&format=json&origin=*&srlimit=5';

export async function fetchBatikReferences(signal) {
  const response = await fetch(BATIK_REFERENCE_API, {
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Layanan referensi membalas dengan status ${response.status}.`);
  }

  const payload = await response.json();
  const articles = payload?.query?.search;

  if (!Array.isArray(articles)) {
    throw new Error('Format data referensi batik tidak sesuai.');
  }

  if (
    articles.some(
      (article) =>
        !article ||
        !Number.isInteger(article.pageid) ||
        typeof article.title !== 'string' ||
        !article.title.trim()
    )
  ) {
    throw new Error('Data artikel referensi batik tidak lengkap.');
  }

  return articles.map((article) => ({
    id: article.pageid,
    title: article.title,
    excerpt:
      new DOMParser()
        .parseFromString(article.snippet || '', 'text/html')
        .body.textContent?.trim() || '',
    wordCount: Number.isFinite(article.wordcount) ? article.wordcount : null,
    url: `https://id.wikipedia.org/?curid=${article.pageid}`,
  }));
}
export default function sitemap() {
  const base = 'https://www.thelendinghandinitiative.org';
  const now = new Date().toISOString();
  return [
    { url: base,                                      lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${base}/about`,                           lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/services`,                        lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/speaking`,                        lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/media`,                           lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/resources`,                       lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/kidney-walk`,                     lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/research/podomount-pfsgs`,        lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/contact`,                         lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ];
}

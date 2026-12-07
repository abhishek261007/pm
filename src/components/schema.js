import { SITE_NAME, SITE_URL } from './seoConstants.js';
import { imageUrl } from '../utils/imageUrl.js';

export function createCatalogSchema(catalog, designs = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${catalog.name} — ${SITE_NAME}`,
    description: `Browse ${designs.length} designs in the ${catalog.name} collection from ${SITE_NAME}, Ahmedabad.`,
    numberOfItems: designs.length,
    itemListElement: designs.slice(0, 50).map((design, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE_URL}/design/${design._id}`,
      name: design.sku || `Design ${index + 1}`,
      image: imageUrl(design.thumbnailUrl || design.imageUrl) || undefined,
    })),
  };
}

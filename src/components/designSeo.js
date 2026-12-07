import { SITE_NAME, SITE_URL } from './seoConstants.js';
import { designImageUrls } from '../utils/imageUrl.js';

export function designCatalogId(design) {
  const { catalogId, catalog } = design || {};
  return (typeof catalogId === 'string' ? catalogId : catalogId?._id) ||
    (typeof catalog === 'string' ? catalog : catalog?._id);
}

export function designCatalogName(design) {
  return design?.catalog?.name?.trim() || design?.catalogId?.name?.trim() || design?.catalogName?.trim();
}

export function designSeo(design, catalog) {
  const collection = catalog?.name?.trim() || designCatalogName(design);
  const label = collection && collection === collection.toUpperCase()
    ? collection.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
    : collection;
  const category = label ? (/^silver\b/i.test(label) ? label : `Silver ${label}`) : 'Silver Jewellery';
  const productLabel = label ? category : `${category} Design`;
  const sku = design.sku?.trim();
  const heading = [productLabel, sku].filter(Boolean).join(' ');
  const path = `/design/${design._id}`;
  const url = `${SITE_URL}${path}`;
  const catalogId = catalog?._id || designCatalogId(design);
  const collectionPath = catalogId ? `/catalog/${catalogId}` : '/listing';
  const weight = Number(design.weight);
  const hasWeight = Number.isFinite(weight) && weight > 0;
  const images = designImageUrls(design);
  const shortName = [productLabel.toLowerCase(), sku].filter(Boolean).join(' ');
  const description = `Handcrafted ${shortName}${hasWeight ? ` weighing ${weight} grams` : ''} from ${SITE_NAME}, Ahmedabad. Contact us for availability and wholesale pricing.`;
  const imageAlt = `Handcrafted ${shortName}${hasWeight ? `, ${weight}g` : ''}, by ${SITE_NAME} Ahmedabad`;

  return {
    heading,
    collectionPath,
    seo: {
      fullTitle: `${heading} | ${SITE_NAME} Ahmedabad`,
      description,
      keywords: null,
      url: path,
      type: 'product',
      image: images[0],
      imageAlt,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Catalogues', url: '/listing' },
        ...(catalogId && collection ? [{ name: label, url: collectionPath }] : []),
        { name: sku || heading, url: path },
      ],
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `${url}#product`,
        name: sku ? `${productLabel} - ${sku}` : productLabel,
        description,
        sku,
        url,
        brand: { '@type': 'Brand', name: SITE_NAME },
        category,
        material: 'Silver',
        itemCondition: 'https://schema.org/NewCondition',
        ...(images.length && { image: images }),
        ...(hasWeight && {
          weight: { '@type': 'QuantitativeValue', value: weight, unitCode: 'GRM', unitText: 'grams' },
        }),
      },
    },
  };
}

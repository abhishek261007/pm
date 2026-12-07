const IMAGE_HOST = 'https://images.pmjewellers.com';

export function imageUrl(url) {
  const value = typeof url === 'string' ? url.trim() : '';
  if (!value) return '';
  if (/^(?:https?:)?\/\//i.test(value)) {
    return value
      .replace(/^(?:https?:)?\/\/(?:(?:images|apis)\.27012610\.xyz|images\.pmjewellers\.com)(?=\/)/i, IMAGE_HOST)
      .replace(/^\/\//, 'https://');
  }
  return `${IMAGE_HOST}/${value.replace(/^\//, '')}`;
}

export function designImageUrls(design) {
  const gallery = Array.isArray(design.images) ? design.images.map((image) => {
    if (typeof image === 'string') {
      return image && !image.includes('/') ? `/uploads/${image}` : image;
    }
    return image?.url || image?.src;
  }) : [];
  const urls = [design.imageUrl, ...gallery].map(imageUrl).filter(Boolean);
  return urls.length ? [...new Set(urls)] : [imageUrl(design.thumbnailUrl)].filter(Boolean);
}

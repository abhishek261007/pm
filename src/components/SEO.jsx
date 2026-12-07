import { useEffect } from 'react';
import { seoHead } from './seoHead';

export default function SEO(props) {
  useEffect(() => {
    const head = document.head;
    const staleSchemas = new Set(head.querySelectorAll('script[data-page-schema]'));

    for (const [tag, key, attributes, text] of seoHead(props)) {
      const selector = tag + Object.entries(key).map(([name, value]) => `[${name}="${value}"]`).join('');
      const [existing, ...duplicates] = head.querySelectorAll(selector);
      duplicates.forEach((node) => node.remove());
      if (!attributes) {
        existing?.remove();
        continue;
      }

      const element = existing || document.createElement(tag);
      for (const [name, value] of Object.entries({ ...key, ...attributes })) {
        if (element.getAttribute(name) !== value) element.setAttribute(name, value);
      }
      if (text != null && element.textContent !== text) element.textContent = text;
      if (!existing) head.append(element);
      staleSchemas.delete(element);
    }
    staleSchemas.forEach((node) => node.remove());
  }, [props]);

  return null;
}

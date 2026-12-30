export const personRef = { '@id': 'https://eminwux.com/#person' };
export const websiteRef = { '@id': 'https://eminwux.com/#website' };

export function breadcrumbJsonLd(items, site) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ title, href }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: title,
      item: new URL(href, site).href,
    })),
  };
}

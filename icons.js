// The order the categories appear in on the site. A new category goes here first.
const iconCategories = ['Navigation', 'Actions', 'Files', 'People', 'Status', 'Media', 'Commerce', 'Studio', 'Objects', 'Nature'];
const iconFamily = drawings.map(([name, category, path, keywords]) => ({
  name, category, path, keywords, id: name.toLowerCase().replaceAll(' ', '-')
}));

function iconSVG(icon, weight = 1.15, size = 16) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"><title>${icon.name}</title><path d="${icon.path}"/></svg>`;
}

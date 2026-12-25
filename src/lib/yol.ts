export function yol(parca = ''): string {
  const temel = import.meta.env.BASE_URL || '/';
  const temizTemel = temel.endsWith('/') ? temel : `${temel}/`;
  const temizParca = parca.replace(/^\/+/, '');
  return `${temel === '/' ? '/' : temizTemel}${temizParca}`;
}

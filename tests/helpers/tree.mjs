/** Walk the plain element objects produced by the React stub. */

export function childrenOf(node) {
  if (node === null || typeof node !== 'object') return [];
  return Array.isArray(node.children) ? node.children : [];
}

export function walk(node, visit) {
  if (node === null || typeof node !== 'object' || Array.isArray(node)) return;
  visit(node);
  for (const child of childrenOf(node)) walk(child, visit);
}

export function findAll(root, predicate) {
  const found = [];
  walk(root, (node) => {
    if (predicate(node)) found.push(node);
  });
  return found;
}

export function textContent(node) {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (node === null || typeof node !== 'object') return '';
  return childrenOf(node).map(textContent).join('');
}

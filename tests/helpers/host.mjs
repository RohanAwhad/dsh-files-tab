/**
 * Copy values produced inside the `vm` sandbox into host-realm plain objects
 * and arrays, so strict deep comparison is not affected by cross-realm
 * prototypes. Own keys with `undefined` values are preserved.
 */
export function toHost(value) {
  if (Array.isArray(value)) return Array.from(value, toHost);
  if (value !== null && typeof value === 'object') {
    const copy = {};
    for (const key of Object.keys(value)) copy[key] = toHost(value[key]);
    return copy;
  }
  return value;
}

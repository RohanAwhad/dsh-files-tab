/**
 * Minimal React stub for the DOM-free component tests (spec §10.1): hooks are
 * simple stand-ins and `createElement` returns a plain walkable element object.
 */
export function createReactStub() {
  return {
    createElement(type, props, ...children) {
      return { type, props: props ?? {}, children: children.flat() };
    },
    Fragment: Symbol.for('react.fragment'),
    useState(initial) {
      return [typeof initial === 'function' ? initial() : initial, () => {}];
    },
    useMemo(factory) {
      return factory();
    },
    useEffect() {},
    useRef(initial) {
      return { current: initial };
    },
  };
}

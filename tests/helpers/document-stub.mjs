/** A minimal `document` stub so `apply` can install and remove the scoped style tag. */
export function createDocumentStub({ baseURI = 'http://127.0.0.1:9/' } = {}) {
  const head = {
    children: [],
    appendChild(node) {
      head.children.push(node);
    },
  };
  return {
    baseURI,
    head,
    createElement(tag) {
      return {
        tag,
        dataset: {},
        textContent: '',
        remove() {
          const at = head.children.indexOf(this);
          if (at !== -1) head.children.splice(at, 1);
        },
      };
    },
  };
}

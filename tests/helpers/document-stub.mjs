/** A minimal `document` stub so `apply` can install and remove the scoped style tag. */
export function createDocumentStub() {
  const head = {
    children: [],
    appendChild(node) {
      head.children.push(node);
    },
  };
  return {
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

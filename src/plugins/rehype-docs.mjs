// Build-time polish for docs content:
// - labels each table cell with its column header (used to stack tables on narrow screens);
// - marks short inline code so a chip never splits across lines.
const text = (n) => (n.type === 'text' ? n.value : (n.children || []).map(text).join(''));
const kids = (n, tag) => (n.children || []).filter((c) => c.type === 'element' && c.tagName === tag);

function walk(node, parent, fn) {
  fn(node, parent);
  for (const c of node.children || []) walk(c, node, fn);
}

export default function rehypeDocs() {
  return (tree) => {
    walk(tree, null, (node, parent) => {
      if (node.type !== 'element') return;
      if (node.tagName === 'table') {
        const head = kids(node, 'thead')[0];
        const headRow = head && kids(head, 'tr')[0];
        if (!headRow) return;
        const labels = kids(headRow, 'th').map((th) => text(th).trim());
        node.properties = { ...node.properties, className: [...(node.properties?.className || []), 'bl-table'] };
        for (const body of kids(node, 'tbody'))
          for (const tr of kids(body, 'tr'))
            kids(tr, 'td').forEach((td, i) => { td.properties = { ...td.properties, dataLabel: labels[i] || '' }; });
      }
      if (node.tagName === 'code' && parent && parent.tagName !== 'pre' && text(node).length <= 34) {
        node.properties = { ...node.properties, className: [...(node.properties?.className || []), 'nw'] };
      }
    });
  };
}

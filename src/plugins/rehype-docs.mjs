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
        const rows = kids(node, 'tbody').flatMap((body) => kids(body, 'tr')).map((tr) => kids(tr, 'td'));
        // Columns whose values are all short (and not the last column) never wrap on wide screens.
        const short = labels.map((_, i) => i < labels.length - 1 && rows.every((cells) => !cells[i] || text(cells[i]).trim().length <= 14));
        for (const cells of rows)
          cells.forEach((td, i) => {
            const cls = short[i] ? [...(td.properties?.className || []), 'nw-col'] : td.properties?.className;
            td.properties = { ...td.properties, dataLabel: labels[i] || '', ...(cls ? { className: cls } : {}) };
          });
      }
      if (node.tagName === 'td') {
        // Allow long identifiers in table code to break after "_" and "." instead of overflowing.
        walk(node, null, (n) => {
          if (n.type !== 'element' || n.tagName !== 'code') return;
          n.children = (n.children || []).flatMap((c) => {
            if (c.type !== 'text' || c.value.length <= 22) return [c];
            return c.value.split(/(?<=[_.])/).flatMap((part, i) => (i ? [{ type: 'element', tagName: 'wbr', properties: {}, children: [] }, { type: 'text', value: part }] : [{ type: 'text', value: part }]));
          });
        });
      }
      if (node.tagName === 'code' && parent && parent.tagName !== 'pre' && text(node).length <= 34) {
        node.properties = { ...node.properties, className: [...(node.properties?.className || []), 'nw'] };
      }
    });
  };
}

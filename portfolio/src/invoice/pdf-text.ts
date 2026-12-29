import type { PDFDocumentProxy } from 'pdfjs-dist';
import type { Item } from './engine.ts';
export async function readItems(doc: PDFDocumentProxy, maxPages = 5): Promise<Item[]> {
  const items: Item[] = [];
  for (let n = 1; n <= Math.min(doc.numPages, maxPages); n++) {
    const page = await doc.getPage(n), view = page.getViewport({ scale: 1 });
    for (const item of (await page.getTextContent()).items) {
      if (!('str' in item)) continue;
      const [x, y] = view.convertToViewportPoint(item.transform[4], item.transform[5]), h = Math.hypot(item.transform[2], item.transform[3]);
      items.push({ text: item.str, x, y: y - h * .8, w: item.width, h, page: n });
    }
  }
  return items;
}

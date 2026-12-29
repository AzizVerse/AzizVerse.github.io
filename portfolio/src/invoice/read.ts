import type { Item } from './engine.ts';
import { readItems } from './pdf-text.ts';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
export type Failure = 'type' | 'size' | 'locked' | 'scan' | 'broken';
export type Read = { items: Item[]; image: string; width: number; height: number };
export async function readPdf(data: Uint8Array): Promise<Read | Failure> {
  if (!new TextDecoder('latin1').decode(data.subarray(0, 1024)).includes('%PDF-')) return 'type';
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  const task = pdfjs.getDocument({ data });
  try {
    const doc = await task.promise, items = await readItems(doc);
    if (items.reduce((n, i) => n + i.text.trim().length, 0) < 20) return 'scan';
    const page = await doc.getPage(1), size = page.getViewport({ scale: 1 }), canvas = document.createElement('canvas');
    const viewport = page.getViewport({ scale: Math.min(1240 / size.width, 2000 / size.height) });
    canvas.width = viewport.width; canvas.height = viewport.height;
    await page.render({ canvas, viewport }).promise;
    return { items, image: canvas.toDataURL('image/png'), width: size.width, height: size.height };
  } catch (error) {
    return error instanceof Error && error.name === 'PasswordException' ? 'locked' : 'broken';
  } finally { void task.destroy(); }
}

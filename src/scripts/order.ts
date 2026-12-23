import { dishById } from '../lib/menu';
/** The basket: { "26-f": 2 } means two full plates of dish 26. Shared by the menu and the chat helper. */
export type Size = 'h' | 'f';
type Basket = Record<string, number>;
const KEY = 'vh-order';
let mem: Basket = {};
export const read = (): Basket => {
  try { mem = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { /* private mode: keep it in memory */ }
  return mem;
};
const write = (b: Basket) => {
  mem = b;
  try { localStorage.setItem(KEY, JSON.stringify(b)); } catch { /* ignore */ }
  dispatchEvent(new CustomEvent('order'));
};
export const add = (id: number, size: Size, n = 1) => {
  const b = read(), k = `${id}-${size}`;
  b[k] = Math.min(30, (b[k] || 0) + n);
  if (b[k] <= 0) delete b[k];
  write(b);
};
export const clear = () => write({});
export const lines = () =>
  Object.entries(read()).flatMap(([key, qty]) => {
    const [id, size] = key.split('-') as [string, Size];
    const dish = dishById(Number(id));
    const each = dish && (size === 'h' ? dish.half : dish.full);
    return each ? [{ key, id: dish.id, size, qty, name: dish.name + (dish.half ? (size === 'h' ? ', half' : ', full') : ''), sum: each * qty }] : [];
  });
export const total = () => lines().reduce((n, l) => n + l.sum, 0);
export const count = () => lines().reduce((n, l) => n + l.qty, 0);

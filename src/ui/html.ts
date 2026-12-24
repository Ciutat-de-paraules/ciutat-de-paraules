/* Converteix la sortida del motor en HTML. Funció pura (sense DOM): també la fan servir les proves.
   Els enllaços i les paraules són <span role="button"> i no <button>, perquè un botó no es parteix entre dues línies. */
import type { Node } from '../motor/sortida.ts';

export function escapa(s: string): string {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export function html(f: Node[]): string {
  let r = '';
  for (const n of f) {
    if (typeof n === 'string') { r += escapa(n); continue; }
    const fills = html(n.f ?? []);
    switch (n.k) {
      case 'br': r += '<br>'; break;
      case 'enllac': r += `<span class="cm" role="button" tabindex="0" data-c="${escapa(n.ordre ?? '')}">${fills}</span>`; break;
      case 'paraula': r += `<span class="wd" role="button" tabindex="0" data-def title="${escapa(n.titol ?? '')}">${fills}</span>`; break;
      default: r += n.c ? `<${n.k} class="${escapa(n.c)}">${fills}</${n.k}>` : `<${n.k}>${fills}</${n.k}>`;
    }
  }
  return r;
}

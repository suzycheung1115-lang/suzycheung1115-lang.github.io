'use client';

import { useEffect } from 'react';

/** On wide screens every board is one size (landscape letter, set in
 *  Board.module.css). A board whose content is taller than its page is
 *  scaled down as a whole, so photos keep their proportions and nothing is
 *  cut off; shorter content sits centred. Phones scroll as before. */
export default function BoardFit() {
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 861px)');
    const fits = () => Array.from(document.querySelectorAll<HTMLElement>('[data-fit]'));

    const fit = (el: HTMLElement) => {
      const board = el.parentElement;
      if (!board) return;
      if (!wide.matches) {
        el.style.transform = '';
        return;
      }
      const cs = getComputedStyle(board);
      const room = board.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const need = el.offsetHeight; // layout height, unaffected by the transform
      const scale = need > room && need > 0 ? room / need : 1;
      el.style.transform = scale < 1 ? `scale(${scale.toFixed(4)})` : '';
    };

    const all = () => fits().forEach(fit);
    const ro = new ResizeObserver((entries) => entries.forEach((e) => fit(e.target as HTMLElement)));
    fits().forEach((el) => ro.observe(el));
    wide.addEventListener('change', all);
    window.addEventListener('resize', all);
    document.fonts?.ready.then(all);
    all();
    return () => {
      ro.disconnect();
      wide.removeEventListener('change', all);
      window.removeEventListener('resize', all);
    };
  }, []);
  return null;
}

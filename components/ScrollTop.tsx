'use client';

import { useLayoutEffect } from 'react';

/** A project page opens at its top. Coming from far down the home page,
 *  the router otherwise kept the old scroll position, landing visitors near
 *  the end of the project. A link to a #section still goes there. */
export default function ScrollTop() {
  useLayoutEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);
  return null;
}

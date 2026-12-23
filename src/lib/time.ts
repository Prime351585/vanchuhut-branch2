import { site } from './site';
/** 2nd and 4th Tuesdays are days off. */
export const isDayOff = (d: Date) => d.getUTCDay() === 2 && [2, 4].includes(Math.ceil(d.getUTCDate() / 7));
/** A Date whose UTC fields read as the wall clock in India, wherever the visitor is. */
export const indiaNow = () => new Date(Date.now() + 5.5 * 3600e3);
export const isOpen = (d = indiaNow()) => !isDayOff(d) && d.getUTCHours() >= site.opens && d.getUTCHours() < site.closes;
export const openLine = () => {
  const d = indiaNow();
  if (isDayOff(d)) return 'We’re closed today (2nd and 4th Tuesdays).';
  return isOpen(d) ? 'We’re open now, until 10 PM.' : 'We’re closed right now. We open at 12 PM.';
};

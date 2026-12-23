import type { ImageMetadata } from 'astro';
import burger from '../assets/real/burger.webp';
import chaap from '../assets/dishes/chap.webp';
import chopsuey from '../assets/dishes/chopsuey.webp';
import combo from '../assets/real/combo-b.webp';
import gravy from '../assets/dishes/manchurian.webp';
import macaroni from '../assets/real/macaroni.webp';
import pasta from '../assets/real/pasta.webp';
import soups from '../assets/dishes/soups.webp';
import chowmein from '../assets/blogImages/blog6.webp';
import rice from '../assets/blogImages/blog7.webp';
import starters from '../assets/blogImages/blog2.webp';
import momos from '../assets/blogImages/blog4.webp';

/**
 * Drop a file into src/assets/generated named after a slot (soups.png, chaap.png …)
 * and it replaces the photo below on the next build. See IMAGE-PROMPTS.md.
 */
const generated = import.meta.glob<{ default: ImageMetadata }>('/src/assets/generated/*.{png,jpg,jpeg,webp}', { eager: true });
const slot = (name: string, fallback: ImageMetadata): ImageMetadata =>
  Object.entries(generated).find(([p]) => p.split('/').pop()!.replace(/\.\w+$/, '') === name)?.[1].default ?? fallback;

export const categoryPhoto: Record<string, ImageMetadata> = {
  momos: slot('momos', momos),
  chowmein: slot('chowmein', chowmein),
  starters: slot('starters', starters),
  rice: slot('rice', rice),
  gravy: slot('gravy', gravy),
  chaap: slot('chaap', chaap),
  soups: slot('soups', soups),
  chopsuey: slot('chopsuey', chopsuey),
  macaroni: slot('macaroni', macaroni),
  pasta: slot('pasta', pasta),
  burger: slot('burger', burger),
  combo: slot('combo', combo),
};

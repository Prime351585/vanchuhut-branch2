/**
 * The menu. Edit prices and dishes here: the menu page, home page price board,
 * structured data and the chat helper all read from this file.
 *   half: null  -> the dish is sold in one size only.
 */
export type Diet = 'veg' | 'egg' | 'chicken';
export interface Dish { id: number; name: string; diet: Diet; half: number | null; full: number; note?: string }
export interface Category { slug: string; name: string; dishes: Dish[] }

export const menu: Category[] = [
  {
    slug: 'momos',
    name: 'Momos',
    dishes: [
      { id: 15, name: "Veg Momos (steam/fried)", diet: 'veg', half: 50, full: 90, note: "5 in a half, 10 in a full" },
      { id: 16, name: "Paneer Momos (steam/fried)", diet: 'veg', half: 60, full: 100, note: "5 in a half, 10 in a full" },
      { id: 17, name: "Veg Kurkure Momos", diet: 'veg', half: null, full: 160 },
      { id: 18, name: "Paneer Kurkure Momos", diet: 'veg', half: null, full: 170 },
      { id: 96, name: "Chilli Gravy Momos", diet: 'veg', half: null, full: 150 },
      { id: 97, name: "Chilli Gravy Paneer Momos", diet: 'veg', half: null, full: 170 },
      { id: 59, name: "Chicken Steamed Momos", diet: 'chicken', half: 60, full: 100, note: "5 in a half, 10 in a full" },
      { id: 60, name: "Chicken Fried Momos", diet: 'chicken', half: 60, full: 100, note: "5 in a half, 10 in a full" },
      { id: 61, name: "Chicken Kurkure Momos", diet: 'chicken', half: null, full: 180 },
      { id: 98, name: "Chilli Gravy Chicken Momos", diet: 'chicken', half: null, full: 160 },
    ],
  },
  {
    slug: 'chowmein',
    name: 'Chowmein',
    dishes: [
      { id: 26, name: "Veg Chowmein", diet: 'veg', half: 100, full: 150 },
      { id: 27, name: "Paneer Chowmein", diet: 'veg', half: 120, full: 170 },
      { id: 28, name: "Chilli Garlic Chowmein", diet: 'veg', half: 110, full: 170 },
      { id: 29, name: "Singapuri Chowmein", diet: 'veg', half: 120, full: 180 },
      { id: 30, name: "Hakka Noodles", diet: 'veg', half: 130, full: 220 },
      { id: 31, name: "Veg Mix Chowmein", diet: 'veg', half: 140, full: 220 },
      { id: 71, name: "Egg Chowmein", diet: 'egg', half: 110, full: 170 },
      { id: 72, name: "Chicken Chowmein", diet: 'chicken', half: 110, full: 170 },
      { id: 73, name: "Chicken Chilli Garlic Chowmein", diet: 'chicken', half: 130, full: 190 },
      { id: 74, name: "Chicken Singapuri Chowmein", diet: 'chicken', half: 130, full: 190 },
      { id: 75, name: "Chicken Hakka Chowmein", diet: 'chicken', half: 140, full: 220 },
      { id: 76, name: "Non Veg Mix Chowmein", diet: 'chicken', half: 150, full: 220 },
    ],
  },
  {
    slug: 'starters',
    name: 'Starters',
    dishes: [
      { id: 1, name: "Chilli Potato", diet: 'veg', half: 90, full: 140 },
      { id: 2, name: "Chilli Potato Gravy", diet: 'veg', half: 100, full: 150 },
      { id: 3, name: "Honey Chilli Potato", diet: 'veg', half: 110, full: 170 },
      { id: 4, name: "Spring Rolls", diet: 'veg', half: null, full: 120 },
      { id: 5, name: "Paneer Spring Rolls", diet: 'veg', half: null, full: 140 },
      { id: 6, name: "French Fries", diet: 'veg', half: 80, full: 130 },
      { id: 7, name: "Peri Peri Fries", diet: 'veg', half: 100, full: 140 },
      { id: 8, name: "Manchurian Dry", diet: 'veg', half: 120, full: 200 },
      { id: 9, name: "Chilli Paneer Dry", diet: 'veg', half: 180, full: 280 },
      { id: 10, name: "Paneer Manchurian Dry", diet: 'veg', half: 180, full: 280 },
      { id: 11, name: "Chilli Mushroom Dry", diet: 'veg', half: null, full: 240 },
      { id: 12, name: "Chilli Babycorn", diet: 'veg', half: null, full: 240 },
      { id: 52, name: "Chicken Spring Rolls", diet: 'chicken', half: null, full: 140 },
      { id: 53, name: "Chicken Manchurian Dry", diet: 'chicken', half: 200, full: 320 },
      { id: 54, name: "Chilli Chicken Dry", diet: 'chicken', half: 200, full: 320 },
      { id: 55, name: "Crispy Chicken Salt & Pepper", diet: 'chicken', half: 220, full: 340 },
      { id: 56, name: "Garlic Chicken", diet: 'chicken', half: 220, full: 340 },
      { id: 57, name: "Shanghai Chicken", diet: 'chicken', half: 220, full: 340 },
      { id: 85, name: "Vanchu Hut Special Chicken", diet: 'chicken', half: 220, full: 340 },
      { id: 58, name: "Drums of Heaven", diet: 'chicken', half: 230, full: 380 },
    ],
  },
  {
    slug: 'rice',
    name: 'Fried rice',
    dishes: [
      { id: 32, name: "Veg Fried Rice", diet: 'veg', half: 100, full: 150 },
      { id: 33, name: "Paneer Fried Rice", diet: 'veg', half: 110, full: 160 },
      { id: 34, name: "Chilli Garlic Fried Rice", diet: 'veg', half: 110, full: 160 },
      { id: 35, name: "Singapuri Fried Rice", diet: 'veg', half: 120, full: 170 },
      { id: 36, name: "Schezwan Fried Rice", diet: 'veg', half: 130, full: 200 },
      { id: 77, name: "Egg Fried Rice", diet: 'egg', half: 110, full: 170 },
      { id: 78, name: "Chicken Fried Rice", diet: 'chicken', half: 110, full: 170 },
      { id: 79, name: "Chicken Chilli Garlic Fried Rice", diet: 'chicken', half: 130, full: 190 },
      { id: 80, name: "Chicken Singapuri Fried Rice", diet: 'chicken', half: 140, full: 200 },
      { id: 81, name: "Vanchu Hut Special Rice", diet: 'chicken', half: 150, full: 220 },
    ],
  },
  {
    slug: 'gravy',
    name: 'Gravy',
    dishes: [
      { id: 37, name: "Manchurian Gravy", diet: 'veg', half: 150, full: 230 },
      { id: 38, name: "Paneer Manchurian Gravy", diet: 'veg', half: 200, full: 300 },
      { id: 39, name: "Chilli Paneer Gravy", diet: 'veg', half: 200, full: 300 },
      { id: 40, name: "Veg Hot Garlic Gravy", diet: 'veg', half: 180, full: 280 },
      { id: 82, name: "Chicken Manchurian Gravy", diet: 'chicken', half: 210, full: 330 },
      { id: 83, name: "Chilli Chicken Gravy", diet: 'chicken', half: 210, full: 330 },
      { id: 84, name: "Shredded Chicken in Hot Garlic Sauce", diet: 'chicken', half: 220, full: 340 },
    ],
  },
  {
    slug: 'chaap',
    name: 'Chaap',
    dishes: [
      { id: 13, name: "Chilli Chaap", diet: 'veg', half: null, full: 200 },
      { id: 14, name: "Garlic Chaap", diet: 'veg', half: null, full: 200 },
    ],
  },
  {
    slug: 'soups',
    name: 'Soups',
    dishes: [
      { id: 19, name: "Noodle Soup", diet: 'veg', half: null, full: 120 },
      { id: 20, name: "Hot & Sour Soup", diet: 'veg', half: null, full: 120 },
      { id: 21, name: "Veg Manchow Soup", diet: 'veg', half: null, full: 120 },
      { id: 22, name: "Sweet Corn Soup", diet: 'veg', half: null, full: 140 },
      { id: 23, name: "Veg Thukpa Soup", diet: 'veg', half: null, full: 160 },
      { id: 62, name: "Chicken Noodle Soup", diet: 'chicken', half: null, full: 140 },
      { id: 63, name: "Chicken Manchow Soup", diet: 'chicken', half: null, full: 140 },
      { id: 64, name: "Chicken Hot & Sour Soup", diet: 'chicken', half: null, full: 140 },
      { id: 65, name: "Chicken Sweet Corn Soup", diet: 'chicken', half: null, full: 160 },
      { id: 66, name: "Chicken Thukpa Soup", diet: 'chicken', half: null, full: 180 },
    ],
  },
  {
    slug: 'chopsuey',
    name: 'Chopsuey',
    dishes: [
      { id: 24, name: "Chinese Chopsuey", diet: 'veg', half: null, full: 180 },
      { id: 25, name: "American Chopsuey", diet: 'veg', half: null, full: 200 },
      { id: 67, name: "Egg Chopsuey", diet: 'egg', half: null, full: 160 },
      { id: 68, name: "Chicken Chopsuey", diet: 'chicken', half: null, full: 180 },
      { id: 69, name: "Chinese Chicken Chopsuey", diet: 'chicken', half: null, full: 200 },
      { id: 70, name: "American Chicken Chopsuey", diet: 'chicken', half: null, full: 220 },
    ],
  },
  {
    slug: 'macaroni',
    name: 'Macaroni',
    dishes: [
      { id: 41, name: "Veg Macaroni", diet: 'veg', half: 80, full: 130 },
      { id: 42, name: "Veg Paneer Macaroni", diet: 'veg', half: 100, full: 150 },
      { id: 43, name: "Veg Chilli Garlic Macaroni", diet: 'veg', half: 90, full: 140 },
      { id: 44, name: "Veg Mix Macaroni", diet: 'veg', half: 110, full: 180 },
      { id: 86, name: "Egg Macaroni", diet: 'egg', half: 90, full: 140 },
      { id: 87, name: "Chicken Macaroni", diet: 'chicken', half: 100, full: 160 },
      { id: 88, name: "Chicken Chilli Garlic Macaroni", diet: 'chicken', half: 100, full: 160 },
      { id: 89, name: "Mix Chicken Macaroni", diet: 'chicken', half: 120, full: 190 },
    ],
  },
  {
    slug: 'pasta',
    name: 'Pasta',
    dishes: [
      { id: 45, name: "Veg Red Sauce Pasta", diet: 'veg', half: 110, full: 160 },
      { id: 46, name: "Veg White Sauce Pasta", diet: 'veg', half: 130, full: 220 },
      { id: 47, name: "Veg Mix Sauce Pasta", diet: 'veg', half: 140, full: 240 },
    ],
  },
  {
    slug: 'burger',
    name: 'Burgers',
    dishes: [
      { id: 48, name: "Veg Burger", diet: 'veg', half: null, full: 50 },
      { id: 49, name: "Veg Paneer Burger", diet: 'veg', half: null, full: 80 },
      { id: 90, name: "Egg Burger", diet: 'egg', half: null, full: 80 },
      { id: 91, name: "Chicken Burger", diet: 'chicken', half: null, full: 80 },
    ],
  },
  {
    slug: 'combo',
    name: 'Combos',
    dishes: [
      { id: 50, name: "Chinese Combo 1", diet: 'veg', half: null, full: 260, note: "Manchurian rice + 2 fried momos" },
      { id: 51, name: "Chinese Combo 2", diet: 'veg', half: null, full: 220, note: "1 spring roll + chowmein + 4 fried momos" },
      { id: 94, name: "Chinese Combo 3", diet: 'veg', half: null, full: 140, note: "Veg burger + French fries + cold drink" },
      { id: 92, name: "Chicken Chinese Combo 1", diet: 'chicken', half: null, full: 370, note: "Chicken Manchurian rice + 2 fried momos" },
      { id: 93, name: "Chicken Chinese Combo 2", diet: 'chicken', half: null, full: 250, note: "1 chicken spring roll + chowmein + 4 fried momos" },
      { id: 95, name: "Chicken Chinese Combo 3", diet: 'chicken', half: null, full: 160, note: "Chicken burger + French fries + cold drink" },
    ],
  },
];

export const allDishes = menu.flatMap((c) => c.dishes.map((d) => ({ ...d, category: c.slug })));
export const dishById = (id: number) => allDishes.find((d) => d.id === id)!;
export const fromPrice = (c: Category) => Math.min(...c.dishes.map((d) => d.half ?? d.full));
export const rupee = (n: number) => `₹${n}`;

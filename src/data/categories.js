export const normalizeCategory = (value) =>
  String(value ?? "").trim().toLowerCase().replace(/\s+/g, "-");

export function getBookCategories(books) {
  const categories = new Map();

  for (const book of books) {
    const name = book.category?.trim();
    const value = normalizeCategory(name);
    if (value && !categories.has(value)) categories.set(value, { name, value });
  }

  return [...categories.values()];
}

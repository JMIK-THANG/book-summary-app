export function getFalamBookTitle(book) {
  const savedTitle = book.falam_title?.trim();
  const originalTitle = book.title?.trim().toLowerCase();

  if (savedTitle) return savedTitle.toLowerCase() === originalTitle ? "" : savedTitle;

  // Older summaries put the title on its own line before a blank line.
  const heading = book.summary?.trim().match(/^([^\r\n]{1,90})\r?\n[^\S\r\n]*\r?\n\s*\S/)?.[1].trim();
  if (!heading || /[.!?…]$/.test(heading) || heading.toLowerCase() === originalTitle) return "";

  return heading;
}

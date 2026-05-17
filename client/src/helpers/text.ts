export const generateFormName = (text) => {
   return text
      .toUpperCase()
      .trim()
      .replace(/\s+/g, '_');
}
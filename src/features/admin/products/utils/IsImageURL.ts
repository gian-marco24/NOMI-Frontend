export const isImageUrl = (str?: string): boolean => {
  if (!str) return false;
  const trimmed = str.trim();
  
  // Verificar si es una URL válida (http/https) - estas siempre son URLs
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return true;
  }
  
  // Verificar si es una ruta relativa que apunta a una imagen
  if (trimmed.startsWith("/") && /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(trimmed)) {
    return true;
  }
  
  // Verificar si es una data URL de imagen
  if (trimmed.startsWith("data:image/")) {
    return true;
  }
  
  // Verificar si tiene extensión de imagen y parece una URL/ruta
  const hasImageExtension = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(trimmed);
  const hasPathStructure = trimmed.includes("/") || trimmed.includes("\\");
  
  // Si tiene extensión de imagen Y estructura de ruta, es una URL
  if (hasImageExtension && hasPathStructure) {
    return true;
  }
  
  // Si es muy corto (menos de 3 caracteres), probablemente es un emoji
  if (trimmed.length <= 2) {
    return false;
  }
  
  // Si tiene estructura de ruta pero no extensión, verificar si parece URL
  // (por ejemplo, URLs de Cloudinary sin extensión explícita)
  if (hasPathStructure && trimmed.length > 10) {
    // Verificar si contiene palabras clave comunes de servicios de imágenes
    const imageServiceKeywords = ['image', 'photo', 'picture', 'img', 'upload', 'cloudinary', 'cdn'];
    const lowerTrimmed = trimmed.toLowerCase();
    return imageServiceKeywords.some(keyword => lowerTrimmed.includes(keyword));
  }
  
  return false;
};

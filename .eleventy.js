module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/img");

  // Limita un array a N elementos
  eleventyConfig.addFilter("limit", (arr, max) => {
    if (!Array.isArray(arr)) return [];
    return arr.slice(0, max);
  });

  // Convierte slug de categoría al nombre legible
  const catNames = {
    ia: "Inteligencia Artificial",
    agentes: "Agentes de IA",
    web: "Diseño Web",
    css: "CSS & Animación",
  };
  eleventyConfig.addFilter("nombreCategoria", (slug) => catNames[slug] || slug || "");

  // Retorna el primer post marcado como destacado
  eleventyConfig.addFilter("getDestacado", (posts) => {
    if (!Array.isArray(posts)) return null;
    return posts.find((p) => p.data && p.data.destacado) || null;
  });

  // Filtra posts por slug de categoría
  eleventyConfig.addFilter("filterByCategoria", (posts, slug) => {
    if (!Array.isArray(posts)) return [];
    return posts.filter((p) => p.data && p.data.categoria === slug);
  });

  // Formatea una fecha como "23 de mayo de 2026" (español)
  eleventyConfig.addFilter("fechaLegible", (date) => {
    if (!date) return "";
    const d = new Date(date);
    return d.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  });

  return {
    dir: {
      input: "src",
      output: "_site",
    },
  };
};

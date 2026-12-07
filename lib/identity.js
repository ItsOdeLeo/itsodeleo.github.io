// Public display names per language. English pages use the base `title` and
// `author`; `names.<lang>` overrides them for other languages (e.g. Chinese).
const { language } = require("./localization");

function names(config = {}, lang) {
  const base = { title: config.title || "Blog", author: config.author || config.title || "Blog" };
  const override = config.names?.[language(lang)] || {};
  return { title: override.title || base.title, author: override.author || override.title || base.author };
}

function siteName(config, lang) {
  return names(config, lang).title;
}

function authorName(config, lang) {
  return names(config, lang).author;
}

// The same person and site under their other official language names.
function otherNames(config = {}, lang, key) {
  const own = names(config, lang)[key];
  const all = ["en", ...Object.keys(config.names || {})].map(code => names(config, code)[key]);
  return [...new Set(all)].filter(name => name !== own);
}

module.exports = { names, siteName, authorName, otherNames };

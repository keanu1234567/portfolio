const siteUrl = "https://keanujamesgrecia.vercel.app";

export default function sitemap() {
  return ["", "/projects", "/services", "/about", "/contact"].map((path) => ({
    url: siteUrl + path,
    lastModified: "2026-12-11",
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
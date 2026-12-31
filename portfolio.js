// Local previews work by opening index.html directly. Only the live site runs analytics.
const published = location.hostname === "leontrajkovski.github.io";
if (published) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", "G-4JE8GT93J2");
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=G-4JE8GT93J2";
  document.head.append(tag);
}

// GitHub Pages lists the actual files at build time. Skip empty slots on the live site.
// Without Jekyll, the galleries can still try local files and hide unavailable ones.
async function optionalMedia() {
  if (published) {
    try {
      const response = await fetch('media/computational/files.txt');
      const files = new Set((await response.text()).trim().split(/\s+/));
      if (response.ok && files.has('explorer-structure.png')) {
        return name => files.has(name);
      }
    } catch {
      // Fall back to loading individual slots when the list is unavailable.
    }
  }
  return () => true;
}

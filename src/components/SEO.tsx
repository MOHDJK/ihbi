import { useEffect } from "react";

interface Props {
  title: string;
  description: string;
  path?: string;
}

export default function SEO({ title, description, path }: Props) {
  useEffect(() => {
    document.title = `${title} — IHBI Foundation`;

    function setMeta(name: string, content: string, attr: "name" | "property" = "name") {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    }

    setMeta("description", description);
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    if (path) {
      let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = window.location.origin + path;
    }
  }, [title, description, path]);

  return null;
}

import { useEffect } from 'react';

const SITE = 'https://www.dld-online.com';

function setContent(selector: string, attribute: 'content' | 'href', value: string) {
  const element = document.querySelector(selector);
  const previous = element?.getAttribute(attribute);
  element?.setAttribute(attribute, value);
  return () => {
    if (previous != null) element?.setAttribute(attribute, previous);
  };
}

/** Sets the tab title, description, share text and canonical link, and puts them back on leaving. */
export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    const undo = [
      setContent('meta[name="description"]', 'content', description),
      setContent('meta[property="og:title"]', 'content', title),
      setContent('meta[property="og:description"]', 'content', description),
      setContent('meta[property="og:url"]', 'content', SITE + path),
      setContent('link[rel="canonical"]', 'href', SITE + path),
    ];
    return () => {
      document.title = previousTitle;
      undo.forEach((restore) => restore());
    };
  }, [title, description, path]);
}

import React, { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  ogTitle?: string;
  ogDescription?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ 
  title, 
  description, 
  path = '', 
  image = 'https://thecentrestagehq.com/the_centrestage_company_logo.jpg',
  ogTitle,
  ogDescription,
}) => {
  useEffect(() => {
    // 1. Page Title
    document.title = title;

    // Helper to update or create meta tags
    const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Standard Meta
    setMetaTag('name', 'description', description);

    // 3. Normalized Canonical & Open Graph URL
    let cleanPath = path || '';
    if (!cleanPath.startsWith('/')) cleanPath = `/${cleanPath}`;
    if (cleanPath.length > 1 && cleanPath.endsWith('/')) {
      cleanPath = cleanPath.slice(0, -1);
    }
    const canonicalUrl = `https://thecentrestagehq.com${cleanPath === '/' ? '/' : cleanPath}`;
    const socialTitle = ogTitle || title;
    const socialDescription = ogDescription || description;

    setMetaTag('property', 'og:title', socialTitle);
    setMetaTag('property', 'og:description', socialDescription);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', image);

    // 4. Twitter Cards
    setMetaTag('name', 'twitter:title', socialTitle);
    setMetaTag('name', 'twitter:description', socialDescription);
    setMetaTag('name', 'twitter:image', image);

    // 5. Canonical Link
    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', canonicalUrl);
  }, [title, description, path, image, ogTitle, ogDescription]);

  return null;
};


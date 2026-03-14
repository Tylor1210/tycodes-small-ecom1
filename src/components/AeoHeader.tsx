import React from 'react';
import { Helmet } from 'react-helmet-async';

interface AeoHeaderProps {
  title: string;
  description: string;
  url?: string;
  image?: string;
  type?: 'website' | 'product';
  jsonLd?: Record<string, any>[];
}

export const AeoHeader: React.FC<AeoHeaderProps> = ({ 
  title, 
  description, 
  url = window.location.href, 
  image = 'https://placeholder.tycodes.com/og-image.png', 
  type = 'website',
  jsonLd = []
}) => {
  const fullTitle = `${title} | TYcodes Growth Engine`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* Structured Data (AEO/SEO) */}
      {jsonLd.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
      
      {/* Accessibility / Performance */}
      <link rel="canonical" href={url} />
    </Helmet>
  );
};

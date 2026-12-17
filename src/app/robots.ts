
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: 'Googlebot',
        allow: [
          '/',
          '/api/merchant/products.xml',
        ],
        disallow: [
          '/admin/',
          '/account/',
          '/cart',
          '/checkout',
          '/order-confirmation/',
          '/api/',
        ],
      },
      {
        userAgent: 'Googlebot-Image',
        allow: [
          '/',
          '/api/admin/products/',
        ],
        disallow: [
          '/admin/',
          '/account/',
          '/cart',
          '/checkout',
          '/order-confirmation/',
          '/api/',
        ],
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/account/',
          '/cart',
          '/checkout',
          '/order-confirmation/',
          '/api/',
        ],
      },
    ],
    sitemap: 'https://smartplcsolutions.com/sitemap.xml',
  }
}

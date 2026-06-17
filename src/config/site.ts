const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://gemadeouro.vercel.app'

export const siteConfig = {
  name: 'Gema Life',
  description: 'Clube de assinatura de ovos premium em Cacoal-RO',
  url: siteUrl,
  ogImage: `${siteUrl}/og.png`,
  links: {
    instagram: 'https://instagram.com/gemadeouro',
  },
}

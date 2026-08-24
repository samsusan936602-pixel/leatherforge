import type { Metadata } from 'next';

const noIndex: Metadata['robots'] = {
  index: false,
  follow: false,
};

export const pageMetadata = {
  home: {
    title: {
      absolute: 'LeatherForge — Craft With Your Hands | Professional Leather Craft Tools & Kits',
    },
    description:
      'Shop professional leather craft tools, starter kits, storage, and workspace essentials for leather makers.',
    alternates: { canonical: '/' },
  },
  about: {
    title: 'About LeatherForge',
    description:
      'Learn about LeatherForge and our focus on practical tools and resources for leather makers.',
    alternates: { canonical: '/about/' },
  },
  account: {
    title: 'Your Account',
    description: 'Manage your LeatherForge orders, saved addresses, and profile.',
    robots: noIndex,
    alternates: { canonical: '/account/' },
  },
  cart: {
    title: 'Shopping Cart',
    description: 'Review the leather craft tools and supplies in your shopping cart.',
    robots: noIndex,
    alternates: { canonical: '/cart/' },
  },
  checkout: {
    title: 'Checkout',
    description: 'Enter shipping details and continue to the configured hosted payment provider.',
    robots: noIndex,
    alternates: { canonical: '/checkout/' },
  },
  community: {
    title: 'Leather Maker Community',
    description:
      'Explore leathercraft inspiration and connect with the LeatherForge maker community.',
    alternates: { canonical: '/community/' },
  },
  faq: {
    title: 'Leather Craft FAQ',
    description:
      'Answers about LeatherForge orders, shipping, returns, payments, warranties, and support.',
    alternates: { canonical: '/faq/' },
  },
  learn: {
    title: 'Leatherworking Guides & Tutorials',
    description:
      'Learn leatherworking techniques, tool basics, project planning, and workshop practices.',
    alternates: { canonical: '/learn/' },
  },
  login: {
    title: 'Sign In',
    description: 'Sign in to your LeatherForge account.',
    robots: noIndex,
    alternates: { canonical: '/login/' },
  },
  order: {
    title: 'Order Details',
    description: 'Review a LeatherForge order and its fulfillment status.',
    robots: noIndex,
    alternates: { canonical: '/order/placeholder/' },
  },
  cookie: {
    title: 'Cookie Policy',
    description: 'Learn how LeatherForge uses cookies and similar browser technologies.',
    alternates: { canonical: '/policies/cookie/' },
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'Read how LeatherForge collects, uses, and protects personal information.',
    alternates: { canonical: '/policies/privacy/' },
  },
  returns: {
    title: '7-Day Return Policy',
    description: 'Review LeatherForge return eligibility, timing, and refund procedures.',
    alternates: { canonical: '/policies/returns/' },
  },
  shipping: {
    title: 'Shipping Information',
    description: 'Review LeatherForge shipping destinations, delivery estimates, and costs.',
    alternates: { canonical: '/policies/shipping/' },
  },
  terms: {
    title: 'Terms of Service',
    description: 'Read the terms that govern use of the LeatherForge storefront.',
    alternates: { canonical: '/policies/terms/' },
  },
  warranty: {
    title: 'Product Warranty',
    description: 'Review LeatherForge product warranty coverage, exclusions, and care guidance.',
    alternates: { canonical: '/policies/warranty/' },
  },
  register: {
    title: 'Create an Account',
    description: 'Create a LeatherForge customer account.',
    robots: noIndex,
    alternates: { canonical: '/register/' },
  },
  search: {
    title: 'Search Leather Craft Tools',
    description: 'Search the LeatherForge catalog for leather craft tools, kits, and supplies.',
    robots: noIndex,
    alternates: { canonical: '/shop/search/' },
  },
} satisfies Record<string, Metadata>;

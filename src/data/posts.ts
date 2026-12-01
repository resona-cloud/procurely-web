export interface Post {
  slug: string;
  title: string;
  description: string;
  category: string;
  pubDate: string;
  readTime: string;
}

export const posts: Post[] = [
  {
    slug: 'how-to-find-state-contracts',
    title: 'How to Find State & Local Government Contracts as a Small Business',
    description: "Most small businesses only know about federal contracting. Here's why state and local is often a better starting point — and how to find the opportunities.",
    category: 'Procurement Basics',
    pubDate: '2025-06-01',
    readTime: '7 min read',
  },
  {
    slug: 'bid-no-bid-framework',
    title: 'The Bid/No-Bid Decision: A Framework for Small Business Contractors',
    description: "Chasing every RFP is a fast way to burn out and lose money. Here's a structured framework for deciding which opportunities are worth your time.",
    category: 'Strategy',
    pubDate: '2025-05-15',
    readTime: '6 min read',
  },
  {
    slug: 'compatibility-scoring-explained',
    title: "How Procurely's Compatibility Scoring Works",
    description: 'A behind-the-scenes look at the 8 factors that determine whether an opportunity is a strong match for your business — and why each one matters.',
    category: 'Product',
    pubDate: '2025-05-08',
    readTime: '5 min read',
  },
];

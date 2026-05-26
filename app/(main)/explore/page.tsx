import { PostCard } from '@/components/post/PostCard'
import { FiSearch, FiTrendingUp, FiClock, FiStar } from 'react-icons/fi'

// 临时模拟数据
const mockPosts = [
  {
    id: '1',
    title: '如何使用 Next.js 14 构建现代 Web 应用',
    slug: 'nextjs-14-modern-web-app',
    content: {},
    excerpt: 'Next.js 14 带来了许多新特性，包括 App Router、Server Components 等，让构建现代 Web 应用变得更加简单高效。',
    coverImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
    authorId: '1',
    author: {
      id: '1',
      username: 'techwriter',
      displayName: '技术作家',
      avatar: null,
      email: 'tech@example.com',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    category: { id: '1', name: '前端开发', slug: 'frontend', createdAt: new Date() },
    tags: [
      { id: '1', name: 'Next.js', slug: 'nextjs' },
      { id: '2', name: 'React', slug: 'react' },
    ],
    status: 'PUBLISHED' as const,
    publishedAt: new Date(),
    viewCount: 1234,
    likeCount: 89,
    commentCount: 23,
    isPinned: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: '深入理解 TypeScript 高级类型',
    slug: 'typescript-advanced-types',
    content: {},
    excerpt: 'TypeScript 的高级类型系统提供了强大的类型安全保证，本文将深入探讨条件类型、映射类型等高级特性。',
    coverImage: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800',
    authorId: '2',
    author: {
      id: '2',
      username: 'tsmaster',
      displayName: 'TS大师',
      avatar: null,
      email: 'ts@example.com',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    category: { id: '2', name: '编程语言', slug: 'languages', createdAt: new Date() },
    tags: [
      { id: '3', name: 'TypeScript', slug: 'typescript' },
      { id: '4', name: '类型系统', slug: 'type-system' },
    ],
    status: 'PUBLISHED' as const,
    publishedAt: new Date(),
    viewCount: 856,
    likeCount: 67,
    commentCount: 15,
    isPinned: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    title: 'Tailwind CSS 最佳实践指南',
    slug: 'tailwind-css-best-practices',
    content: {},
    excerpt: 'Tailwind CSS 是一个功能优先的 CSS 框架，本文分享一些在实际项目中的最佳实践和技巧。',
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
    authorId: '3',
    author: {
      id: '3',
      username: 'cssguru',
      CSS: 'CSS大师',
      avatar: null,
      email: 'css@example.com',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    category: { id: '1', name: '前端开发', slug: 'frontend', createdAt: new Date() },
    tags: [
      { id: '5', name: 'Tailwind', slug: 'tailwind' },
      { id: '6', name: 'CSS', slug: 'css' },
    ],
    status: 'PUBLISHED' as const,
    publishedAt: new Date(),
    viewCount: 567,
    likeCount: 45,
    commentCount: 8,
    isPinned: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export default function ExplorePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">发现</h1>
        <p className="text-gray-400">探索精彩内容，发现优质创作者</p>
      </div>

      {/* 搜索栏 */}
      <div className="mb-8">
        <div className="relative max-w-xl">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="搜索文章、创作者..."
            className="w-full pl-12 pr-4 py-3 bg-[#1f2937] border border-[#374151] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* 筛选标签 */}
      <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2">
        <button className="flex items-center px-4 py-2 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full text-sm whitespace-nowrap">
          <FiStar className="w-4 h-4 mr-1" />
          推荐
        </button>
        <button className="flex items-center px-4 py-2 bg-[#1f2937] text-gray-400 border border-[#374151] rounded-full text-sm hover:text-white transition-colors whitespace-nowrap">
          <FiTrendingUp className="w-4 h-4 mr-1" />
          热门
        </button>
        <button className="flex items-center px-4 py-2 bg-[#1f2937] text-gray-400 border border-[#374151] rounded-full text-sm hover:text-white transition-colors whitespace-nowrap">
          <FiClock className="w-4 h-4 mr-1" />
          最新
        </button>
      </div>

      {/* 文章列表 */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockPosts.map((post) => (
          <PostCard key={post.id} post={post as any} />
        ))}
      </div>
    </div>
  )
}
import Link from 'next/link'
import { FiArrowRight, FiTrendingUp, FiUsers, FiBookOpen } from 'react-icons/fi'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        {/* 背景渐变 */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-3xl" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            <span className="gradient-text">Shinning</span> Blog
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            现代科技感社交博客平台
          </p>
          <p className="text-gray-500 mb-10 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            在这里，分享你的想法、创意和技术见解。支持多媒体内容、社交互动，让你的声音被更多人听到。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Link
              href="/explore"
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center"
            >
              开始探索
              <FiArrowRight className="ml-2" />
            </Link>
            <Link
              href="/register"
              className="px-8 py-3 border border-[#374151] rounded-lg font-medium hover:bg-[#1f2937] transition-colors"
            >
              加入我们
            </Link>
          </div>
        </div>
      </section>

      {/* 特性介绍 */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            为什么选择 <span className="gradient-text">Shinning</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* 特性卡片1 */}
            <div className="bg-[#1f2937] border border-[#374151] rounded-xl p-8 card-hover">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6">
                <FiBookOpen className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">多媒体创作</h3>
              <p className="text-gray-400">
                支持图文、视频、音频等多种内容形式。富文本编辑器让你的创作更加自由。
              </p>
            </div>

            {/* 特性卡片2 */}
            <div className="bg-[#1f2937] border border-[#374151] rounded-xl p-8 card-hover">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-6">
                <FiUsers className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">社交互动</h3>
              <p className="text-gray-400">
                关注感兴趣的创作者，点赞、评论、收藏，建立你的创作社区。
              </p>
            </div>

            {/* 特性卡片3 */}
            <div className="bg-[#1f2937] border border-[#374151] rounded-xl p-8 card-hover">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-6">
                <FiTrendingUp className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">发现精彩</h3>
              <p className="text-gray-400">
                智能推荐系统帮你发现优质内容，热门话题让你紧跟潮流。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 最新文章预览 */}
      <section className="py-20 px-4 bg-[#111827]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">
              最新文章
            </h2>
            <Link
              href="/explore"
              className="text-blue-400 hover:text-blue-300 transition-colors flex items-center"
            >
              查看全部
              <FiArrowRight className="ml-1" />
            </Link>
          </div>

          {/* 文章占位 */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-[#1f2937] border border-[#374151] rounded-xl p-6 card-hover"
              >
                <div className="w-full h-48 bg-[#374151] rounded-lg mb-4 skeleton" />
                <div className="space-y-2">
                  <div className="h-6 w-3/4 skeleton rounded" />
                  <div className="h-4 w-full skeleton rounded" />
                  <div className="h-4 w-2/3 skeleton rounded" />
                </div>
                <div className="flex items-center mt-4 pt-4 border-t border-[#374151]">
                  <div className="w-8 h-8 rounded-full skeleton" />
                  <div className="ml-3 h-4 w-24 skeleton rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            准备好开始你的创作之旅了吗？
          </h2>
          <p className="text-gray-400 mb-8">
            加入 Shinning Blog，与全球创作者一起分享精彩内容
          </p>
          <Link
            href="/register"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            立即注册
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-[#374151]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-semibold gradient-text">Shinning Blog</span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2026 Shinning Blog. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

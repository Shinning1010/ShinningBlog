'use client'

import Link from 'next/link'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { FiHeart, FiMessageCircle, FiBookmark } from 'react-icons/fi'
import { formatRelativeTime, formatNumber } from '@/lib/utils'
import type { Post } from '@/types'

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="bg-[#1f2937] border border-[#374151] rounded-xl overflow-hidden card-hover">
      {/* 封面图 */}
      {post.coverImage && (
        <Link href={`/post/${post.slug}`}>
          <div className="relative h-48 overflow-hidden">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937] to-transparent" />
          </div>
        </Link>
      )}

      <div className="p-6">
        {/* 分类和标签 */}
        <div className="flex items-center gap-2 mb-3">
          {post.category && (
            <Badge variant="primary">{post.category.name}</Badge>
          )}
          {post.tags?.slice(0, 2).map((tag) => (
            <Badge key={tag.id} variant="default">{tag.name}</Badge>
          ))}
        </div>

        {/* 标题 */}
        <Link href={`/post/${post.slug}`}>
          <h2 className="text-xl font-semibold text-white hover:text-blue-400 transition-colors mb-2 line-clamp-2">
            {post.title}
          </h2>
        </Link>

        {/* 摘要 */}
        {post.excerpt && (
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
            {post.excerpt}
          </p>
        )}

        {/* 底部信息 */}
        <div className="flex items-center justify-between pt-4 border-t border-[#374151]">
          {/* 作者信息 */}
          <Link
            href={`/user/${post.author?.username}`}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <Avatar
              src={post.author?.avatar}
              alt={post.author?.displayName}
              size="sm"
            />
            <div>
              <span className="text-sm text-white">{post.author?.displayName}</span>
              <span className="text-xs text-gray-500 ml-2">
                {formatRelativeTime(post.createdAt)}
              </span>
            </div>
          </Link>

          {/* 互动数据 */}
          <div className="flex items-center space-x-4 text-gray-500">
            <button className="flex items-center space-x-1 hover:text-red-400 transition-colors">
              <FiHeart className="w-4 h-4" />
              <span className="text-xs">{formatNumber(post.likeCount)}</span>
            </button>
            <button className="flex items-center space-x-1 hover:text-blue-400 transition-colors">
              <FiMessageCircle className="w-4 h-4" />
              <span className="text-xs">{formatNumber(post.commentCount)}</span>
            </button>
            <button className="hover:text-yellow-400 transition-colors">
              <FiBookmark className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

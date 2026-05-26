// 用户类型
export interface User {
  id: string
  email: string
  username: string
  displayName: string
  avatar?: string
  bio?: string
  website?: string
  github?: string
  twitter?: string
  weibo?: string
  createdAt: Date
  updatedAt: Date
}

// 文章类型
export interface Post {
  id: string
  title: string
  slug: string
  content: any // TipTap JSON格式
  excerpt?: string
  coverImage?: string
  authorId: string
  author: User
  categoryId?: string
  category?: Category
  tags: Tag[]
  status: PostStatus
  publishedAt?: Date
  viewCount: number
  likeCount: number
  commentCount: number
  isPinned: boolean
  createdAt: Date
  updatedAt: Date
}

// 分类类型
export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  createdAt: Date
}

// 标签类型
export interface Tag {
  id: string
  name: string
  slug: string
}

// 评论类型
export interface Comment {
  id: string
  content: string
  userId: string
  user: User
  postId: string
  parentId?: string
  replies?: Comment[]
  likeCount: number
  createdAt: Date
  updatedAt: Date
}

// 通知类型
export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  content: string
  link?: string
  isRead: boolean
  createdAt: Date
}

// 枚举类型
export type PostStatus = 'DRAFT' | 'PUBLISHED' | 'SCHEDULED' | 'ARCHIVED'
export type NotificationType = 'COMMENT' | 'REPLY' | 'LIKE' | 'FOLLOW' | 'SYSTEM'

// API响应类型
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: {
    message: string
    code?: string
  }
}

// 分页响应类型
export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

// 创建文章请求
export interface CreatePostRequest {
  title: string
  content: any
  excerpt?: string
  coverImage?: string
  categoryId?: string
  tags?: string[]
  status?: PostStatus
  publishedAt?: Date
}

// 更新文章请求
export interface UpdatePostRequest extends Partial<CreatePostRequest> {
  id: string
}

// 创建评论请求
export interface CreateCommentRequest {
  content: string
  postId: string
  parentId?: string
}

// 用户资料更新请求
export interface UpdateProfileRequest {
  displayName?: string
  bio?: string
  avatar?: string
  website?: string
  github?: string
  twitter?: string
  weibo?: string
}

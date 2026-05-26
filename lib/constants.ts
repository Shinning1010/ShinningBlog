// 应用常量
export const APP_NAME = process.env.APP_NAME || 'Shinning Blog'
export const APP_URL = process.env.APP_URL || 'http://localhost:3000'

// 分页默认值
export const DEFAULT_PAGE_SIZE = 20
export const MAX_PAGE_SIZE = 50

// 文章状态
export const POST_STATUS = {
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
  SCHEDULED: 'SCHEDULED',
  ARCHIVED: 'ARCHIVED',
} as const

// 通知类型
export const NOTIFICATION_TYPE = {
  COMMENT: 'COMMENT',
  REPLY: 'REPLY',
  LIKE: 'LIKE',
  FOLLOW: 'FOLLOW',
  SYSTEM: 'SYSTEM',
} as const

// 正则表达式
export const REGEX = {
  USERNAME: /^[a-zA-Z0-9_-]{3,20}$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD: /^.{8,}$/,
  SLUG: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
} as const

// 错误消息
export const ERROR_MESSAGES = {
  UNAUTHORIZED: '请先登录',
  FORBIDDEN: '没有权限执行此操作',
  NOT_FOUND: '资源不存在',
  VALIDATION_ERROR: '参数验证失败',
  DUPLICATE_EMAIL: '该邮箱已被注册',
  DUPLICATE_USERNAME: '该用户名已被使用',
  INVALID_CREDENTIALS: '邮箱或密码错误',
  POST_NOT_FOUND: '文章不存在',
  COMMENT_NOT_FOUND: '评论不存在',
  ALREADY_LIKED: '已经点赞过',
  ALREADY_FOLLOWING: '已经关注过',
  CANNOT_FOLLOW_SELF: '不能关注自己',
} as const

// 成功消息
export const SUCCESS_MESSAGES = {
  REGISTERED: '注册成功',
  LOGGED_IN: '登录成功',
  LOGGED_OUT: '退出成功',
  POST_CREATED: '文章创建成功',
  POST_UPDATED: '文章更新成功',
  POST_DELETED: '文章删除成功',
  COMMENT_CREATED: '评论发表成功',
  COMMENT_DELETED: '评论删除成功',
  LIKED: '点赞成功',
  UNLIKED: '取消点赞',
  FOLLOWED: '关注成功',
  UNFOLLOWED: '取消关注',
  BOOKMARKED: '收藏成功',
  UNBOOKMARKED: '取消收藏',
} as const

// 设计主题色
export const THEME = {
  COLORS: {
    PRIMARY: '#3b82f6',
    SECONDARY: '#8b5cf6',
    SUCCESS: '#10b981',
    WARNING: '#f59e0b',
    ERROR: '#ef4444',
    BG_PRIMARY: '#0a0a0a',
    BG_SECONDARY: '#111827',
    BG_CARD: '#1f2937',
    TEXT_PRIMARY: '#ffffff',
    TEXT_SECONDARY: '#9ca3af',
    TEXT_MUTED: '#6b7280',
    BORDER: '#374151',
  },
} as const

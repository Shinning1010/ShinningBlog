import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import prisma from '@/lib/prisma'
import { REGEX, ERROR_MESSAGES } from '@/lib/constants'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { username, email, password } = body

    // 验证参数
    if (!username || !email || !password) {
      return NextResponse.json(
        { success: false, error: { message: '请填写所有必填字段' } },
        { status: 400 }
      )
    }

    // 验证用户名格式
    if (!REGEX.USERNAME.test(username)) {
      return NextResponse.json(
        { success: false, error: { message: '用户名格式不正确' } },
        { status: 400 }
      )
    }

    // 验证邮箱格式
    if (!REGEX.EMAIL.test(email)) {
      return NextResponse.json(
        { success: false, error: { message: '邮箱格式不正确' } },
        { status: 400 }
      )
    }

    // 验证密码长度
    if (!REGEX.PASSWORD.test(password)) {
      return NextResponse.json(
        { success: false, error: { message: '密码长度至少为8位' } },
        { status: 400 }
      )
    }

    // 检查邮箱是否已注册
    const existingEmail = await prisma.user.findUnique({
      where: { email },
    })

    if (existingEmail) {
      return NextResponse.json(
        { success: false, error: { message: ERROR_MESSAGES.DUPLICATE_EMAIL } },
        { status: 400 }
      )
    }

    // 检查用户名是否已存在
    const existingUsername = await prisma.user.findUnique({
      where: { username },
    })

    if (existingUsername) {
      return NextResponse.json(
        { success: false, error: { message: ERROR_MESSAGES.DUPLICATE_USERNAME } },
        { status: 400 }
      )
    }

    // 加密密码
    const passwordHash = await bcrypt.hash(password, 12)

    // 创建用户
    const user = await prisma.user.create({
      data: {
        username,
        email,
        passwordHash,
        displayName: username,
      },
      select: {
        id: true,
        username: true,
        email: true,
        displayName: true,
        createdAt: true,
      },
    })

    return NextResponse.json(
      { success: true, data: user, message: '注册成功' },
      { status: 201 }
    )
  } catch (error) {
    console.error('注册失败:', error)
    return NextResponse.json(
      { success: false, error: { message: '注册失败，请重试' } },
      { status: 500 }
    )
  }
}

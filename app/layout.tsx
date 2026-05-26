import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { SessionProvider } from '@/components/providers/SessionProvider'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Shinning Blog - 现代科技感社交博客',
  description: '一个具有现代科技感设计风格的社交博客平台，支持多媒体内容发布、用户互动、社交分享等功能。',
  keywords: ['博客', '技术博客', '社交平台', '分享'],
  authors: [{ name: 'Shinning Blog' }],
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: process.env.APP_URL,
    title: 'Shinning Blog - 现代科技感社交博客',
    description: '一个具有现代科技感设计风格的社交博客平台',
    siteName: 'Shinning Blog',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className="dark">
      <body className={`${inter.className} bg-[#0a0a0a] text-white min-h-screen`}>
        <SessionProvider>
          <Header />
          <main className="min-h-[calc(100vh-4rem)]">
            {children}
          </main>
        </SessionProvider>
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1f2937',
              color: '#fff',
              border: '1px solid #374151',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </body>
    </html>
  )
}

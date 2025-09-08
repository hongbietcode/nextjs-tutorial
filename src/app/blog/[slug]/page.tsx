import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

type Props = {
  params: Promise<{
    slug: string
  }>
}

const blogPosts = [
  {
    id: 1,
    slug: 'bat-dau-voi-nextjs',
    title: 'Bắt đầu với Next.js - Framework React hiện đại',
    excerpt: 'Khám phá Next.js và những tính năng tuyệt vời như App Router, Server Components và nhiều hơn nữa.',
    content: `
# Giới thiệu về Next.js

Next.js là một framework React mạnh mẽ được phát triển bởi Vercel. Nó cung cấp nhiều tính năng tuyệt vời giúp việc phát triển ứng dụng web trở nên dễ dàng và hiệu quả hơn.

## Những tính năng chính

### 1. App Router
App Router là cách tiếp cận mới trong Next.js 13+ cho việc quản lý routing. Thay vì sử dụng Pages Router truyền thống, App Router sử dụng cấu trúc thư mục để định nghĩa routes.

### 2. Server Components  
Server Components cho phép render component trên server, giúp giảm thiểu JavaScript bundle size và cải thiện performance.

### 3. File-based Routing
Next.js sử dụng file system để tạo routes tự động. Mỗi file trong thư mục \`app\` sẽ trở thành một route.

## Ví dụ thực tế

Trang web này chính là một ví dụ về cách sử dụng Next.js:

- **Layout**: File \`layout.tsx\` định nghĩa layout chung cho toàn bộ ứng dụng
- **Pages**: Mỗi thư mục con có file \`page.tsx\` tạo thành một route riêng
- **Dynamic Routes**: Thư mục \`[slug]\` tạo ra dynamic route như trang này

## Kết luận

Next.js là một công cụ tuyệt vời cho việc xây dựng ứng dụng web modern. Với các tính năng như App Router, Server Components, và performance optimization tích hợp sẵn, nó giúp developer tập trung vào việc xây dựng sản phẩm thay vì lo lắng về cấu hình.
    `,
    date: '2024-01-15',
    category: 'Next.js',
    readTime: '5 phút đọc',
    author: 'Học viên Next.js'
  },
  {
    id: 2,
    slug: 'hieu-ve-app-router',
    title: 'Hiểu về App Router trong Next.js 13+',
    excerpt: 'Tìm hiểu cách App Router hoạt động và cách tổ chức routing trong ứng dụng Next.js.',
    content: `
# App Router - Cách tiếp cận mới cho Routing

App Router là một tính năng mới trong Next.js 13+ thay thế cho Pages Router truyền thống. Nó mang đến cách tổ chức và quản lý routes hiện đại hơn.

## Cấu trúc thư mục

Với App Router, cấu trúc thư mục của bạn sẽ trông như thế này:

\`\`\`
app/
  layout.tsx          # Root layout
  page.tsx           # Homepage (/)
  about/
    page.tsx         # About page (/about)
  blog/
    page.tsx         # Blog listing (/blog)
    [slug]/
      page.tsx       # Dynamic blog post (/blog/[slug])
\`\`\`

## Các file đặc biệt

### layout.tsx
Layout định nghĩa UI chung cho một nhóm routes. Root layout là bắt buộc và sẽ áp dụng cho toàn bộ ứng dụng.

### page.tsx  
Page định nghĩa UI riêng cho một route cụ thể. Chỉ có component được export default từ page.tsx mới có thể truy cập công khai.

### loading.tsx
Hiển thị loading UI trong khi page đang được tải.

### error.tsx
Hiển thị error UI khi có lỗi xảy ra.

## Dynamic Routes

Dynamic routes được tạo bằng cách sử dụng dấu ngoặc vuông trong tên thư mục:

- \`[slug]\` - Dynamic segment
- \`[...slug]\` - Catch-all segment  
- \`[[...slug]]\` - Optional catch-all segment

## Kết luận

App Router mang đến nhiều cải tiến so với Pages Router, đặc biệt là trong việc tổ chức code và hỗ trợ Server Components.
    `,
    date: '2024-01-20',
    category: 'Routing',
    readTime: '7 phút đọc',
    author: 'Học viên Next.js'
  },
  {
    id: 3,
    slug: 'tailwind-css-co-ban',
    title: 'Tailwind CSS cơ bản cho người mới',
    excerpt: 'Hướng dẫn sử dụng Tailwind CSS để styling nhanh chóng và hiệu quả.',
    content: `
# Tailwind CSS - Utility-First CSS Framework

Tailwind CSS là một CSS framework theo phương pháp "utility-first", cho phép bạn tạo styles bằng cách sử dụng các class utility nhỏ.

## Tại sao chọn Tailwind CSS?

### 1. Utility-First
Thay vì viết CSS tùy chỉnh, bạn sử dụng các utility class có sẵn:

\`\`\`html
<!-- Traditional CSS -->
<div class="chat-notification">
  <div class="chat-notification-logo-wrapper">
    <img class="chat-notification-logo" src="/img/logo.svg" alt="ChitChat Logo">
  </div>
  <div class="chat-notification-content">
    <h4 class="chat-notification-title">ChitChat</h4>
    <p class="chat-notification-message">You have a new message!</p>
  </div>
</div>

<!-- Tailwind CSS -->
<div class="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-lg flex items-center space-x-4">
  <div class="shrink-0">
    <img class="h-12 w-12" src="/img/logo.svg" alt="ChitChat Logo">
  </div>
  <div>
    <div class="text-xl font-medium text-black">ChitChat</div>
    <p class="text-slate-500">You have a new message!</p>
  </div>
</div>
\`\`\`

### 2. Responsive Design
Tailwind cung cấp responsive utilities dễ sử dụng:

\`\`\`html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- Content -->
</div>
\`\`\`

### 3. Hover và State Variants
\`\`\`html
<button class="bg-blue-500 hover:bg-blue-700 focus:ring-2 focus:ring-blue-400">
  Click me
</button>
\`\`\`

## Các utility class phổ biến

- **Layout**: \`flex\`, \`grid\`, \`block\`, \`inline\`
- **Spacing**: \`m-4\` (margin), \`p-6\` (padding), \`space-x-2\`
- **Sizing**: \`w-full\`, \`h-screen\`, \`max-w-lg\`
- **Colors**: \`bg-blue-500\`, \`text-white\`, \`border-gray-300\`
- **Typography**: \`font-bold\`, \`text-lg\`, \`leading-relaxed\`

## Kết luận

Tailwind CSS giúp bạn xây dựng UI nhanh chóng mà không cần rời khỏi HTML. Với hệ thống utility class phong phú, bạn có thể tạo ra bất kỳ design nào mà bạn muốn.
    `,
    date: '2024-01-25',
    category: 'CSS',
    readTime: '6 phút đọc',
    author: 'Học viên Next.js'
  }
]

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find(p => p.slug === slug)
  
  if (!post) {
    return {
      title: 'Bài viết không tìm thấy',
    }
  }

  return {
    title: `${post.title} - Website của tôi`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find(p => p.slug === slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      {/* Back to Blog */}
      <div className="mb-8">
        <Link 
          href="/blog"
          className="text-blue-600 hover:text-blue-700 font-medium flex items-center"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Quay lại Blog
        </Link>
      </div>

      <article className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Hero Image Placeholder */}
        <div className="h-64 md:h-96 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
          <span className="text-white text-xl font-medium">Featured Image</span>
        </div>

        {/* Article Content */}
        <div className="p-8">
          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
              {post.category}
            </span>
            <span>{new Date(post.date).toLocaleDateString('vi-VN')}</span>
            <span>{post.readTime}</span>
            <span>Bởi {post.author}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {post.title}
          </h1>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            {post.content.split('\n').map((paragraph, index) => {
              if (paragraph.trim() === '') return null
              
              if (paragraph.startsWith('#')) {
                const level = paragraph.match(/^#+/)?.[0].length || 1
                const text = paragraph.replace(/^#+\s*/, '')
                const HeadingTag = `h${Math.min(level, 6)}` as keyof JSX.IntrinsicElements
                
                return (
                  <HeadingTag 
                    key={index} 
                    className={`font-bold text-gray-900 mt-8 mb-4 ${
                      level === 1 ? 'text-3xl' :
                      level === 2 ? 'text-2xl' :
                      level === 3 ? 'text-xl' : 'text-lg'
                    }`}
                  >
                    {text}
                  </HeadingTag>
                )
              }
              
              if (paragraph.startsWith('```')) {
                return null // Skip code block markers for now
              }
              
              return (
                <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              )
            })}
          </div>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-wrap gap-2">
              <span className="text-gray-600 font-medium">Tags:</span>
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Next.js</span>
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">React</span>
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Web Development</span>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Bài viết liên quan</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {blogPosts
            .filter(p => p.slug !== slug)
            .slice(0, 2)
            .map(relatedPost => (
              <Link 
                key={relatedPost.id}
                href={`/blog/${relatedPost.slug}`}
                className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-medium">
                    {relatedPost.category}
                  </span>
                  <span className="text-sm text-gray-500">{relatedPost.readTime}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 hover:text-blue-600">
                  {relatedPost.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {relatedPost.excerpt}
                </p>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}

// Static generation for better performance
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}
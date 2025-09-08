import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog - Website của tôi',
  description: 'Các bài viết về Next.js, React và web development',
}

const blogPosts = [
  {
    id: 1,
    slug: 'bat-dau-voi-nextjs',
    title: 'Bắt đầu với Next.js - Framework React hiện đại',
    excerpt: 'Khám phá Next.js và những tính năng tuyệt vời như App Router, Server Components và nhiều hơn nữa.',
    date: '2024-01-15',
    category: 'Next.js',
    readTime: '5 phút đọc',
    image: '/placeholder-blog.jpg'
  },
  {
    id: 2,
    slug: 'hieu-ve-app-router',
    title: 'Hiểu về App Router trong Next.js 13+',
    excerpt: 'Tìm hiểu cách App Router hoạt động và cách tổ chức routing trong ứng dụng Next.js.',
    date: '2024-01-20',
    category: 'Routing',
    readTime: '7 phút đọc',
    image: '/placeholder-blog.jpg'
  },
  {
    id: 3,
    slug: 'tailwind-css-co-ban',
    title: 'Tailwind CSS cơ bản cho người mới',
    excerpt: 'Hướng dẫn sử dụng Tailwind CSS để styling nhanh chóng và hiệu quả.',
    date: '2024-01-25',
    category: 'CSS',
    readTime: '6 phút đọc',
    image: '/placeholder-blog.jpg'
  },
  {
    id: 4,
    slug: 'shadcn-ui-components',
    title: 'Sử dụng shadcn/ui Components',
    excerpt: 'Cách tích hợp và sử dụng các component đẹp từ thư viện shadcn/ui.',
    date: '2024-02-01',
    category: 'UI/UX',
    readTime: '8 phút đọc',
    image: '/placeholder-blog.jpg'
  },
  {
    id: 5,
    slug: 'dynamic-routes-nextjs',
    title: 'Dynamic Routes và Nested Layouts',
    excerpt: 'Làm chủ dynamic routing và nested layouts trong Next.js App Router.',
    date: '2024-02-05',
    category: 'Next.js',
    readTime: '10 phút đọc',
    image: '/placeholder-blog.jpg'
  }
]

const categories = ['Tất cả', 'Next.js', 'Routing', 'CSS', 'UI/UX']

export default function BlogPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Chia sẻ kiến thức và kinh nghiệm học tập về Next.js, React và web development
        </p>
      </div>

      {/* Categories Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            className="px-4 py-2 rounded-full border border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 transition-colors"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Blog Posts Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <article key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            {/* Placeholder for image */}
            <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
              <span className="text-white font-medium">Blog Image</span>
            </div>
            
            <div className="p-6">
              {/* Category & Read Time */}
              <div className="flex justify-between items-center mb-3">
                <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-medium">
                  {post.category}
                </span>
                <span className="text-sm text-gray-500">{post.readTime}</span>
              </div>
              
              {/* Title */}
              <h2 className="text-xl font-semibold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>
              
              {/* Excerpt */}
              <p className="text-gray-600 mb-4 line-clamp-3">
                {post.excerpt}
              </p>
              
              {/* Date & Read More */}
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  {new Date(post.date).toLocaleDateString('vi-VN')}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
                >
                  Đọc thêm
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Call to Action */}
      <div className="mt-16 text-center">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Muốn học thêm?</h2>
          <p className="mb-6">
            Đây chỉ là những bài viết demo. Trong thực tế, bạn có thể tích hợp với CMS 
            hoặc markdown files để quản lý nội dung blog.
          </p>
          <Link
            href="/about"
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors inline-block"
          >
            Tìm hiểu thêm về tôi
          </Link>
        </div>
      </div>
    </div>
  )
}
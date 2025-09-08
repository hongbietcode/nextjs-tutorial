import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Chào mừng đến với Website của tôi
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Đây là trang web đầu tiên được xây dựng với Next.js, Tailwind CSS và shadcn/ui. 
          Tôi đang học cách sử dụng routing, layouts và pages.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/about"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Tìm hiểu thêm
          </Link>
          <Link
            href="/blog"
            className="border border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Đọc Blog
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Next.js App Router</h3>
          <p className="text-gray-600">
            Sử dụng App Router mới của Next.js với cấu trúc thư mục dựa trên file system.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Tailwind CSS</h3>
          <p className="text-gray-600">
            Styling nhanh chóng và hiệu quả với utility-first CSS framework.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">shadcn/ui</h3>
          <p className="text-gray-600">
            Components đẹp và có thể tùy chỉnh được xây dựng với Radix UI.
          </p>
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg text-center">
        <h2 className="text-2xl font-bold mb-4">Khám phá website</h2>
        <p className="mb-6">Điều hướng qua các trang để hiểu cách Next.js routing hoạt động</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/about" className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded transition-colors">
            Giới thiệu
          </Link>
          <Link href="/blog" className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded transition-colors">
            Blog
          </Link>
          <Link href="/contact" className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded transition-colors">
            Liên hệ
          </Link>
        </div>
      </div>
    </div>
  );
}

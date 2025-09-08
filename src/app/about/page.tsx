import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Giới thiệu - Website của tôi',
  description: 'Tìm hiểu về tôi và hành trình học Next.js',
}

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Giới thiệu về tôi</h1>
        
        <div className="prose prose-lg text-gray-600 mb-8">
          <p className="text-xl leading-relaxed mb-6">
            Xin chào! Tôi là một người mới bắt đầu học Next.js và đang khám phá những khả năng tuyệt vời 
            của framework này.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Hành trình học tập</h2>
          <p className="mb-4">
            Website này được tạo ra như một dự án thực hành để hiểu rõ hơn về:
          </p>
          
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li><strong>Next.js App Router:</strong> Cách tổ chức và điều hướng trang web</li>
            <li><strong>Layouts và Pages:</strong> Hiểu về cấu trúc thư mục và file routing</li>
            <li><strong>Tailwind CSS:</strong> Styling hiện đại và responsive design</li>
            <li><strong>shadcn/ui:</strong> Sử dụng components đẹp và chức năng</li>
          </ul>
          
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Công nghệ sử dụng</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Frontend</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Next.js 15 (App Router)</li>
              <li>• React 19</li>
              <li>• TypeScript</li>
              <li>• Tailwind CSS</li>
            </ul>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">UI/UX</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• shadcn/ui Components</li>
              <li>• Responsive Design</li>
              <li>• Modern CSS Layout</li>
              <li>• Dark/Light Mode Ready</li>
            </ul>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Mục tiêu tiếp theo</h3>
          <p className="text-gray-600">
            Tôi đang lên kế hoạch tìm hiểu thêm về Server Components, API Routes, 
            và tích hợp database để xây dựng ứng dụng web hoàn chình.
          </p>
        </div>
      </div>
    </div>
  )
}
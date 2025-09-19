'use client'

import { ImageComparison } from '@/components/ImageComparison'

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          图片对比工具
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          上传原图和设计图，轻松进行对比并下载对比结果
        </p>
      </div>
      <ImageComparison />
    </main>
  )
}

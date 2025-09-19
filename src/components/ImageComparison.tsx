'use client'

import React, { useState, useRef } from 'react'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ImageUpload } from '@/components/ImageUpload'
import { useToast } from '@/hooks/use-toast'
import { generateComparisonImage } from '@/lib/download-utils'
import { generateComparisonImageFallback } from '@/lib/canvas-download'

interface ImageData {
  file: File
  url: string
}

export function ImageComparison() {
  const [originalImage, setOriginalImage] = useState<ImageData | null>(null)
  const [designImage, setDesignImage] = useState<ImageData | null>(null)
  const comparisonRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()

  const handleOriginalUpload = (file: File, url: string) => {
    if (url) {
      setOriginalImage({ file, url })
    } else {
      setOriginalImage(null)
    }
  }

  const handleDesignUpload = (file: File, url: string) => {
    if (url) {
      setDesignImage({ file, url })
    } else {
      setDesignImage(null)
    }
  }

  const downloadComparison = async () => {
    if (!originalImage || !designImage) {
      toast({
        title: "无法下载",
        description: "请先上传两张图片",
        variant: "destructive",
      })
      return
    }

    try {
      console.log('开始下载，图片URLs:', {
        original: originalImage.url.substring(0, 50) + '...',
        design: designImage.url.substring(0, 50) + '...'
      })
      
      await generateComparisonImage(originalImage.url, designImage.url)
      
      toast({
        title: "下载成功",
        description: "对比图已保存到下载文件夹",
      })
    } catch (error) {
      console.error('Download failed:', error)
      toast({
        title: "下载失败",
        description: `错误信息: ${error instanceof Error ? error.message : '未知错误'}`,
        variant: "destructive",
      })
    }
  }

  const downloadComparisonFallback = async () => {
    if (!originalImage || !designImage) {
      toast({
        title: "无法下载",
        description: "请先上传两张图片",
        variant: "destructive",
      })
      return
    }

    try {
      await generateComparisonImageFallback(originalImage.url, designImage.url)
      
      toast({
        title: "下载成功（备用方法）",
        description: "对比图已保存到下载文件夹",
      })
    } catch (error) {
      console.error('Fallback download failed:', error)
      toast({
        title: "备用下载失败",
        description: `错误信息: ${error instanceof Error ? error.message : '未知错误'}`,
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ImageUpload
          onImageUpload={handleOriginalUpload}
          currentImage={originalImage?.url}
          title="原图"
          description="上传需要对比的原始图片"
        />
        <ImageUpload
          onImageUpload={handleDesignUpload}
          currentImage={designImage?.url}
          title="设计图"
          description="上传修改后的设计图片"
        />
      </div>

      {originalImage && designImage && (
        <div className="space-y-6">
          <div className="flex justify-center gap-4 flex-wrap">
            <Button onClick={downloadComparison} size="lg">
              <Download className="h-5 w-5 mr-2" />
              下载对比图
            </Button>
            <Button onClick={downloadComparisonFallback} size="lg" variant="outline">
              <Download className="h-5 w-5 mr-2" />
              备用下载
            </Button>
          </div>

          <div 
            ref={comparisonRef}
            className="bg-white p-8 rounded-lg border"
            style={{ width: '100%', minHeight: '600px' }}
          >
            <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">
              图片对比
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <div className="space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-700 bg-blue-100 py-2 rounded-lg w-full">
                    原图
                  </h3>
                </div>
                <div 
                  className="border-2 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center"
                  style={{ height: '400px' }}
                >
                  <img
                    src={originalImage.url}
                    alt="原图"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-700 bg-green-100 py-2 rounded-lg w-full">
                    设计图
                  </h3>
                </div>
                <div 
                  className="border-2 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center"
                  style={{ height: '400px' }}
                >
                  <img
                    src={designImage.url}
                    alt="设计图"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 text-center text-sm text-gray-500">
              生成时间: {new Date().toLocaleString()}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

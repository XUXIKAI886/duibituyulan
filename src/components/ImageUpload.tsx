'use client'

import React, { useCallback, useState } from 'react'
import { Upload, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'

interface ImageUploadProps {
  onImageUpload: (file: File, imageUrl: string) => void
  currentImage?: string
  title: string
  description: string
}

export function ImageUpload({ 
  onImageUpload, 
  currentImage, 
  title, 
  description 
}: ImageUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const { toast } = useToast()

  const validateFile = (file: File): boolean => {
    if (!file.type.startsWith('image/')) {
      toast({
        title: "文件格式错误",
        description: "请上传图片文件",
        variant: "destructive",
      })
      return false
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "文件太大",
        description: "图片大小不能超过10MB",
        variant: "destructive",
      })
      return false
    }

    return true
  }

  const handleFile = useCallback((file: File) => {
    if (!validateFile(file)) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      onImageUpload(file, result)
    }
    reader.readAsDataURL(file)
  }, [onImageUpload])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      handleFile(files[0])
    }
  }, [handleFile])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFile(files[0])
    }
  }, [handleFile])

  const clearImage = () => {
    onImageUpload(new File([], ''), '')
  }

  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      {currentImage ? (
        <div className="relative">
          <img
            src={currentImage}
            alt={title}
            className="w-full h-64 object-contain border rounded-lg"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2"
            onClick={clearImage}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div
          className={`upload-area ${isDragOver ? 'dragover' : ''}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-lg font-medium text-gray-600 mb-2">
            拖拽图片到这里，或者
          </p>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
            id={`file-input-${title}`}
          />
          <label htmlFor={`file-input-${title}`}>
            <Button variant="outline" asChild>
              <span>选择文件</span>
            </Button>
          </label>
          <p className="text-sm text-gray-500 mt-4">
            支持 JPG、PNG、GIF 格式，最大 10MB
          </p>
        </div>
      )}
    </Card>
  )
}

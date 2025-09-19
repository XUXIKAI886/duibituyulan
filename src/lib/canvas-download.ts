// 备用下载方法：直接在canvas上绘制
export const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    // 只对外部URL设置crossOrigin，blob URL不需要
    if (!src.startsWith('blob:') && !src.startsWith('data:')) {
      img.crossOrigin = 'anonymous'
    }
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

export const generateComparisonImageFallback = async (
  originalImageUrl: string,
  designImageUrl: string
): Promise<void> => {
  // 预加载图片
  const [originalImg, designImg] = await Promise.all([
    loadImage(originalImageUrl),
    loadImage(designImageUrl)
  ])

  // 创建canvas
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!
  
  // 设置canvas尺寸
  const maxWidth = 500
  const maxHeight = 400
  const padding = 40
  const gap = 40
  const headerHeight = 120
  const footerHeight = 60
  
  canvas.width = (maxWidth * 2) + gap + (padding * 2)
  canvas.height = maxHeight + headerHeight + footerHeight + (padding * 2)
  
  // 绘制背景
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  
  // 绘制标题
  ctx.fillStyle = '#1f2937'
  ctx.font = 'bold 32px Arial'
  ctx.textAlign = 'center'
  ctx.fillText('图片对比', canvas.width / 2, padding + 40)
  
  // 绘制"原图"标签背景
  const originalLabelX = padding
  const labelY = padding + headerHeight - 20
  ctx.fillStyle = '#dbeafe'
  ctx.fillRect(originalLabelX, labelY - 30, maxWidth, 40)
  ctx.fillStyle = '#374151'
  ctx.font = '18px Arial'
  ctx.textAlign = 'center'
  ctx.fillText('原图', originalLabelX + maxWidth / 2, labelY - 10)
  
  // 绘制"设计图"标签背景
  const designLabelX = padding + maxWidth + gap
  ctx.fillStyle = '#dcfce7'
  ctx.fillRect(designLabelX, labelY - 30, maxWidth, 40)
  ctx.fillStyle = '#374151'
  ctx.fillText('设计图', designLabelX + maxWidth / 2, labelY - 10)
  
  // 计算图片绘制位置和尺寸
  const drawImage = (img: HTMLImageElement, x: number, y: number) => {
    const ratio = Math.min(maxWidth / img.naturalWidth, maxHeight / img.naturalHeight)
    const drawWidth = img.naturalWidth * ratio
    const drawHeight = img.naturalHeight * ratio
    const drawX = x + (maxWidth - drawWidth) / 2
    const drawY = y + (maxHeight - drawHeight) / 2
    
    // 绘制图片边框
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 2
    ctx.strokeRect(x, y, maxWidth, maxHeight)
    
    // 绘制图片
    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight)
  }
  
  // 绘制原图
  drawImage(originalImg, padding, padding + headerHeight)
  
  // 绘制设计图
  drawImage(designImg, padding + maxWidth + gap, padding + headerHeight)
  
  // 绘制时间戳
  ctx.fillStyle = '#6b7280'
  ctx.font = '14px Arial'
  ctx.textAlign = 'center'
  ctx.fillText(
    `生成时间: ${new Date().toLocaleString()}`,
    canvas.width / 2,
    canvas.height - 20
  )
  
  // 下载
  const link = document.createElement('a')
  link.download = `图片对比_${new Date().toLocaleDateString().replace(/\//g, '-')}.png`
  link.href = canvas.toDataURL('image/png', 1.0)
  link.click()
}

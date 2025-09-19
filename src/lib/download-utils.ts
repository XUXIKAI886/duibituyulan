import html2canvas from 'html2canvas'

// 预加载图片以获取真实尺寸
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

// 计算图片显示尺寸，保持宽高比
export const getDisplaySize = (img: HTMLImageElement, maxWidth: number, maxHeight: number) => {
  const ratio = Math.min(maxWidth / img.naturalWidth, maxHeight / img.naturalHeight)
  return {
    width: img.naturalWidth * ratio,
    height: img.naturalHeight * ratio
  }
}

// 创建下载用的HTML内容
export const createDownloadHTML = (
  originalImageUrl: string, 
  designImageUrl: string, 
  unifiedWidth: number, 
  unifiedHeight: number
) => {
  return `
    <div style="text-align: center; margin-bottom: 40px;">
      <h2 style="font-size: 32px; font-weight: bold; color: #1f2937; margin: 0;">图片对比</h2>
    </div>
    
    <div style="display: flex; gap: 40px; justify-content: center; max-width: 1120px; margin: 0 auto;">
      <div style="flex: 1; width: 500px;">
        <div style="text-align: center; margin-bottom: 16px;">
          <div style="background: #dbeafe; color: #374151; padding: 12px; border-radius: 8px; font-size: 18px; font-weight: 600; width: 100%;">
            原图
          </div>
        </div>
        <div style="border: 2px solid #e5e7eb; border-radius: 8px; overflow: hidden; display: flex; align-items: center; justify-content: center; width: 500px; height: 400px; background: #f9fafb;">
          <img src="${originalImageUrl}" style="max-width: 100%; max-height: 100%; object-fit: contain;" />
        </div>
      </div>

      <div style="flex: 1; width: 500px;">
        <div style="text-align: center; margin-bottom: 16px;">
          <div style="background: #dcfce7; color: #374151; padding: 12px; border-radius: 8px; font-size: 18px; font-weight: 600; width: 100%;">
            设计图
          </div>
        </div>
        <div style="border: 2px solid #e5e7eb; border-radius: 8px; overflow: hidden; display: flex; align-items: center; justify-content: center; width: 500px; height: 400px; background: #f9fafb;">
          <img src="${designImageUrl}" style="max-width: 100%; max-height: 100%; object-fit: contain;" />
        </div>
      </div>
    </div>

    <div style="margin-top: 40px; text-align: center; color: #6b7280; font-size: 14px;">
      生成时间: ${new Date().toLocaleString()}
    </div>
  `
}

// 创建下载容器
export const createDownloadContainer = () => {
  const container = document.createElement('div')
  container.style.position = 'absolute'
  container.style.left = '-9999px'
  container.style.top = '-9999px'
  container.style.width = '1200px'
  container.style.background = '#ffffff'
  container.style.padding = '40px'
  container.style.fontFamily = 'Arial, sans-serif'
  return container
}

// 等待图片完全加载
const waitForImages = (container: HTMLElement): Promise<void> => {
  const images = container.querySelectorAll('img')
  const promises = Array.from(images).map(img => {
    return new Promise<void>((resolve) => {
      if (img.complete) {
        resolve()
      } else {
        img.onload = () => resolve()
        img.onerror = () => resolve() // 即使错误也继续
      }
    })
  })
  return Promise.all(promises).then(() => undefined)
}

// 生成并下载对比图
export const generateComparisonImage = async (
  originalImageUrl: string,
  designImageUrl: string
): Promise<void> => {
  // 预加载图片获取尺寸
  const [originalImg, designImg] = await Promise.all([
    loadImage(originalImageUrl),
    loadImage(designImageUrl)
  ])

  // 使用固定尺寸确保一致的排版
  const downloadContainer = createDownloadContainer()
  downloadContainer.innerHTML = createDownloadHTML(
    originalImageUrl, 
    designImageUrl, 
    500, // 固定宽度
    400  // 固定高度
  )

  document.body.appendChild(downloadContainer)
  
  // 等待图片完全加载后再截图
  await waitForImages(downloadContainer)
  await new Promise(resolve => setTimeout(resolve, 1000))

  // 生成canvas并下载
  const canvas = await html2canvas(downloadContainer, {
    scale: 1,
    useCORS: false, // 对于blob URLs禁用CORS
    allowTaint: true,
    backgroundColor: '#ffffff',
    width: 1200,
    height: downloadContainer.scrollHeight,
    logging: false,
    imageTimeout: 0, // 禁用图片超时
    removeContainer: false
  })

  document.body.removeChild(downloadContainer)

  const link = document.createElement('a')
  link.download = `图片对比_${new Date().toLocaleDateString().replace(/\//g, '-')}.png`
  link.href = canvas.toDataURL('image/png', 1.0)
  link.click()
}


import { useEffect, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useSearchParams } from 'react-router-dom'
import { Camera } from 'lucide-react'

interface EditButton {
  editId: string
  currentUrl: string
  top: number
  left: number
  width: number
  height: number
}

export default function EditModeOverlay() {
  const [searchParams] = useSearchParams()
  const isEditMode = searchParams.get('__gm_edit__') === '1'
  const [buttons, setButtons] = useState<EditButton[]>([])

  const scanImages = useCallback(() => {
    requestAnimationFrame(() => {
      const imgs = document.querySelectorAll<HTMLImageElement>('img[data-edit-id]')
      const result: EditButton[] = []
      imgs.forEach((img) => {
        const rect = img.getBoundingClientRect()
        if (rect.width > 0 && rect.height > 0) {
          result.push({
            editId: img.getAttribute('data-edit-id')!,
            currentUrl: img.src,
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          })
        }
      })
      setButtons(result)
    })
  }, [])

  useEffect(() => {
    if (!isEditMode) return

    scanImages()

    const observer = new MutationObserver(scanImages)
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src'],
    })

    window.addEventListener('scroll', scanImages, { passive: true, capture: true })
    window.addEventListener('resize', scanImages)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scanImages, true)
      window.removeEventListener('resize', scanImages)
    }
  }, [isEditMode, scanImages])

  if (!isEditMode) return null

  const handleClick = (btn: EditButton, e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    window.parent.postMessage(
      { type: 'GM_EDIT_IMAGE', editId: btn.editId, currentUrl: btn.currentUrl },
      '*'
    )
  }

  return createPortal(
    <>
      {buttons.map((btn) => {
        const btnSize = Math.min(Math.max(28, Math.min(btn.width, btn.height) * 0.15), 48)
        return (
          <button
            key={btn.editId}
            style={{
              position: 'fixed',
              top: btn.top + btn.height / 2 - btnSize / 2,
              left: btn.left + btn.width / 2 - btnSize / 2,
              width: btnSize,
              height: btnSize,
              zIndex: 999999,
              pointerEvents: 'auto',
            }}
            className="bg-gold-500/90 hover:bg-gold-600 backdrop-blur-sm rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all cursor-pointer border-2 border-white/40 ring-2 ring-gold-500/30"
            onClick={(e) => handleClick(btn, e)}
            title="Click to change this image"
          >
            <Camera size={Math.max(10, btnSize * 0.45)} />
          </button>
        )
      })}
    </>,
    document.body
  )
}

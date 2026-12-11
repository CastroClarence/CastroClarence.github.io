import { useEffect, useRef, useState } from 'react'
import type { Img } from '../data'

// Thumbnail button that opens the full-size image in a native modal <dialog>.
export default function ImageViewer({ image, title }: { image: Img; title: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [opened, setOpened] = useState(false)

  // Light-dismiss fallback for browsers without <dialog closedby>.
  useEffect(() => {
    const dialog = ref.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }
    let pressedOutside = false
    const down = (e: PointerEvent) => (pressedOutside = outside(e))
    const up = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close()
    }
    dialog.addEventListener('pointerdown', down)
    dialog.addEventListener('pointerup', up)
    return () => {
      dialog.removeEventListener('pointerdown', down)
      dialog.removeEventListener('pointerup', up)
    }
  }, [])

  const open = () => {
    setOpened(true) // load the large image only once someone asks for it
    ref.current?.showModal()
  }

  return (
    <>
      <button type="button" className="thumb" onClick={open}>
        <img src={image.thumb} alt="" width={image.width} height={image.height} loading="lazy" />
        <span className="visually-hidden">View {image.alt}</span>
      </button>
      <dialog ref={ref} className="viewer" aria-label={title} {...({ closedby: 'any' } as object)}>
        <form method="dialog">
          <button className="close" autoFocus>
            Close
          </button>
        </form>
        {opened && <img src={image.full} alt={image.alt} width={image.width} height={image.height} />}
      </dialog>
    </>
  )
}

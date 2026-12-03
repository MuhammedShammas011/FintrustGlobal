import { useEffect, useRef } from 'react'

const SORO_EMBED_SRC = 'https://app.trysoro.com/api/embed/bac0a322-ce68-43a1-8f9f-817a77b51810'

export default function SoroBlog() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let dynamicScript: HTMLScriptElement | null = null
    let cancelled = false

    const injectScript = () => {
      if (cancelled || container.querySelector('.soro-blog') || dynamicScript) {
        return
      }
      dynamicScript = document.createElement('script')
      dynamicScript.src = SORO_EMBED_SRC
      dynamicScript.defer = true
      dynamicScript.dataset.soroDynamic = 'true'
      document.body.appendChild(dynamicScript)
    }

    if (document.readyState === 'complete') {
      injectScript()
    } else {
      window.addEventListener('load', injectScript, { once: true })
    }

    return () => {
      cancelled = true
      window.removeEventListener('load', injectScript)
      if (dynamicScript && dynamicScript.parentNode) {
        dynamicScript.parentNode.removeChild(dynamicScript)
      }
      container.innerHTML = ''
    }
  }, [])

  return <div id="soro-blog" ref={containerRef} className="w-full min-h-[240px]" />
}

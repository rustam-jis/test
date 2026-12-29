import { useEffect, useRef } from 'react'
import { cx } from '../../lib/cx'
import s from './GovAiOrb.module.css'

const TILT = 0.35
/** Radians a second: one slow turn, about three times faster while GovAI works. */
const SPEED = { calm: 0.4, busy: 1.4 }

/** Points spread evenly over a sphere of radius 1. */
function sphere(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count
    const ring = Math.sqrt(1 - y * y)
    const angle = i * Math.PI * (3 - Math.sqrt(5))
    return { x: ring * Math.cos(angle), y, z: ring * Math.sin(angle) }
  })
}

/**
 * Kit `GovAI / orb` — the assistant's avatar, a turning ball of dots as on my.gov.az: 84 dots, 220 on the large one.
 * `contrast`: white, on a brand button. `busy`: turns faster. Stands still with reduced motion and while off screen.
 */
export function GovAiOrb({ size, contrast, busy, className }: { size: number; contrast?: boolean; busy?: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const speed = useRef(SPEED.calm)
  speed.current = busy ? SPEED.busy : SPEED.calm

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    const large = size > 56
    const dots = sphere(large ? 220 : 84)
    const dotRadius = size * (large ? 0.013 : 0.03)
    const radius = size / 2 - dotRadius - 0.5
    const scale = Math.max(2, window.devicePixelRatio || 1)
    canvas.width = canvas.height = size * scale
    context.fillStyle = getComputedStyle(canvas).color

    const draw = (turn: number) => {
      context.setTransform(scale, 0, 0, scale, size / 2 * scale, size / 2 * scale)
      context.clearRect(-size / 2, -size / 2, size, size)
      for (const dot of dots) {
        const x = dot.x * Math.cos(turn) + dot.z * Math.sin(turn)
        const depth = dot.z * Math.cos(turn) - dot.x * Math.sin(turn)
        const y = dot.y * Math.cos(TILT) - depth * Math.sin(TILT)
        const near = (depth * Math.cos(TILT) + dot.y * Math.sin(TILT) + 1) / 2
        context.globalAlpha = 0.3 + 0.7 * near
        context.beginPath()
        context.arc(x * radius, y * radius, dotRadius * (0.7 + 0.3 * near), 0, Math.PI * 2)
        context.fill()
      }
    }

    let turn = 0.6
    draw(turn)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let last = 0
    const step = (now: number) => {
      if (last) turn += (Math.min(now - last, 100) / 1000) * speed.current
      last = now
      draw(turn)
      frame = requestAnimationFrame(step)
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      last = 0
      if (entry.isIntersecting) frame = requestAnimationFrame(step)
    })
    observer.observe(canvas)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [size, contrast])

  return <canvas ref={ref} aria-hidden="true" className={cx(s.orb, contrast && s.contrast, className)} style={{ width: size, height: size }} />
}

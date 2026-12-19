"use client";

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useReducedMotion } from 'motion/react'
import { OriginButton } from '@/components/ui/origin-button'
import { clamp, mod, shortestOffset, drumPosition } from '@/lib/interaction-math'
import { cn } from '@/lib/utils'

export type DrumItem = { src: string; alt: string; title: string; caption?: string; href?: string; position?: string }
type Props = { items: DrumItem[]; spacing?: number; className?: string }
type Layer = { img: HTMLImageElement; role: 'free' | 'base' | 'leave' | 'grow' | 'full'; item: number; anim: Animation | null; order: number }

export function WordDrum({ items, spacing = 20, className }: Props) {
  const scrollHost = useRef<HTMLDivElement>(null)
  const host = useRef<HTMLElement>(null)
  const drum = useRef<HTMLDivElement>(null)
  const layerEls = useRef<(HTMLImageElement | null)[]>([])
  const list = useRef(items)
  const settings = useRef(spacing)
  const nav = useRef({ step: (_direction: number) => {}, to: (_index: number) => {} })
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const n = items.length
  useEffect(() => { list.current = items; settings.current = clamp(spacing, 5, 60) }, [items, spacing])

  useEffect(() => {
    if (!n || !host.current || !drum.current || !scrollHost.current) return
    const el = host.current
    const box = drum.current
    const scrollArea = scrollHost.current
    let pos = 0, target = 0, crossed = 0, shown = 0, sequence = 0
    let raf = 0, lastTime = performance.now()
    let onScreen = false, running = false, held = false, disposed = false
    let fontSize = 16
    setActive(0)
    const layers: Layer[] = layerEls.current.filter((img): img is HTMLImageElement => !!img).map(img => ({ img, role: 'free', item: -1, anim: null, order: 0 }))

    const release = (layer: Layer) => {
      layer.anim?.cancel()
      layer.anim = null
      layer.role = 'free'
      layer.img.style.visibility = 'hidden'
      layer.img.style.transform = ''
      layer.img.style.boxShadow = ''
    }
    const take = (index: number) => {
      const layer = layers.find(l => l.role === 'free') ?? layers.filter(l => l.role === 'leave').sort((a, b) => a.order - b.order)[0] ?? layers[0]
      release(layer)
      layer.item = index
      layer.img.src = list.current[index].src
      layer.img.style.objectPosition = list.current[index].position ?? 'center'
      layer.img.style.visibility = 'visible'
      layer.order = ++sequence
      return layer
    }
    const first = take(0)
    first.role = 'base'
    first.img.style.zIndex = '1'
    list.current.forEach(item => { const img = new Image(); img.src = item.src; img.decode().catch(() => {}) })

    const settleBase = () => {
      if (layers.some(l => l.role === 'grow')) return
      const full = layers.filter(l => l.role === 'base' || l.role === 'full').sort((a, b) => b.order - a.order)
      if (!full.length) return
      full.slice(1).forEach(release)
      full[0].role = 'base'
      full[0].img.style.zIndex = '1'
    }
    const shrink = (layer: Layer) => {
      const transform = getComputedStyle(layer.img).transform
      const from = transform === 'none' ? 1 : new DOMMatrixReadOnly(transform).a
      layer.anim?.cancel()
      layer.role = 'leave'
      layer.img.style.zIndex = String(1000000 - ++sequence)
      layer.img.style.boxShadow = '0 24px 50px -24px #0009'
      const anim = layer.img.animate({ transform: [`scale(${from})`, 'scale(0)'] }, { duration: 800 * Math.max(0.35, from), easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' })
      layer.anim = anim
      anim.onfinish = () => { if (layer.anim === anim) release(layer) }
      const leaving = layers.filter(l => l.role === 'leave').sort((a, b) => a.order - b.order)
      leaving.slice(0, Math.max(0, leaving.length - 6)).forEach(release)
    }
    const photo = (index: number, direction: number) => {
      const next = mod(index, n)
      if (reduced) {
        layers.forEach(release)
        const layer = take(next); layer.role = 'base'; layer.img.style.zIndex = '1'
      } else if (direction > 0) {
        layers.filter(l => ['base', 'full', 'grow'].includes(l.role)).sort((a, b) => b.order - a.order).forEach(shrink)
        const layer = take(next)
        layer.role = 'base'; layer.img.style.zIndex = '1'
        const anim = layer.img.animate({ transform: ['scale(1.1)', 'scale(1)'] }, { duration: 800, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' })
        layer.anim = anim
        anim.onfinish = () => { if (layer.anim === anim) { anim.cancel(); layer.anim = null } }
      } else {
        const layer = take(next)
        layer.role = 'grow'; layer.img.style.zIndex = String(2000000 + sequence)
        const anim = layer.img.animate({ transform: ['scale(0)', 'scale(1)'] }, { duration: 800, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' })
        layer.anim = anim
        anim.onfinish = () => {
          if (layer.anim !== anim) return
          anim.cancel(); layer.anim = null; layer.role = 'full'; settleBase()
        }
        const growing = layers.filter(l => l.role === 'grow').sort((a, b) => a.order - b.order)
        if (growing.length > 4) {
          const oldest = growing[0]
          oldest.anim?.cancel(); oldest.anim = null; oldest.role = 'full'; oldest.img.style.transform = ''
          layers.filter(l => ['base', 'full'].includes(l.role) && l.order < oldest.order).forEach(release)
        }
      }
    }
    const draw = () => {
      const step = settings.current
      const radius = fontSize * 1.18 / (step * Math.PI / 180)
      Array.from(box.children).forEach((node, index) => {
        const title = node as HTMLElement
        const angle = shortestOffset(index, pos, n) * step
        const distance = Math.abs(angle)
        title.style.visibility = distance > 95 ? 'hidden' : ''
        title.style.transform = reduced ? 'translateY(-50%)' : `translateY(-50%) translateZ(${-radius}px) rotateX(${-angle}deg) translateZ(${radius}px)`
        title.style.opacity = reduced ? (index === mod(Math.round(pos), n) ? '1' : '0') : String(Math.cos(Math.min(distance, 90) * Math.PI / 180) ** 1.6 * (distance < step / 2 ? 1 : 0.5))
        title.style.filter = reduced || distance < 1 ? '' : `blur(${Math.min(6, distance * 0.1)}px)`
        title.style.pointerEvents = distance < step / 2 ? 'auto' : 'none'
      })
      const at = Math.round(pos)
      while (crossed < at) photo(++crossed, 1)
      while (crossed > at) photo(--crossed, -1)
      const current = mod(crossed, n)
      if (current !== shown) { shown = current; setActive(current) }
    }
    function tick() {
      if (disposed) return
      const now = performance.now(), dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      pos += (target - pos) * (reduced ? 1 : 1 - Math.exp(-dt * (held ? 24 : 10)))
      const done = Math.abs(target - pos) < 0.0005
      if (done) pos = target
      draw()
      if (done || !onScreen) { running = false; return }
      raf = requestAnimationFrame(tick)
    }
    const wake = () => {
      if (running || !onScreen || disposed) return
      running = true; lastTime = performance.now(); raf = requestAnimationFrame(tick)
    }
    const followScroll = () => {
      if (reduced || n < 2) return
      const distance = scrollArea.offsetHeight - el.offsetHeight
      target = drumPosition(-scrollArea.getBoundingClientRect().top, distance, n)
      if (!onScreen) { pos = target; draw() }
      wake()
    }
    const goTo = (position: number, behavior: ScrollBehavior = 'smooth') => {
      const next = clamp(position, 0, n - 1)
      if (reduced || n < 2) { target = next; wake(); return }
      const start = scrollY + scrollArea.getBoundingClientRect().top
      const distance = scrollArea.offsetHeight - el.offsetHeight
      window.scrollTo({ top: start + next / (n - 1) * distance, behavior })
    }
    nav.current = {
      step: direction => goTo(Math.round(target) + direction),
      to: index => goTo(index),
    }
    let hand: { x: number; y: number; from: number; id: number; last: number; time: number; velocity: number } | null = null
    const down = (event: PointerEvent) => {
      if (event.button !== 0 || (event.target as Element).closest('button,a')) return
      hand = { x: event.clientX, y: event.clientY, from: target, id: event.pointerId, last: 0, time: performance.now(), velocity: 0 }
    }
    const move = (event: PointerEvent) => {
      if (!hand || event.pointerId !== hand.id) return
      const dx = hand.x - event.clientX, dy = hand.y - event.clientY
      if (!held && (Math.abs(dx) < 6 || Math.abs(dy) > Math.abs(dx))) return
      if (!held) { held = true; el.setPointerCapture(event.pointerId) }
      const now = performance.now()
      hand.velocity = (dx - hand.last) / Math.max(1, now - hand.time)
      hand.last = dx; hand.time = now
      goTo(reduced ? Math.round(hand.from + dx / 230) : hand.from + dx / 230, 'instant')
    }
    const up = (event: PointerEvent) => {
      if (!hand || event.pointerId !== hand.id) return
      if (held) {
        const throwDistance = event.type !== 'pointercancel' && performance.now() - hand.time < 120 ? clamp(hand.velocity * 200 / 230, -3, 3) : 0
        held = false; goTo(Math.round(target + throwDistance))
      }
      hand = null
    }
    const key = (event: KeyboardEvent) => {
      if (event.target !== el) return
      const direction = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(event.key) ? -1 : 0
      if (!direction) return
      if ((event.key === 'ArrowDown' && target >= n - 1) || (event.key === 'ArrowUp' && target <= 0)) return
      event.preventDefault(); nav.current.step(direction)
    }
    const measure = () => { fontSize = parseFloat(getComputedStyle(box).fontSize) || 16; followScroll(); draw() }
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; wake() })
    const resize = new ResizeObserver(measure)
    observer.observe(el); resize.observe(el); measure()
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
    window.addEventListener('scroll', followScroll, { passive: true }); el.addEventListener('keydown', key)
    return () => {
      disposed = true; cancelAnimationFrame(raf)
      observer.disconnect(); resize.disconnect(); layers.forEach(release)
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up)
      window.removeEventListener('scroll', followScroll); el.removeEventListener('keydown', key)
      nav.current = { step: () => {}, to: () => {} }
    }
  }, [n, reduced])

  const item = items[active] ?? items[0]
  if (!item) return null
  return <div ref={scrollHost} className={cn('word-drum-scroll', (reduced || n < 2) && 'drum-static')} style={{ '--drum-steps': Math.max(0, n - 1) } as CSSProperties}><section ref={host} tabIndex={0} aria-roledescription="carousel" aria-label="Training programs. Scroll down to browse all programs and continue, or use the arrow controls." className={cn('word-drum', className)}>
    <div className="drum-photos" aria-hidden="true">
      {Array.from({ length: 14 }, (_, index) => <img key={index} ref={node => { layerEls.current[index] = node }} src={index === 0 ? items[0].src : undefined} alt="" draggable={false} style={{ visibility: index ? 'hidden' : 'visible', zIndex: 1 }} />)}
    </div>
    <span role="img" aria-label={item.alt} className="sr-only" />
    <div className="drum-shade" aria-hidden="true" />
    <div className="drum-top"><h3>FIND YOUR WAY TO STRONG.</h3><p>SWIPE HORIZONTALLY · SCROLL · USE ARROWS</p></div>
    <div className="drum-hairlines" aria-hidden="true" />
    <div className="drum-perspective"><div ref={drum} className="drum-titles" aria-hidden="true">
      {items.map((entry, index) => <div className="drum-title" key={entry.title}><OriginButton tabIndex={-1} className="drum-title-button" onClick={() => nav.current.to(index)}>{entry.title}</OriginButton></div>)}
    </div></div>
    <div className="drum-caption" aria-live="polite" aria-atomic="true"><span className="sr-only">{active + 1} of {n}: {item.title}. </span><p key={active}>{item.caption}</p><OriginButton className="button drum-enquiry" href={item.href} target="_blank" rel="noopener noreferrer">LET’S TALK <span>↗</span></OriginButton></div>
    <div className="drum-bottom"><a className="drum-exit" href="#after-programs">KEEP EXPLORING ↓</a><div className="drum-controls"><span className="drum-count" aria-hidden="true">{String(active + 1).padStart(2, '0')} <span>/ {String(n).padStart(2, '0')}</span></span><div className="drum-indicators">{items.map((entry, index) => <OriginButton key={entry.title} className="drum-indicator" aria-label={`Show ${entry.title}`} aria-current={active === index ? 'true' : undefined} onClick={() => nav.current.to(index)}><span className="drum-bar" /></OriginButton>)}</div><div className="drum-arrows"><OriginButton aria-label="Previous program" onClick={() => nav.current.step(-1)} className="drum-arrow">←</OriginButton><OriginButton aria-label="Next program" onClick={() => nav.current.step(1)} className="drum-arrow">→</OriginButton></div></div></div>
  </section></div>
}

export default WordDrum

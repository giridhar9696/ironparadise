"use client";

import { motion, useReducedMotion } from 'motion/react'
import { forwardRef, useCallback, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { getCoverDiameter } from '@/lib/interaction-math'

export type OriginButtonProps = Omit<HTMLAttributes<HTMLElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onAnimationEnd'> & {
  children?: ReactNode
  href?: string
  target?: string
  rel?: string
  disabled?: boolean
  loading?: boolean
  type?: 'button' | 'submit' | 'reset'
}

// Links keep native navigation, while buttons keep native keyboard activation.
export const OriginButton = forwardRef<HTMLElement, OriginButtonProps>(function OriginButton({
  children, className, href, target, rel, disabled = false, loading = false, type = 'button',
  onBlur, onFocus, onKeyDown, onKeyUp, onPointerCancel, onPointerDown, onPointerEnter, onPointerLeave, onPointerUp,
  ...props
}, forwardedRef) {
  const element = useRef<HTMLElement | null>(null)
  const reduced = useReducedMotion()
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [origin, setOrigin] = useState({ x: 0, y: 0 })
  const [diameter, setDiameter] = useState(0)
  const isDisabled = disabled || loading
  const filled = !isDisabled && (hovered || pressed)

  const measure = useCallback((x?: number, y?: number) => {
    const rect = element.current?.getBoundingClientRect()
    if (!rect) return
    const point = { x: x ?? rect.width / 2, y: y ?? rect.height / 2 }
    setOrigin(point)
    setDiameter(getCoverDiameter(rect.width, rect.height, point.x, point.y))
  }, [])

  useLayoutEffect(() => {
    const node = element.current
    if (!node || !filled) return
    const update = () => {
      const rect = node.getBoundingClientRect()
      setDiameter(getCoverDiameter(rect.width, rect.height, origin.x, origin.y))
    }
    const observer = new ResizeObserver(update)
    observer.observe(node)
    return () => observer.disconnect()
  }, [filled, origin.x, origin.y])

  const content = <>
    <motion.span aria-hidden="true" className="origin-fill" initial={false}
      animate={{ scale: filled && diameter ? 1 : 0 }}
      style={{ width: diameter, height: diameter, left: origin.x, top: origin.y }}
      transition={{ duration: reduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }} />
    <span className="origin-content">{children}</span>
  </>

  const shared = {
    ...props,
    ref: (node: HTMLElement | null) => {
      element.current = node
      if (typeof forwardedRef === 'function') forwardedRef(node)
      else if (forwardedRef) forwardedRef.current = node
    },
    className: cn('origin-button', className),
    'data-filled': filled ? 'true' : 'false',
    'data-pressed': pressed ? 'true' : 'false',
    'aria-busy': loading || undefined,
    whileTap: isDisabled || reduced ? undefined : { scale: 0.985 },
    onBlur: (event: React.FocusEvent<HTMLElement>) => { onBlur?.(event); setPressed(false); setHovered(false) },
    onFocus: (event: React.FocusEvent<HTMLElement>) => {
      onFocus?.(event)
      if (!isDisabled && !event.defaultPrevented && event.currentTarget.matches(':focus-visible')) { measure(); setHovered(true) }
    },
    onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
      onKeyDown?.(event)
      if (!isDisabled && !event.defaultPrevented && !event.repeat && [' ', 'Enter'].includes(event.key)) { measure(); setPressed(true) }
    },
    onKeyUp: (event: React.KeyboardEvent<HTMLElement>) => { onKeyUp?.(event); setPressed(false) },
    onPointerEnter: (event: React.PointerEvent<HTMLElement>) => {
      onPointerEnter?.(event)
      if (isDisabled || event.defaultPrevented || event.pointerType === 'touch') return
      const rect = event.currentTarget.getBoundingClientRect()
      measure(event.clientX - rect.left, event.clientY - rect.top); setHovered(true)
    },
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      onPointerDown?.(event)
      if (isDisabled || event.defaultPrevented || event.button !== 0) return
      const rect = event.currentTarget.getBoundingClientRect()
      measure(event.clientX - rect.left, event.clientY - rect.top); setPressed(true)
    },
    onPointerUp: (event: React.PointerEvent<HTMLElement>) => { onPointerUp?.(event); setPressed(false) },
    onPointerCancel: (event: React.PointerEvent<HTMLElement>) => { onPointerCancel?.(event); setPressed(false); setHovered(false) },
    onPointerLeave: (event: React.PointerEvent<HTMLElement>) => { onPointerLeave?.(event); setHovered(false); setPressed(false) },
  }

  if (href) return <motion.a {...shared} href={isDisabled ? undefined : href} target={target} rel={rel} aria-disabled={isDisabled || undefined} tabIndex={isDisabled ? -1 : props.tabIndex}>{content}</motion.a>
  return <motion.button {...shared} type={type} disabled={isDisabled}>{content}</motion.button>
})

export default OriginButton

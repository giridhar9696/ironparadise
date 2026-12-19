"use client";

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

export type Testimonial = { name: string; handle: string; review: string; initials: string }
type Props = { testimonials: Testimonial[]; paused?: boolean }

function Card({ testimonial }: { testimonial: Testimonial }) {
  return <article className="testimonial-card"><span className="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</span><blockquote>{testimonial.review}</blockquote><div className="testimonial-person"><span className="testimonial-avatar" aria-hidden="true">{testimonial.initials}</span><div><h3>{testimonial.name}</h3><p>{testimonial.handle}</p></div><span className="google-letter" aria-hidden="true">G</span></div></article>
}

export default function KineticTestimonial({ testimonials, paused = false }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!host.current) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(host.current)
    return () => observer.disconnect()
  }, [])

  return <div ref={host} className={`kinetic-testimonials ${reduced ? 'is-reduced' : ''}`} data-paused={paused || !visible ? 'true' : 'false'}>
    <div className={reduced ? 'static-testimonials' : 'sr-only'}>{testimonials.map(testimonial => <Card key={testimonial.name} testimonial={testimonial} />)}</div>
    {!reduced && <div className="marquee-columns" aria-hidden="true">{Array.from({ length: 5 }, (_, column) => {
      const ordered = testimonials.map((_, index) => testimonials[(index + column) % testimonials.length])
      return <div className="marquee-column" key={column}><div className={`marquee-track ${column % 2 ? 'marquee-down' : 'marquee-up'}`} style={{ animationDuration: `${48 + column * 5}s` }}>{[0, 1].map(copy => <div className="marquee-set" key={copy}>{ordered.map(testimonial => <Card key={testimonial.name} testimonial={testimonial} />)}</div>)}</div></div>
    })}</div>}
  </div>
}

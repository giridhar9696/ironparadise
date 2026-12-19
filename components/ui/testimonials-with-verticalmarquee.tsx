"use client";

import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import KineticTestimonial, { type Testimonial } from '@/components/ui/testimonials-with-verticalmarquee-utils/kinetic-testimonials'
import { OriginButton } from '@/components/ui/origin-button'

export default function TestimonialsVerticalMarquee({ testimonials, sourceUrl }: { testimonials: Testimonial[]; sourceUrl: string }) {
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const titleWords = ['GOOD ENERGY.', 'GREAT COMPANY.']
  return <section className="community testimonials-section" aria-labelledby="reviews-heading">
    <div className="wrap testimonials-heading">
      <div><h2 id="reviews-heading">{titleWords.map((word, index) => <motion.span key={word} initial={reduced ? false : { opacity: 0, filter: 'blur(6px)', y: 12 }} whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.12 }}>{word}</motion.span>)}</h2><p>Real words from the people who train here.</p></div>
      <div className="testimonials-summary"><a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="review-link"><strong>4.9</strong><span><span className="review-stars">★★★★★</span><br />32 reviews on Google ↗</span></a>{!reduced && <OriginButton className="marquee-pause" aria-pressed={paused} onClick={() => setPaused(!paused)} aria-label={paused ? 'Play review animation' : 'Pause review animation'}>{paused ? '▶ PLAY' : 'Ⅱ PAUSE'}</OriginButton>}</div>
    </div>
    <KineticTestimonial testimonials={testimonials} paused={paused} />
    <div className="wrap testimonials-footer"><p>Excerpts from Google Maps reviews. Original wording retained.</p><OriginButton className="text-link" href={sourceUrl} target="_blank" rel="noopener noreferrer">READ THE GOOGLE REVIEWS <span>↗</span></OriginButton></div>
  </section>
}

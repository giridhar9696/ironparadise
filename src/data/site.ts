export const enquiry = (topic = 'training at Iron Paradise') => `https://wa.me/917780270348?text=${encodeURIComponent(`Hi Iron Paradise! I'd like to know more about ${topic}.`)}`
export const maps = 'https://www.google.com/maps/place/?q=place_id:ChIJ8wPZxv9nOToRR1n2-8tlOhE'

export const programs = [
  { title: 'STRENGTH', src: '/images/hero.png', alt: 'Illustrative athlete preparing for strength training', caption: 'Build your foundation. Find your next personal best.', topic: 'strength training', position: '76% center' },
  { title: 'PERSONAL COACHING', src: '/images/training.png', alt: 'Illustrative trainer guiding a woman through a dumbbell exercise', caption: 'Your goals. Your pace. A coach in your corner.', topic: 'personal coaching', position: 'center' },
  { title: 'WOMEN’S FITNESS', src: '/images/women.png', alt: 'Illustrative Indian woman holding dumbbells in a gym', caption: 'A supportive space to feel stronger and more confident.', topic: 'women’s fitness', position: 'center 32%' },
  { title: 'YOUR FIRST REP', src: '/images/beginners.png', alt: 'Illustrative beginner learning an exercise with a coach', caption: 'Start where you are. We’ll help you take the next step.', topic: 'beginner fitness', position: 'center' },
  { title: 'TRANSFORMATION', src: '/images/conditioning.png', alt: 'Illustrative woman training with battle ropes', caption: 'Build lasting habits. Work toward your strongest self.', topic: 'body transformation', position: 'center' },
]

export const plans = [
  { name: 'Monthly', price: '1,499', period: '/ month', saving: 'A fresh start, on your terms', features: ['Full gym access', 'General trainer guidance', 'Strength & cardio equipment', 'A welcoming fitness community'] },
  { name: 'Quarterly', price: '3,999', period: '/ 3 months', saving: 'Build a habit. Keep your momentum.', features: ['Everything in Monthly', 'Initial fitness assessment', 'A structured training introduction', 'Progress check-in every month'] },
  { name: 'Annual', price: '12,999', period: '/ year', saving: 'Make this your year of strength', features: ['Everything in Quarterly', 'A full year of gym access', 'Ongoing progress check-ins', 'Long-term training consistency'] },
]

export const faqs = [
  { q: 'I’ve never been to a gym. Can I join?', a: 'Absolutely. Everyone starts somewhere. Our trainers will introduce you to the equipment and help you build confidence with the basics. Message us before your visit so we can help you get started.' },
  { q: 'Is Iron Paradise suitable for women?', a: 'Yes. Women are welcome across our training programs. We focus on respectful coaching, a supportive atmosphere, and helping you train at a pace that feels right for you.' },
  { q: 'Do you offer personal training?', a: 'Yes. Personal coaching can be tailored to your experience and goals. It is priced separately from the demo memberships shown here. Contact us on WhatsApp to discuss availability and pricing.' },
  { q: 'Can I visit before choosing a membership?', a: 'Of course. Send us a message on WhatsApp to arrange a gym visit, meet the team, and ask about the right membership for you. Trial availability and charges can be confirmed with the team.' },
]

// Verbatim excerpts verified against the user's exact Google Maps listing, 19 December 2026.
export const testimonials = [
  { name: 'VR Raju', handle: 'Google review · 5 stars', review: 'Exceptional service, top-quality equipment, spacious training zones, and a motivating atmosphere.', initials: 'VR' },
  { name: 'Karthik Killampalli', handle: 'Google review · 5 stars', review: 'Near by gym excellent equapment and excellent gym performance thanks to gym management', initials: 'KK' },
  { name: 'Pradeep Nettimi', handle: 'Google review · 5 stars', review: 'Good guidance from the iron paradise team ,keep up the work buddies', initials: 'PN' },
  { name: 'Vasu Sana', handle: 'Google review · 5 stars', review: 'The atmosphere is motivating, the equipment is well-maintained, and the overall environment is clean and welcoming.', initials: 'VS' },
  { name: 'Satya N', handle: 'Google review · 5 stars', review: 'The equipment is modern, well-maintained, and offers everything needed for both strength training and cardio workouts.', initials: 'SN' },
]

import { useEffect, useState } from 'react'
import barberBg3 from '../assets/images/Moody Modern Barber Shop Portrait.png'
import barberBg2 from '../assets/images/Barbershop Portrait with Neon Style.png'
import barberBg1 from '../assets/images/Modern Barbershop Hero Interior.png'

interface Slide {
  src: string
  eyebrow: string
  title: string
}

const slides: Slide[] = [
  { src: barberBg1, eyebrow: 'Est. 2026', title: 'Sharp cuts. Clean fades.' },
  { src: barberBg2, eyebrow: 'Hot Towel Shave', title: 'Old school, done right.' },
  { src: barberBg3, eyebrow: 'Book Ahead', title: 'Your chair is waiting.' },
]

const SLIDE_DURATION = 5000

export default function AuthCarousel() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIndex(prev => (prev + 1) % slides.length)
    }, SLIDE_DURATION)

    return () => clearTimeout(timer)
  }, [index])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.src}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 p-12 pb-20">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">
              {slide.eyebrow}
            </p>
            <p className="mt-2 font-display text-4xl font-bold text-white">
              {slide.title}
            </p>
          </div>
        </div>
      ))}

      <div className="absolute bottom-8 left-12 z-10 flex gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={`h-1 cursor-pointer transition-all duration-300 ${
              i === index ? 'w-8 bg-gold' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
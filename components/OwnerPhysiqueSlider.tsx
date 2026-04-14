'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const slides = [
  {
    src: '/one.webp',
    caption: 'Front Pose',
  },
  {
    src: '/two.webp',
    caption: 'Back Double Bicep',
  },
  {
    src: '/three.webp',
    caption: 'Side Chest',
  },
  {
    src: '/four.webp',
    caption: 'Competition Ready',
  },
    {
    src: '/five.webp',
    caption: 'Competition Ready',
  },
    {
    src: '/six.webp',
    caption: 'Competition Ready',
  },
];

export default function OwnerPhysiqueSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative w-full max-w-2xl mx-auto h-[500px] rounded-xl overflow-hidden">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.caption}
              fill
              className="object-cover object-top"
            />
            <div className="absolute bottom-0 inset-x-0 bg-black/50 py-3 text-center">
              <span className="text-white font-semibold text-lg">{slide.caption}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === current ? 'bg-accent scale-125' : 'bg-muted-foreground/40'
            }`}
          />
        ))}
      </div>

      <div className="flex gap-4 flex-wrap justify-center">
        {slides.map((slide, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`relative w-24 h-28 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
              idx === current ? 'border-accent scale-105' : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <Image src={slide.src} alt={slide.caption} fill className="object-cover object-top" />
          </button>
        ))}
      </div>
    </div>
  );
}
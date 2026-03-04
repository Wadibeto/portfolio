"use client"

import { useEffect, useState } from "react"

interface Petal {
  id: number
  left: number
  size: number
  duration: number
  delay: number
  rotation: number
}

export function FallingPetals() {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    const generatePetals = () => {
      const newPetals: Petal[] = Array.from({ length: 9 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 8 + 4,
        duration: Math.random() * 15 + 10,
        delay: Math.random() * 20,
        rotation: Math.random() * 360,
      }))
      setPetals(newPetals)
    }
    generatePetals()
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.left}%`,
            top: "-20px",
            animation: `petalFall ${petal.duration}s linear ${petal.delay}s infinite`,
          }}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.5}
            viewBox="0 0 10 15"
            fill="none"
            style={{ transform: `rotate(${petal.rotation}deg)` }}
          >
            {/* Stylized petal shape */}
            <path
              d="M5 0 Q8 4 7 8 Q5 12 5 15 Q5 12 3 8 Q2 4 5 0Z"
              fill="#d4cfc4"
              opacity="0.1"
            />
            <path
              d="M5 2 Q6 5 5.5 8 Q5 11 5 13"
              stroke="#d4cfc4"
              strokeWidth="0.3"
              opacity="0.15"
              fill="none"
            />
          </svg>
        </div>
      ))}
    </div>
  )
}

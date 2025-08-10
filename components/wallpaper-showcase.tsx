"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Download, Heart, ExternalLink } from 'lucide-react'
import { Button } from "@/components/ui/button"

const wallpapers = [
  {
    id: 1,
    title: "Ethereal Gradient",
    category: "Abstract",
    resolution: "4K",
    downloads: "12.5K",
    image: "/ethereal-purple-gradient-wallpaper.png"
  },
  {
    id: 2,
    title: "Mountain Serenity",
    category: "Nature",
    resolution: "5K",
    downloads: "8.2K",
    image: "/serene-mountain-landscape.png"
  },
  {
    id: 3,
    title: "Neon Cityscape",
    category: "Urban",
    resolution: "4K",
    downloads: "15.7K",
    image: "/neon-cyberpunk-city-wallpaper.png"
  },
  {
    id: 4,
    title: "Cosmic Dreams",
    category: "Space",
    resolution: "6K",
    downloads: "9.8K",
    image: "/cosmic-space-nebula-wallpaper.png"
  },
  {
    id: 5,
    title: "Minimal Waves",
    category: "Minimal",
    resolution: "4K",
    downloads: "11.3K",
    image: "/minimal-wave-wallpaper.png"
  },
  {
    id: 6,
    title: "Forest Depths",
    category: "Nature",
    resolution: "5K",
    downloads: "7.9K",
    image: "/deep-forest-sunlight-wallpaper.png"
  }
]

export function WallpaperShowcase() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
            Premium
            <span className="block bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
              Collection
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Discover our handpicked selection of premium wallpapers, each crafted to elevate your digital experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wallpapers.map((wallpaper, index) => (
            <div
              key={wallpaper.id}
              className={`group transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredId(wallpaper.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative overflow-hidden rounded-2xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm hover:border-violet-500/50 transition-all duration-500">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={wallpaper.image || "/placeholder.svg"}
                    alt={wallpaper.title}
                    fill
                    className={`object-cover transition-all duration-700 ${
                      hoveredId === wallpaper.id ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  
                  {/* Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent transition-opacity duration-500 ${
                    hoveredId === wallpaper.id ? 'opacity-100' : 'opacity-0'
                  }`} />
                  
                  {/* Action buttons */}
                  <div className={`absolute top-4 right-4 flex gap-2 transition-all duration-500 ${
                    hoveredId === wallpaper.id ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                  }`}>
                    <Button size="sm" variant="secondary" className="bg-slate-800/80 backdrop-blur-sm hover:bg-slate-700">
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="secondary" className="bg-slate-800/80 backdrop-blur-sm hover:bg-slate-700">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Download button */}
                  <div className={`absolute bottom-4 left-4 right-4 transition-all duration-500 ${
                    hoveredId === wallpaper.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  }`}>
                    <Button className="w-full bg-violet-600 hover:bg-violet-700 text-white">
                      <Download className="w-4 h-4 mr-2" />
                      Download {wallpaper.resolution}
                    </Button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-violet-400 bg-violet-400/10 px-2 py-1 rounded-full">
                      {wallpaper.category}
                    </span>
                    <span className="text-xs text-slate-500">{wallpaper.downloads} downloads</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{wallpaper.title}</h3>
                  <p className="text-slate-400 text-sm">{wallpaper.resolution} • Premium Quality</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-3 text-lg">
            View All Wallpapers
          </Button>
        </div>
      </div>
    </section>
  )
}

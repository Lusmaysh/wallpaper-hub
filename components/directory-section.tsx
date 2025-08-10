"use client"

import { useState, useEffect, useRef } from "react"
import { ExternalLink, Star, Users, ImageIcon } from 'lucide-react'
import { Button } from "@/components/ui/button"

const directories = [
  {
    id: 1,
    name: "Unsplash",
    description: "Beautiful, free images and photos that you can download and use for any project.",
    category: "Photography",
    rating: 4.9,
    users: "2M+",
    wallpapers: "3M+",
    url: "https://unsplash.com",
    featured: true
  },
  {
    id: 2,
    name: "Wallhaven",
    description: "High-quality wallpapers with advanced filtering and community-driven content.",
    category: "Community",
    rating: 4.8,
    users: "500K+",
    wallpapers: "1.2M+",
    url: "https://wallhaven.cc",
    featured: true
  },
  {
    id: 3,
    name: "Pexels",
    description: "Free stock photos, royalty free images & videos shared by creators.",
    category: "Stock Photos",
    rating: 4.7,
    users: "1.5M+",
    wallpapers: "2.8M+",
    url: "https://pexels.com",
    featured: false
  },
  {
    id: 4,
    name: "InterfaceLIFT",
    description: "High resolution desktop wallpapers for widescreen, fullscreen, and mobile.",
    category: "High-Res",
    rating: 4.6,
    users: "300K+",
    wallpapers: "50K+",
    url: "https://interfacelift.com",
    featured: false
  },
  {
    id: 5,
    name: "WallpaperAccess",
    description: "Free HD wallpapers and background images for desktop and mobile devices.",
    category: "General",
    rating: 4.5,
    users: "800K+",
    wallpapers: "900K+",
    url: "https://wallpaperaccess.com",
    featured: false
  },
  {
    id: 6,
    name: "Zedge",
    description: "Personalize your phone with wallpapers, ringtones, and notification sounds.",
    category: "Mobile",
    rating: 4.4,
    users: "1.2M+",
    wallpapers: "2M+",
    url: "https://zedge.net",
    featured: false
  }
]

export function DirectorySection() {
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
    <section ref={sectionRef} className="py-32 px-6 bg-slate-900 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
            Curated
            <span className="block bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
              Directory
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Discover the best wallpaper resources across the web, carefully selected and reviewed by our team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {directories.map((site, index) => (
            <div
              key={site.id}
              className={`group transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredId(site.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className={`relative h-full bg-slate-800/50 backdrop-blur-sm border rounded-2xl p-6 transition-all duration-500 hover:bg-slate-800/70 ${
                site.featured 
                  ? 'border-violet-500/50 ring-1 ring-violet-500/20' 
                  : 'border-slate-700/50 hover:border-violet-500/30'
              }`}>
                {site.featured && (
                  <div className="absolute -top-3 left-6">
                    <span className="bg-gradient-to-r from-violet-500 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      FEATURED
                    </span>
                  </div>
                )}

                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{site.name}</h3>
                    <span className="text-xs font-medium text-violet-400 bg-violet-400/10 px-2 py-1 rounded-full">
                      {site.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-slate-300">{site.rating}</span>
                  </div>
                </div>

                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  {site.description}
                </p>

                <div className="flex items-center gap-4 mb-6 text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>{site.users}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ImageIcon className="w-3 h-3" />
                    <span>{site.wallpapers}</span>
                  </div>
                </div>

                <Button 
                  className={`w-full transition-all duration-300 ${
                    hoveredId === site.id ? 'bg-violet-600 hover:bg-violet-700' : 'bg-slate-700 hover:bg-slate-600'
                  } text-white`}
                  onClick={() => window.open(site.url, '_blank')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Visit Site
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-3 text-lg">
            Submit a Resource
          </Button>
        </div>
      </div>
    </section>
  )
}

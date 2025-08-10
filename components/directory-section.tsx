"use client";

import { useState, useEffect, useRef } from "react"
import { ExternalLink, Star, Users, ImageIcon } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { AddDirectoryForm } from "@/components/addDirectoryForm";



export function DirectorySection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [directories, setDirectories] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetch("/api/directories")
      .then(res => res.json())
      .then(data => setDirectories(data));
  }, []);
  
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
          <Button
            size="lg"
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-3 text-lg"
            onClick={() => setShowForm(prev => !prev)}
          >
            {showForm ? "Close Form" : "Submit a Resource"}
          </Button>
          {showForm && (
            <div className="max-w-xl mx-auto mt-8">
              <AddDirectoryForm onAdd={() => {
                fetch("/api/directories")
                  .then(res => res.json())
                  .then(data => setDirectories(data));
                setShowForm(false); // form tertutup setelah submit
              }} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

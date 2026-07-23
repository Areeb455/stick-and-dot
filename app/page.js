'use client'
import { useEffect, useState } from 'react'

export default function Home() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="bg-white relative">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-28 sm:pt-24 pb-16 px-6 relative">
        <div className="container mx-auto text-center relative z-10">
          {/* Logo Animation */}
          <div className="mt-6 sm:mt-10 mb-12 animate-fade-in-scale">
            <div className="relative inline-block">
              <div className="w-24 h-24 bg-gradient-to-br from-black to-gray-800 rounded-full mx-auto mb-8 shadow-2xl">
              </div>
              <div className="relative">
                <div className="w-96 max-w-full h-1.5 bg-gradient-to-r from-transparent via-black to-transparent mx-auto mb-3 decorative-line"></div>
                <div className="w-96 max-w-full h-0.5 bg-gradient-to-r from-transparent via-black/50 to-transparent mx-auto decorative-line" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black mb-6 tracking-tight gradient-text animate-fade-in-up">
            STICK & DOT
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-gray-600 italic mb-20 animate-fade-in-up stagger-1">
            Don't market, just mark!
          </p>
          
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="glass-dark p-10 rounded-2xl hover-lift animate-fade-in-up stagger-2">
              <p className="text-xl leading-relaxed">
                Stick & Dot is an <span className="font-bold">India-focused technology company</span> building digital and hardware products for real-world use. We combine thoughtful design with practical engineering and <span className="font-bold">AI/ML capabilities</span> to create solutions that are reliable, scalable and accessible.
              </p>
            </div>
            <div className="glass-dark p-10 rounded-2xl hover-lift animate-fade-in-up stagger-3">
              <p className="text-xl leading-relaxed">
                Our mission is to <span className="font-bold">bridge the gap</span> between advanced sensor technology and India's growing manufacturing sector. We are currently developing <span className="font-bold">affordable laser scanners</span> to put precision measurement in the hands of more Indian MSMEs (Micro, Small, and Medium Enterprises) and industrial businesses.
              </p>
            </div>
          </div>
          
          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-black/30 rounded-full flex justify-center">
              <div className="w-1.5 h-2 bg-black/30 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Cloud Support Section */}
      <section className="py-32 px-6 relative">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/20 to-transparent"></div>
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="decorative-dot"></div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black gradient-text">
                Why We Seek Google Cloud Support
              </h2>
              <div className="decorative-dot"></div>
            </div>
            
            <p className="text-xl leading-relaxed max-w-4xl mx-auto text-gray-700">
              As we scale Stick & Dot, the complexity of our hardware-integrated AI requires specialised infrastructure that only <span className="font-bold">Google Cloud</span> provides. We are applying for credit support to:
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: "💾",
                title: "Computational Cost of High-Density Data",
                desc: "Credits will offset the massive inference expenses of real-time sensor fusion requiring Gemini's 2M+ token context windows."
              },
              {
                icon: "⚡",
                title: "Gemini-Driven R&D Acceleration",
                desc: "Google Cloud credits support will allow us to iterate on Gemini 1.5 Pro and Flash models to refine scanning precision without massive early-stage R&D overhead."
              },
              {
                icon: "🏗️",
                title: "Infrastructure for Industrial Scale",
                desc: "Credits facilitate the deployment of Cloud Pub/Sub and BigQuery to process massive datasets that would otherwise be cost-prohibitive."
              },
              {
                icon: "🔐",
                title: "Hardware-to-Cloud Security at Scale",
                desc: "Support is vital for implementing Cloud KMS and IAM to meet the strict encryption requirements ensuring MSME spatial data remains private and client-controlled."
              },
              {
                icon: "🤖",
                title: "Edge AI Development Costs",
                desc: "We need credits to bridge the cloud-to-edge gap, optimising our high-performance ML models to run natively on Edge TPU and Coral hardware."
              },
              {
                icon: "⚙️",
                title: "Operational Automation & Logic",
                desc: "Credits will power the Cloud Run and Google Slides API backend required to provide automated, instant spatial reports to our users."
              },
              {
                icon: "🎤",
                title: "Hands-Free Interface Research",
                desc: "Support will enable the integration of the Google Assistant SDK providing an essential voice-control interface necessary for workers in complex environments."
              }
            ].map((item, index) => (
              <div 
                key={index}
                className={`glass-dark p-8 rounded-2xl hover-lift animate-fade-in-up stagger-${index % 6 + 1} group`}
              >
                <div className="text-5xl mb-5 transform group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 gradient-text">{item.title}</h3>
                <p className="text-gray-700 leading-relaxed text-lg">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-white via-gray-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="decorative-dot"></div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black gradient-text">
                The Team
              </h2>
              <div className="decorative-dot"></div>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the innovators behind Stick & Dot's revolutionary precision measurement solutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-10 mb-16">
            {[
              {
                name: "Yusuf Usmani",
                role: "Founder",
                desc: "Bringing 5+ years of expertise in business operations and growth strategy, he plays a pivotal role in building strategic partnerships, leading scalable initiatives and driving sustainable expansion across emerging markets.",
              },
              {
                name: "Sufiyan Jafri",
                role: "Chief Technology Officer (CTO)",
                desc: "Bringing 4+ years of expertise in product development and engineering systems, he leads technical development with expertise in laser scanning technologies, product testing and performance optimization.",
              },
              {
                name: "Arsh Emmanuel",
                role: "Architect, Urban Planner, and Design strategist",
                desc: "Architect and design strategist with experience in spatial planning and design research leading structured approaches to product development and real-world implementation.",
              },
              {
                name: "Vanshika Goyal",
                role: "Chief Content Officer (CCO)",
                desc: "Leads content strategy, pitch deck development and fundraising documentation managing investor-facing materials and structured submissions to support capital raise efforts.",
              }
            ].map((member, index) => (
              <div 
                key={index}
                className={`glass-dark p-10 rounded-2xl hover-lift text-center group animate-fade-in-up stagger-${index + 1}`}
              >
                <h3 className="text-2xl font-bold mb-2 gradient-text">{member.name}</h3>
                <p className="text-sm text-gray-600 mb-6 font-bold uppercase tracking-wide">{member.role}</p>
                <p className="text-gray-700 leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="glass-dark p-12 rounded-2xl text-center max-w-3xl mx-auto hover-lift animate-fade-in-up stagger-4">
            <div className="text-4xl mb-6">👥</div>
            <h3 className="text-3xl font-bold mb-6 gradient-text">Development Team</h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              A team of front-end developers and data specialists responsible for platform development, interface design and hardware integration.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

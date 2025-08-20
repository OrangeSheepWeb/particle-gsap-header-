import SimpleParticles from '@/components/SimpleParticles';
import AnimatedText from '@/components/AnimatedText';


export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Video Background */}
      <video 
        autoPlay 
        muted 
        loop 
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/background-video.mp4" type="video/mp4" />
        {/* Fallback gradient background if video fails to load */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
      </video>
      {/* Particles Background */}
      <SimpleParticles />
      

      
      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8 text-center">
        <div className="mb-8">
          <AnimatedText 
            text="Welcome to Next.js"
            className="text-6xl md:text-8xl font-bold text-white mb-4"
            delay={0.5}
          />
        </div>
        
        <div className="mb-8">
          <AnimatedText 
            text="with tsParticles & GSAP"
            className="text-2xl md:text-4xl text-purple-300 mb-8"
            delay={1.5}
          />
        </div>
        
        <div className="max-w-2xl mx-auto">
          <AnimatedText 
            text="This boilerplate includes TypeScript, Tailwind CSS, tsParticles for beautiful particle effects, and GSAP for smooth animations."
            className="text-lg text-gray-300 leading-relaxed"
            delay={2.5}
          />
        </div>
        
        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <button className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
            Get Started
          </button>
          <button className="px-8 py-3 border border-purple-400 text-purple-300 hover:bg-purple-400 hover:text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
            Learn More
          </button>
        </div>
      </div>
      
      {/* Footer */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-gray-400 text-sm">
        <AnimatedText 
          text="Built with ❤️ using Next.js, tsParticles & GSAP"
          delay={3.5}
        />
      </div>
    </div>
  );
}

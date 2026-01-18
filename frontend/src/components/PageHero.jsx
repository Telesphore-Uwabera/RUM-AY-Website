import React from 'react'

const PageHero = ({ 
  title, 
  subtitle, 
  backgroundImage = '/Bible.webp',
  icon: Icon,
  gradient = 'from-blue-900 via-blue-800 to-blue-900'
}) => {
  return (
    <div 
      className="relative overflow-hidden mb-8 shadow-xl"
      style={{
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: '-1rem',
        width: 'calc(100vw - 1rem)',
        maxWidth: 'none'
      }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={backgroundImage} 
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-85`}></div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/3 rounded-full blur-3xl"></div>
      </div>
      
      {/* Content */}
      <div className="relative px-6 py-12 sm:px-8 sm:py-16 md:px-12 md:py-20 text-center">
        {/* Icon */}
        {Icon && (
          <div className="flex justify-center mb-4 animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20 shadow-lg">
              <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
          </div>
        )}
        
        {/* Title */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 drop-shadow-lg animate-fade-in">
          {title}
        </h1>
        
        {/* Subtitle */}
        {subtitle && (
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed drop-shadow-md animate-fade-in-delay">
            {subtitle}
          </p>
        )}
        
        {/* Decorative Line */}
        <div className="flex justify-center mt-6">
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent rounded-full"></div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}

export default PageHero

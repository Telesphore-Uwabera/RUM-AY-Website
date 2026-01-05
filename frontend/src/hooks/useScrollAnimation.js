import { useEffect, useRef, useState } from 'react'

/**
 * Enhanced scroll animation hook with multiple animation types
 * @param {Object} options - Animation options
 * @param {string} options.type - Animation type: 'fadeUp', 'fadeDown', 'fadeLeft', 'fadeRight', 'scale', 'rotate', 'slide'
 * @param {number} options.delay - Delay in milliseconds
 * @param {number} options.duration - Duration in milliseconds
 * @param {number} options.threshold - Intersection threshold (0-1)
 * @param {number} options.distance - Distance to animate (px)
 * @param {boolean} options.once - Animate only once
 * @returns {[React.Ref, boolean]} - [ref, isVisible]
 */
export const useScrollAnimation = ({
  type = 'fadeUp',
  delay = 0,
  duration = 1000,
  threshold = 0.1,
  distance = 50,
  once = true
} = {}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!hasAnimated || !once) {
            setTimeout(() => {
              setIsVisible(true)
              if (once) setHasAnimated(true)
            }, delay)
          }
        } else if (!once) {
          setIsVisible(false)
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -100px 0px'
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [threshold, delay, once, hasAnimated])

  return [ref, isVisible, type, distance, duration]
}

/**
 * Stagger animation hook for multiple children
 */
export const useStaggerAnimation = (count, options = {}) => {
  const [visibleItems, setVisibleItems] = useState(new Set())
  const refs = useRef([])

  useEffect(() => {
    const observers = refs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleItems(prev => new Set([...prev, index]))
            }, (options.staggerDelay || 100) * index)
          }
        },
        {
          threshold: options.threshold || 0.1,
          rootMargin: '0px 0px -50px 0px'
        }
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach(observer => observer?.disconnect())
    }
  }, [count, options.staggerDelay, options.threshold])

  return [refs, visibleItems]
}

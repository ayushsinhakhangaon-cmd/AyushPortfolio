import { useEffect, useState, useCallback } from 'react';
import { useLocation } from 'wouter';

interface TransitionLayerProps {
  children: React.ReactNode;
}

export default function TransitionLayer({ children }: TransitionLayerProps) {
  const [location] = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayChildren, setDisplayChildren] = useState(children);
  const [prevLocation, setPrevLocation] = useState(location);

  const triggerTransition = useCallback(() => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      setDisplayChildren(children);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 250);
  }, [children]);

  useEffect(() => {
    if (location !== prevLocation) {
      triggerTransition();
      setPrevLocation(location);
    } else {
      setDisplayChildren(children);
    }
  }, [location, prevLocation, children, triggerTransition]);

  return (
    <>
      <div
        className={`fixed inset-0 z-[100] pointer-events-none overflow-hidden ${
          isTransitioning ? 'visible' : 'invisible'
        }`}
        aria-hidden="true"
      >
        <div
          className={`absolute inset-0 bg-neon-gradient transform transition-transform duration-500 ease-in-out ${
            isTransitioning ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{
            background: 'linear-gradient(135deg, hsl(320 100% 50% / 0.9), hsl(190 100% 50% / 0.9), hsl(75 100% 50% / 0.9))',
          }}
        />
      </div>

      <div
        className={`transition-all duration-300 ease-out ${
          isTransitioning 
            ? 'opacity-0 transform translate-y-4' 
            : 'opacity-100 transform translate-y-0'
        }`}
      >
        {displayChildren}
      </div>
    </>
  );
}


import { useState, useEffect, useRef } from 'react';

export const useFadeIn = (delay = 0) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, delay);
        return () => clearTimeout(timer);
    }, [delay]);

    const animationClasses = isVisible ? 'animate-slide-in-up opacity-100' : 'opacity-0';

    return [ref, animationClasses] as const;
};
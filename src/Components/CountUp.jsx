import React, { useEffect, useRef, useState } from 'react';

// Splits ">95%" into [">", 95, "%"]; returns null when the value has no number (e.g. "B.Tech").
export const parseValue = (value) => {
    const match = /^(\D*)(\d+)(.*)$/.exec(value);
    return match ? [match[1], Number(match[2]), match[3]] : null;
};

const CountUp = ({ value, duration = 1200 }) => {
    const parts = parseValue(value);
    const ref = useRef(null);
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (!parts) return;
        const [, target] = parts;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setCurrent(target);
            return;
        }
        let frame;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            const start = performance.now();
            const tick = (now) => {
                const t = Math.min((now - start) / duration, 1);
                setCurrent(Math.round(target * (1 - Math.pow(1 - t, 3)))); // ease-out cubic
                if (t < 1) frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
        }, { threshold: 0.5 });
        observer.observe(ref.current);
        return () => { observer.disconnect(); cancelAnimationFrame(frame); };
    }, [value, duration]);

    if (!parts) return value;
    const [prefix, , suffix] = parts;
    return (
        <span ref={ref}>
            <span aria-hidden='true'>{prefix}{current}{suffix}</span>
            <span className='sr-only'>{value}</span>
        </span>
    );
};

export default CountUp;

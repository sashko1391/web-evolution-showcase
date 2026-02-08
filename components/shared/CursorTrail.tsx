'use client';

import { useEffect, useState, useRef } from 'react';

interface Trail {
  id: number;
  x: number;
  y: number;
}

export default function CursorTrail() {
  const [trails, setTrails] = useState<Trail[]>([]);
  const nextIdRef = useRef(0);
  const lastMoveTime = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      // Throttle to every 50ms to reduce re-renders
      if (now - lastMoveTime.current < 50) return;
      lastMoveTime.current = now;

      const newTrail: Trail = {
        id: nextIdRef.current++,
        x: e.clientX,
        y: e.clientY,
      };

      setTrails(prev => [...prev, newTrail]);

      // Remove trail after 1 second
      setTimeout(() => {
        setTrails(prev => prev.filter(t => t.id !== newTrail.id));
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []); // Empty dependency array - only setup once

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {trails.map(trail => (
        <div
          key={trail.id}
          className="cursor-trail absolute"
          style={{
            left: trail.x - 12,
            top: trail.y - 12,
          }}
        >
          ⭐
        </div>
      ))}
    </div>
  );
}

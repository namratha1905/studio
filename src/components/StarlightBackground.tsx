'use client';
import React, { useEffect, useState } from 'react';

export function StarlightBackground() {
  const [stars, setStars] = useState<React.ReactElement[]>([]);

  useEffect(() => {
    const generateStars = () => {
      const newStars = [];
      const numStars = 50; 
      for (let i = 0; i < numStars; i++) {
        const style = {
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: `${Math.random() * 2 + 1}px`,
          height: `${Math.random() * 2 + 1}px`,
          animationDelay: `${Math.random() * 5}s`,
        };
        newStars.push(<div key={i} className="star" style={style}></div>);
      }
      setStars(newStars);
    };

    generateStars();
  }, []);

  return <div className="starlight-background">{stars}</div>;
}

'use client';
import { useEffect } from 'react';

export default function Loader() {
  useEffect(() => {
    const timer = setTimeout(() => {
      document.getElementById('loader')?.classList.add('done');
    }, 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="loader" id="loader">
      <div className="loader-text">INITIALIZING · SR ENGINE v2.26</div>
      <div className="loader-bar"><div className="loader-bar-fill"></div></div>
    </div>
  );
}

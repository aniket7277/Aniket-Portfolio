// src/components/LoadingScreen.js
import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';
import Logo from '../Header/Logo/Logo'; // Replace with your actual logo path
 
const LoadingScreen = () => {
  const [dots, setDots] = useState('.');
 
  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + '.' : '.'));
    }, 500); // Dot animation speed
 
    return () => clearInterval(interval);
  }, []);
 
  return (
    <div className="loading-screen">
      <Logo/>
      <p className="loading-text">Loading{dots}</p>
    </div>
  );
};
 
export default LoadingScreen;
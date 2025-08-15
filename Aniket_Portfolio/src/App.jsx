//CSS
import './css/componentsCSS';

import { useEffect, useState } from 'react'
import LoadingScreen from './Components/Loading Screeen/LoadingScreen';
import './App.css'
import MainScreen from './MainScreen'

function App() {

  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    // Simulate loading for 2 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
 
    return () => clearTimeout(timer);
  }, []);
 
  return loading ? <LoadingScreen /> : <MainScreen />;
}

export default App

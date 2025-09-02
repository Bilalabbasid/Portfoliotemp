import React, { createContext, useContext, useState, useEffect } from 'react';

const AnimationDemoContext = createContext(null);

export const AnimationDemoProvider = ({ children }) => {
  const [demoEnabled, setDemoEnabled] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('demoAnim');
      if (stored !== null) setDemoEnabled(stored === '1');
    } catch (e) {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('demoAnim', demoEnabled ? '1' : '0');
    } catch (e) {}
  }, [demoEnabled]);

  return (
    <AnimationDemoContext.Provider value={{ demoEnabled, setDemoEnabled }}>
      {children}
    </AnimationDemoContext.Provider>
  );
};

export const useDemoAnim = () => {
  const ctx = useContext(AnimationDemoContext);
  if (!ctx) return { demoEnabled: false, setDemoEnabled: () => {} };
  return ctx;
};

export default AnimationDemoContext;

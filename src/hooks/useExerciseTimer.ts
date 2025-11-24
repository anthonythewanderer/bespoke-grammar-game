import { useEffect, useRef } from "react";

export const useExerciseTimer = (tenseName: string) => {
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    // Record start time
    startTimeRef.current = Date.now();

    // Save time spent when component unmounts
    return () => {
      const endTime = Date.now();
      const timeSpent = Math.floor((endTime - startTimeRef.current) / 1000); // in seconds
      
      // Get existing timing data
      const existingData = localStorage.getItem(`${tenseName}-timing`);
      const currentData = existingData 
        ? JSON.parse(existingData) 
        : { totalTime: 0, sessions: 0 };
      
      // Update timing data
      const newData = {
        totalTime: currentData.totalTime + timeSpent,
        sessions: currentData.sessions + 1,
        lastSession: new Date().toISOString()
      };
      
      localStorage.setItem(`${tenseName}-timing`, JSON.stringify(newData));
    };
  }, [tenseName]);
};

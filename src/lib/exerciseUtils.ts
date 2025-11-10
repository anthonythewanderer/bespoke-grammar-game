// Utility function to shuffle an array
export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Randomize multiple choice options
export const randomizeOptions = (options: string[], correctAnswer: string) => {
  const shuffled = shuffleArray(options);
  return {
    shuffledOptions: shuffled,
    // The correct answer stays the same, but its position changes
    correctAnswer: correctAnswer
  };
};

// Get exercises for a specific chunk
export const getExerciseChunk = <T>(exercises: T[], chunkIndex: number, chunkSize: number = 10): T[] => {
  const start = chunkIndex * chunkSize;
  const end = start + chunkSize;
  return exercises.slice(start, end);
};

// Calculate total number of chunks
export const getTotalChunks = (totalExercises: number, chunkSize: number = 10): number => {
  return Math.ceil(totalExercises / chunkSize);
};

// src/lib/codeHelpers.ts
export const getLanguageCode = (
  problem: Problem | null,
  languageId: string,
  defaultCode: string
): string => {
  if (!problem) return defaultCode;
  
  // Try to get language-specific code from the problem
  const languageCode = problem.initialCode?.[languageId as keyof typeof problem.initialCode];
  
  if (languageCode) return languageCode;
  
  // Fallback to problem's default code
  if (problem.defaultCode) return problem.defaultCode;
  
  // Final fallback to language's default code
  return defaultCode;
};
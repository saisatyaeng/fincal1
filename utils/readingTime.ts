const WORDS_PER_MINUTE = 225;

/**
 * Calculates the estimated reading time for a given text.
 * @param text The text content of the article.
 * @returns The estimated reading time in minutes.
 */
export const calculateReadingTime = (text: string): number => {
    if (!text || text.trim() === '') {
        return 0;
    }

    // Split by spaces and filter out empty strings
    const words = text.split(/\s+/).filter(Boolean).length;
    const minutes = Math.ceil(words / WORDS_PER_MINUTE);
    
    return minutes;
};

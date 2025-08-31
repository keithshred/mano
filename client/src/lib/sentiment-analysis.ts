export interface SentimentAnalysis {
  sentiment: string;
  mood: string;
  intensity: number;
  keywords: string[];
}

export function analyzeSentiment(text: string): SentimentAnalysis {
  const words = text.toLowerCase().split(/\s+/);
  
  const emotionalWords = {
    positive: {
      happy: ['happy', 'joy', 'joyful', 'cheerful', 'delighted', 'elated'],
      peaceful: ['peaceful', 'calm', 'serene', 'tranquil', 'relaxed', 'content'],
      hopeful: ['hope', 'hopeful', 'optimistic', 'positive', 'bright', 'promising'],
      grateful: ['grateful', 'thankful', 'blessed', 'appreciative', 'lucky'],
      excited: ['excited', 'thrilled', 'enthusiastic', 'energetic', 'pumped']
    },
    negative: {
      sad: ['sad', 'depressed', 'down', 'melancholy', 'blue', 'dejected'],
      anxious: ['anxious', 'worried', 'nervous', 'stressed', 'concerned', 'uneasy'],
      angry: ['angry', 'mad', 'furious', 'irritated', 'frustrated', 'annoyed'],
      lonely: ['lonely', 'isolated', 'alone', 'abandoned', 'disconnected'],
      overwhelmed: ['overwhelmed', 'exhausted', 'drained', 'burnt out', 'tired']
    },
    contemplative: {
      reflective: ['thinking', 'reflecting', 'pondering', 'considering', 'contemplating'],
      questioning: ['wondering', 'questioning', 'doubting', 'uncertain', 'confused'],
      searching: ['searching', 'seeking', 'looking', 'trying', 'attempting']
    },
    determined: {
      strong: ['strong', 'powerful', 'resilient', 'tough', 'determined'],
      motivated: ['motivated', 'driven', 'focused', 'committed', 'dedicated'],
      growing: ['growing', 'improving', 'learning', 'developing', 'progressing']
    }
  };

  let scores: Record<string, number> = {};
  let foundKeywords: string[] = [];

  // Calculate sentiment scores
  for (const [sentiment, categories] of Object.entries(emotionalWords)) {
    scores[sentiment] = 0;
    for (const [mood, wordList] of Object.entries(categories)) {
      const matchCount = words.filter(word => wordList.includes(word)).length;
      scores[sentiment] += matchCount;
      if (matchCount > 0) {
        foundKeywords.push(...wordList.filter(w => words.includes(w)));
      }
    }
  }

  // Determine dominant sentiment
  const dominantSentiment = Object.entries(scores)
    .reduce((a, b) => scores[a[0]] > scores[b[0]] ? a : b)[0];

  // Determine specific mood within sentiment
  const sentimentCategories = emotionalWords[dominantSentiment as keyof typeof emotionalWords];
  let dominantMood = Object.keys(sentimentCategories)[0];
  let maxMoodScore = 0;

  for (const [mood, wordList] of Object.entries(sentimentCategories)) {
    const moodScore = words.filter(word => wordList.includes(word)).length;
    if (moodScore > maxMoodScore) {
      maxMoodScore = moodScore;
      dominantMood = mood;
    }
  }

  // Calculate intensity based on emotional word density
  const totalEmotionalWords = Object.values(scores).reduce((a, b) => a + b, 0);
  const intensity = Math.min(100, Math.max(20, (totalEmotionalWords / words.length) * 100));

  return {
    sentiment: dominantSentiment,
    mood: dominantMood,
    intensity: Math.round(intensity),
    keywords: [...new Set(foundKeywords)] // Remove duplicates
  };
}

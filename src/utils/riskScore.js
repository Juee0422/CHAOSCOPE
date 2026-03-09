export function calculateRiskScore(title) {
  const keywords = {
    war: 90,
    attack: 85,
    cyber: 80,
    hack: 80,
    crisis: 75,
    shortage: 70,
    inflation: 65,
    protest: 60,
    conflict: 85
  };

  let score = 30;

  Object.keys(keywords).forEach(word => {
    if (title.toLowerCase().includes(word)) {
      score = Math.max(score, keywords[word]);
    }
  });

  return score;
}
/**
 * Derives SWOT quadrant from PESTLE and record metrics (dataset has no native swot field).
 */
export function deriveSwot(item) {
  const pestle = (item.pestle || '').trim();
  const likelihood = Number(item.likelihood) || 0;
  const relevance = Number(item.relevance) || 0;
  const intensity = Number(item.intensity) || 0;

  if (pestle === 'Economic' || pestle === 'Technological') {
    return 'Opportunities';
  }
  if (pestle === 'Political' || pestle === 'Environmental') {
    return 'Threats';
  }
  if (pestle === 'Social' || pestle === 'Lifestyles' || pestle === 'Healthcare') {
    return 'Weaknesses';
  }
  if (pestle === 'Industries' || pestle === 'Organization') {
    return 'Strengths';
  }

  const score = likelihood + relevance + intensity / 10;
  if (score >= 8) return 'Opportunities';
  if (score >= 5) return 'Strengths';
  if (score >= 3) return 'Weaknesses';
  return 'Threats';
}

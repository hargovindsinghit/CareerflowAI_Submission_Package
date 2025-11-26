async function scoreJobWithAI({ resume, job, prefs }) {
  const keywords = prefs.keywords || [];
  const matched = keywords.filter(k => job.description.toLowerCase().includes(k.toLowerCase()));
  const score = Math.min(1, matched.length / Math.max(1, keywords.length)) || 0;
  return { score, application_text: `Experience in ${matched.join(', ')}`, confidence: 0.9 };
}

module.exports = { scoreJobWithAI };

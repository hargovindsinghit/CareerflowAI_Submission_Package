const jobs = require('../../mock-jobs/jobs.json');
const { scoreJobWithAI } = require('./aiClient');

async function runAutoApply(userId, db) {
  // preferences
  const prefRef = db.collection('users').doc(userId).collection('meta').doc('preferences');
  const prefSnap = await prefRef.get();
  const prefs = prefSnap.exists ? prefSnap.data() : { keywords: ['react','typescript'], apply_limit: 3 };

  const results = [];
  for (const job of jobs) {
    const scoreObj = await scoreJobWithAI({ resume: 'SAMPLE_RESUME_TEXT', job, prefs });
    const score = scoreObj.score;
    if (score >= 0.6) {
      const application = {
        jobId: job.id,
        userId,
        status: "success",
        score,
        createdAt: new Date().toISOString()
      };
      await db.collection('users').doc(userId).collection('applications').add(application);
      results.push({ job: job.title, status: "applied", score });
    } else {
      results.push({ job: job.title, status: "skipped", score });
    }
  }
  return results;
}

module.exports = { runAutoApply };

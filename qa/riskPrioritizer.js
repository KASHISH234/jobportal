const testCases = [
  { api: "POST /api/auth/login", risk: "HIGH", score: 5 },
  { api: "POST /api/auth/register", risk: "HIGH", score: 5 },

  { api: "POST /api/jobs", risk: "HIGH", score: 5 },
  { api: "GET /api/jobs", risk: "HIGH", score: 5 },

  { api: "POST /api/applications", risk: "HIGH", score: 5 },
  { api: "GET /api/applications", risk: "HIGH", score: 5 },

  { api: "POST /api/saved-jobs", risk: "MEDIUM", score: 3 },
  { api: "GET /api/saved-jobs", risk: "MEDIUM", score: 3 },

  { api: "GET /api/analytics", risk: "LOW", score: 1 }
];

testCases.sort((a, b) => b.score - a.score);

console.log("\n🔍 Risk-Based Test Execution Order:\n");
testCases.forEach(tc =>
  console.log(`${tc.api} → ${tc.risk} RISK`)
);

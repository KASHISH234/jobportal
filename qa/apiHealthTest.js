const axios = require("axios");

const BASE_URL = "http://backend:5000";

const apis = [
  "/api/jobs",
  "/api/applications",
  "/api/users"
];

(async () => {
  console.log("\n🧪 API Health Check Results:\n");

  for (const api of apis) {
    try {
      const res = await axios.get(BASE_URL + api);
      console.log(`${api} → UP (${res.status})`);
    } catch (err) {
      console.log(`${api} → DOWN`);
    }
  }
})();

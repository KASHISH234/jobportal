const express = require("express");

const {
  applyToJob,
  getMyApplications,
  getApplicantsForJob,
  getApplicationById,
  updateStatus,
} = require("../controllers/applicationController");

const  {protect}  = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/:jobId", protect, applyToJob);

router.get("/my", protect, getMyApplications);
router.get("/job/:jobId", protect, getApplicantsForJob);

router.put("/:id/status", protect, updateStatus);
router.get("/:id", protect, getApplicationById);


module.exports = router;

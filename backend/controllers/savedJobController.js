const SavedJob = require("../models/SavedJob");

// ===============================
// Save a job (Jobseeker)
// ===============================
exports.saveJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    // Only jobseeker can save jobs
    if (req.user.role !== "jobseeker") {
      return res.status(403).json({ message: "Only jobseekers can save jobs" });
    }

    // Check if already saved
    const exists = await SavedJob.findOne({
      job: jobId,
      jobseeker: req.user._id,
    });

    if (exists) {
      return res.status(400).json({ message: "Job already saved" });
    }

    const savedJob = await SavedJob.create({
      job: jobId,
      jobseeker: req.user._id,
    });

    res.status(201).json(savedJob);
  } catch (err) {
    res.status(500).json({
      message: "Failed to save job",
      error: err.message,
    });
  }
};

// ===============================
// Unsave a job
// ===============================
exports.unsaveJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const deleted = await SavedJob.findOneAndDelete({
      job: jobId,
      jobseeker: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Saved job not found" });
    }

    res.json({ message: "Job removed from saved list" });
  } catch (err) {
    res.status(500).json({
      message: "Failed to remove saved job",
      error: err.message,
    });
  }
};

// ===============================
// Get saved jobs for current user
// ===============================
exports.getMySavedJobs = async (req, res) => {
  try {
    const savedJobs = await SavedJob.find({
      jobseeker: req.user._id,
    })
      .populate({
        path: "job",
        populate: {
            path: "company",
            select: "name companyName companyLogo "
        }
      })
      .sort({ createdAt: -1 });

    res.json(savedJobs);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch saved jobs",
      error: err.message,
    });
  }
};

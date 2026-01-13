const Job = require("../models/Job");
// const User = require("../models/User");
const Application = require("../models/Application");
const SavedJob = require("../models/SavedJob");
console.log("JOB MODEL TYPE =",  Job);

// ===============================
// Create a new job (Employer only)
// ===============================
exports.createJob = async (req, res) => {
  try {
    if (req.user.role !== "employer") {
      return res
        .status(403)
        .json({ message: "Only employers can post jobs" });
    }

    const job = await Job.create({
      ...req.body,
      company: req.user._id,
    });

    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===============================
// Get all jobs (filters + saved + applied)
// ===============================
exports.getJobs = async (req, res) => {
  try {
    const {
      keyword,
      location,
      category,
      type,
      minSalary,
      maxSalary,
      userId,
    } = req.query;

    const query = {
      isClosed: false,
      ...(keyword && {
        title: { $regex: keyword, $options: "i" },
      }),
      ...(location && {
        location: { $regex: location, $options: "i" },
      }),
      ...(category && { category }),
      ...(type && { type }),
    };

    if (minSalary || maxSalary) {
      query.$and = [];

      if (minSalary) {
        query.$and.push({
          salaryMax: { $gte: Number(minSalary) },
        });
      }

      if (maxSalary) {
        query.$and.push({
          salaryMin: { $lte: Number(maxSalary) },
        });
      }
    }

    const jobs = await Job.find(query).populate(
      "company",
      "name companyName companyLogo"
    );

    let savedJobIds = [];
    let appliedJobStatusMap = {};

    if (userId) {
      const savedJobs = await SavedJob.find({
        jobseeker: userId,
      }).select("job");

      savedJobIds = savedJobs.map((s) => String(s.job));

      const applications = await Application.find({
        applicant: userId,
      }).select("job status");

      applications.forEach((app) => {
        appliedJobStatusMap[String(app.job)] = app.status;
      });
    }

    const jobsWithStatus = jobs.map((job) => {
      const jobIdStr = String(job._id);

      return {
        ...job.toObject(),   // ✅ FIXED
        isSaved: savedJobIds.includes(jobIdStr),
        applicationStatus: appliedJobStatusMap[jobIdStr] || null,
      };
    });

    res.json(jobsWithStatus);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===============================
// Get jobs for logged-in employer
// ===============================
exports.getJobsEmployer = async (req, res) => {
  try {
    if (req.user.role !== "employer") {
      return res.status(403).json({ message: "Access denied" });
    }

    const jobs = await Job.find({ company: req.user._id })
      .populate("company", "name companyName companyLogo")
      .lean();

    const jobsWithApplicationCounts = await Promise.all(
      jobs.map(async (job) => {
        const applicationCount = await Application.countDocuments({
          job: job._id,
        });

        return {
          ...job,
          applicationCount,
        };
      })
    );

    res.json(jobsWithApplicationCounts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===============================
// Get single job by ID
// ===============================
exports.getJobById = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.query;

    const job = await Job.findById(id).populate(
      "company",
      "name companyName companyLogo companyDescription"
    );

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    let applicationStatus = null;

    if (userId) {
      const application = await Application.findOne({
        job: job._id,
        applicant: userId,
      }).select("status");

      if (application) {
        applicationStatus = application.status;
      }
    }

    res.json({
      ...job.toObject(),   // ✅ FIXED
      applicationStatus,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===============================
// Update a job (Employer only)
// ===============================
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (
      req.user.role !== "employer" ||
      job.company.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not authorized to update" });
    }

    // ❌ Dangerous fields remove
    delete req.body._id;
    delete req.body.company;

    Object.assign(job, req.body);

    const updatedJob = await job.save();
    res.json(updatedJob);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ===============================
// Delete a job (Employer only)
// ===============================
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (
      req.user.role !== "employer" ||
      job.company.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Application.deleteMany({ job: job._id });
    await SavedJob.deleteMany({ job: job._id });
    await job.deleteOne();

    res.json({ message: "Job deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ===============================
// Toggle close status
// ===============================
exports.toggleCloseJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.company.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    job.isClosed = !job.isClosed;
    await job.save();

    res.json({ message: "Job status updated as close" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

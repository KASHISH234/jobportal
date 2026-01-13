const Job = require("../models/Job");
const Application = require("../models/Application");

// helper function to calculate trend
const getTrend = (current, previous) => {
  if (previous === 0) return current > 0 ? 100 :0;
  return Math.round(((current - previous) / previous) * 100);
};

// @desc Get employer analytics overview
// @route GET /api/analytics/overview
// @access Private (Employer)
exports.getEmployerAnalytics = async (req, res) => {
  try {
    // only employer allowed
    if (req.user.role !== "employer") {
      return res.status(403).json({ message: "Access denied" });
    }

    const companyId = req.user._id;

    // date ranges
    const now = new Date();

    const last7Days = new Date(now);
    last7Days.setDate(now.getDate() - 7);

    const prev7Days = new Date(now);
    prev7Days.setDate(now.getDate() - 14);

    // =====================
    // COUNTS
    // =====================

    // active jobs
    const totalActiveJobs = await Job.countDocuments({
      company: companyId,
      isClosed: false,
    });

    // all jobs by employer
    const jobs = await Job.find({ company: companyId })
      .select("_id")
      .lean();

    const jobIds = jobs.map((job) => job._id);

    // total applications
    const totalApplications = await Application.countDocuments({
      job: { $in: jobIds },
    });

    // total hired (accepted)
    const totalHired = await Application.countDocuments({
      job: { $in: jobIds },
      status: "Accepted",
    });

    // =====================
    // TRENDS
    // =====================

    // active jobs trend
    const activeJobsLast7 = await Job.countDocuments({
      company: companyId,
      createdAt: { $gte: last7Days, $lte: now },
    });

    const activeJobsPrev7 = await Job.countDocuments({
      company: companyId,
      createdAt: { $gte: prev7Days, $lt: last7Days },
    });

    const activeJobsTrend = getTrend(
      activeJobsLast7,
      activeJobsPrev7
    );

    // applications trend
    const applicationsLast7 = await Application.countDocuments({
      job: { $in: jobIds },
      createdAt: { $gte: last7Days, $lte: now },
    });

    const applicationsPrev7 = await Application.countDocuments({
      job: { $in: jobIds },
      createdAt: { $gte: prev7Days, $lt: last7Days },
    });

    const applicationsTrend = getTrend(
      applicationsLast7,
      applicationsPrev7
    );

    // =====================
// HIRED APPLICATIONS TREND
// =====================

// last 7 days hired
const hiredLast7 = await Application.countDocuments({
  job: { $in: jobIds },
  status: "Accepted",
  createdAt: { $gte: last7Days, $lte: now },
});

// previous 7 days hired
const hiredPrev7 = await Application.countDocuments({
  job: { $in: jobIds },
  status: "Accepted",
  createdAt: { $gte: prev7Days, $lt: last7Days },
});

// hired trend percentage
const hiredTrend = getTrend(hiredLast7, hiredPrev7);


// =====================
// RECENT JOBS
// =====================
const recentJobs = await Job.find({ company: companyId })
  .sort({ createdAt: -1 })   // latest first
  .limit(5)                  // sirf 5 recent jobs
  .select("title location type createdAt isClosed");



// =====================
// RECENT APPLICATIONS
// =====================
const recentApplications = await Application.find({
  job: { $in: jobIds },
})
  .sort({ createdAt: -1 })     // latest applications first
  .limit(5)                    // sirf 5 recent
  .populate("applicant", "name email avatar")
  .populate("job", "title")
  



    // =====================
    // RESPONSE
    // =====================
    res.json({
        counts : {
            totalActiveJobs,
            totalApplications,
            totalHired,
            trends: {
                activeJobs:activeJobsTrend,
                totalApplications:applicationsTrend,
                totalHired: hiredTrend
            }
        },
        data : {
            recentJobs,
            recentApplications,
        }
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch analytics",
      error: err.message,
    });
  }
};

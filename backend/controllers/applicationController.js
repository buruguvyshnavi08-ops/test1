import Application from '../models/Application.js';
import Job from '../models/Job.js';
export const applyJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (String(job.employer) === String(req.user._id)) return res.status(400).json({ message: 'You cannot apply to your own job' });
    const application = await Application.create({ job: job._id, applicant: req.user._id, resume: req.body.resume || '' });
    res.status(201).json({ message: 'Application submitted', application });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'You have already applied for this job' });
    next(err);
  }
};
export const myApplications = async (req, res, next) => {
  try { res.json(await Application.find({ applicant: req.user._id }).populate('job').sort({ createdAt: -1 })); }
  catch (err) { next(err); }
};
export const employerApplications = async (req, res, next) => {
  try {
    const jobs = await Job.find({ employer: req.user._id }).select('_id');
    res.json(await Application.find({ job: { $in: jobs.map(j => j._id) } }).populate('job').populate('applicant', 'name email').sort({ createdAt: -1 }));
  } catch (err) { next(err); }
};
export const updateApplication = async (req, res, next) => {
  try {
    if (!['accepted', 'rejected', 'pending'].includes(req.body.status)) return res.status(400).json({ message: 'Invalid status' });
    const application = await Application.findById(req.params.id).populate('job');
    if (!application || String(application.job.employer) !== String(req.user._id)) return res.status(404).json({ message: 'Application not found' });
    application.status = req.body.status;
    await application.save();
    res.json(application);
  } catch (err) { next(err); }
};

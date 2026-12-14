import Job from '../models/Job.js';
export const listJobs = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.search) filter.$or = [
      { title: { $regex: req.query.search, $options: 'i' } },
      { company: { $regex: req.query.search, $options: 'i' } },
      { skills: { $regex: req.query.search, $options: 'i' } }
    ];
    if (req.query.location) filter.location = { $regex: req.query.location, $options: 'i' };
    res.json(await Job.find(filter).populate('employer', 'name company').sort({ createdAt: -1 }));
  } catch (err) { next(err); }
};
export const createJob = async (req, res, next) => {
  try {
    const { title, company, location, description, salary, skills } = req.body;
    if (!title || !company || !location || !description) return res.status(400).json({ message: 'Title, company, location and description are required' });
    const job = await Job.create({ title, company, location, description, salary: Number(salary) || 0, skills: Array.isArray(skills) ? skills : [], employer: req.user._id });
    res.status(201).json(job);
  } catch (err) { next(err); }
};
export const myJobs = async (req, res, next) => {
  try { res.json(await Job.find({ employer: req.user._id }).sort({ createdAt: -1 })); }
  catch (err) { next(err); }
};
export const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, employer: req.user._id });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    await job.deleteOne();
    res.json({ message: 'Job deleted' });
  } catch (err) { next(err); }
};

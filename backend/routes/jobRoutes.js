import { Router } from 'express';
import { listJobs, createJob, myJobs, deleteJob } from '../controllers/jobController.js';
import { protect, allowRoles } from '../middleware/auth.js';
const router = Router();
router.get('/', listJobs);
router.get('/mine', protect, allowRoles('employer', 'admin'), myJobs);
router.post('/', protect, allowRoles('employer', 'admin'), createJob);
router.delete('/:id', protect, allowRoles('employer', 'admin'), deleteJob);
export default router;

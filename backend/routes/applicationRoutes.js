import { Router } from 'express';
import { applyJob, myApplications, employerApplications, updateApplication } from '../controllers/applicationController.js';
import { protect, allowRoles } from '../middleware/auth.js';
const router = Router();
router.post('/:jobId', protect, allowRoles('jobseeker'), applyJob);
router.get('/mine', protect, allowRoles('jobseeker'), myApplications);
router.get('/received', protect, allowRoles('employer', 'admin'), employerApplications);
router.patch('/:id', protect, allowRoles('employer', 'admin'), updateApplication);
export default router;

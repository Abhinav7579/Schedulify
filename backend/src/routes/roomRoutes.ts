import express from 'express';
import { getRooms, createRoom } from '../controllers/roomController';
import { protect } from '../middleware/auth';
import { restrictTo } from '../middleware/roles';

const router = express.Router();

router.route('/')
  .get(protect, getRooms)
  .post(protect, restrictTo('super_admin'), createRoom);

export default router;

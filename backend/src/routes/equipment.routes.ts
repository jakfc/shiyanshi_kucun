import { Router } from 'express';
import {
  getEquipments,
  getEquipment,
  createEquipment,
  updateEquipment,
  deleteEquipment,
} from '../controllers/equipment.controller';

const router = Router();

// 设备路由
router.get('/equipment', getEquipments);
router.get('/equipment/:id', getEquipment);
router.post('/equipment', createEquipment);
router.put('/equipment/:id', updateEquipment);
router.delete('/equipment/:id', deleteEquipment);

export default router;

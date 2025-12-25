import { Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { Equipment } from '../models/equipment';

// 获取设备列表
export const getEquipments = async (req: Request, res: Response) => {
  try {
    const equipmentRepository = getRepository(Equipment);
    const equipments = await equipmentRepository.find();
    res.status(200).json(equipments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get equipments' });
  }
};

// 获取单个设备
export const getEquipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const equipmentRepository = getRepository(Equipment);
    const equipment = await equipmentRepository.findOne({ where: { id: parseInt(id) } });
    if (!equipment) {
      return res.status(404).json({ error: 'Equipment not found' });
    }
    res.status(200).json(equipment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get equipment' });
  }
};

// 创建设备（入库）
export const createEquipment = async (req: Request, res: Response) => {
  try {
    const equipmentRepository = getRepository(Equipment);
    const equipment = equipmentRepository.create(req.body);
    await equipmentRepository.save(equipment);
    res.status(201).json(equipment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create equipment' });
  }
};

// 更新设备
export const updateEquipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const equipmentRepository = getRepository(Equipment);
    const equipment = await equipmentRepository.findOne({ where: { id: parseInt(id) } });
    if (!equipment) {
      return res.status(404).json({ error: 'Equipment not found' });
    }
    await equipmentRepository.update({ id: parseInt(id) }, req.body);
    const updatedEquipment = await equipmentRepository.findOne({ where: { id: parseInt(id) } });
    res.status(200).json(updatedEquipment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update equipment' });
  }
};

// 删除设备
export const deleteEquipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const equipmentRepository = getRepository(Equipment);
    const equipment = await equipmentRepository.findOne({ where: { id: parseInt(id) } });
    if (!equipment) {
      return res.status(404).json({ error: 'Equipment not found' });
    }
    await equipmentRepository.delete({ id: parseInt(id) });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete equipment' });
  }
};

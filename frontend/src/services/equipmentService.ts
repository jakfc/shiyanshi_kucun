import axios from 'axios';
import { Equipment, EquipmentFormValues } from '../types/equipment';

// 根据环境设置API URL，开发环境使用localhost，生产环境（Docker）使用相对路径
const API_URL = import.meta.env.DEV ? 'http://localhost:3001/api' : '/api';

// 获取设备列表
export const getEquipments = async (): Promise<Equipment[]> => {
  const response = await axios.get(`${API_URL}/equipment`);
  return response.data;
};

// 创建设备
export const createEquipment = async (equipment: EquipmentFormValues): Promise<Equipment> => {
  const response = await axios.post(`${API_URL}/equipment`, equipment);
  return response.data;
};

// 更新设备
export const updateEquipment = async (id: number, equipment: Partial<EquipmentFormValues>): Promise<Equipment> => {
  const response = await axios.put(`${API_URL}/equipment/${id}`, equipment);
  return response.data;
};

// 删除设备
export const deleteEquipment = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/equipment/${id}`);
};

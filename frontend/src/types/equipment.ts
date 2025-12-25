export interface Equipment {
  id: number;
  name: string;
  type: string;
  quantity: number;
  status: '入库' | '借出' | '维修' | '报废';
  location: string;
  remark?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EquipmentFormValues {
  name: string;
  type: string;
  quantity: number;
  status: '入库' | '借出' | '维修' | '报废';
  location: string;
  remark?: string;
}

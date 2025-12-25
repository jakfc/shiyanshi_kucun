import React from 'react';
import { Modal, Form, Input, Select, InputNumber } from 'antd';
import { Equipment, EquipmentFormValues } from '../types/equipment';
import { createEquipment, updateEquipment } from '../services/equipmentService';

const { Option } = Select;

interface EquipmentFormProps {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (values: EquipmentFormValues) => Promise<void>;
  initialValues?: Equipment;
}

const EquipmentForm: React.FC<EquipmentFormProps> = ({
  visible,
  onCancel,
  onSubmit,
  initialValues,
}) => {
  const [form] = Form.useForm<EquipmentFormValues>();

  // 表单提交
  const handleSubmit = async (values: EquipmentFormValues) => {
    try {
      if (initialValues?.id) {
        await updateEquipment(initialValues.id, values);
      } else {
        await createEquipment(values);
      }
      await onSubmit(values);
      form.resetFields();
    } catch (error) {
      throw error;
    }
  };

  // 表单关闭时重置
  React.useEffect(() => {
    if (visible) {
      form.setFieldsValue(initialValues);
    } else {
      form.resetFields();
    }
  }, [visible, initialValues, form]);

  return (
    <Modal
      title={initialValues ? '编辑设备' : '设备入库'}
      open={visible}
      onCancel={onCancel}
      footer={null}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          status: '入库',
          ...initialValues,
        }}
      >
        <Form.Item
          name="name"
          label="设备名称"
          rules={[{ required: true, message: '请输入设备名称' }]}
        >
          <Input placeholder="请输入设备名称" />
        </Form.Item>

        <Form.Item
          name="type"
          label="设备类型"
          rules={[{ required: true, message: '请输入设备类型' }]}
        >
          <Input placeholder="请输入设备类型" />
        </Form.Item>

        <Form.Item
          name="quantity"
          label="数量"
          rules={[{ required: true, message: '请输入数量' }]}
        >
          <InputNumber min={1} placeholder="请输入数量" style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="status"
          label="状态"
          rules={[{ required: true, message: '请选择状态' }]}
        >
          <Select placeholder="请选择状态">
            <Option value="入库">入库</Option>
            <Option value="借出">借出</Option>
            <Option value="维修">维修</Option>
            <Option value="报废">报废</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="location"
          label="存放位置"
          rules={[{ required: true, message: '请输入存放位置' }]}
        >
          <Input placeholder="请输入存放位置" />
        </Form.Item>

        <Form.Item name="remark" label="备注">
          <Input.TextArea placeholder="请输入备注" rows={3} />
        </Form.Item>

        <Form.Item style={{ textAlign: 'right' }}>
          <button type="button" onClick={onCancel} style={{ marginRight: 8, padding: '4px 16px', border: '1px solid #d9d9d9', borderRadius: '4px', backgroundColor: '#fff' }}>
            取消
          </button>
          <button type="submit" style={{ marginLeft: 8, padding: '4px 16px', backgroundColor: '#1890ff', color: 'white', border: 'none', borderRadius: '4px' }}>
            确定
          </button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EquipmentForm;

import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Select, Modal, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ExportOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import { Equipment, EquipmentFormValues } from '../types/equipment';
import { getEquipments, deleteEquipment, updateEquipment } from '../services/equipmentService';
import EquipmentForm from '../components/EquipmentForm';

const { Option } = Select;

const EquipmentList: React.FC = () => {
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const [editingEquipment, setEditingEquipment] = useState<Equipment | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // 状态选项
  const statusOptions = [
    { value: 'all', label: '全部' },
    { value: '入库', label: '入库' },
    { value: '借出', label: '借出' },
    { value: '维修', label: '维修' },
    { value: '报废', label: '报废' },
  ];

  // 获取设备列表
  const fetchEquipments = async () => {
    setLoading(true);
    try {
      const data = await getEquipments();
      setEquipments(data);
    } catch (error) {
      message.error('获取设备列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipments();
  }, []);

  // 筛选设备
  const filteredEquipments = selectedStatus === 'all' 
    ? equipments 
    : equipments.filter(item => item.status === selectedStatus);

  // 打开添加/编辑模态框
  const showModal = (equipment?: Equipment) => {
    if (equipment) {
      setEditingEquipment(equipment);
    } else {
      setEditingEquipment(null);
    }
    setVisible(true);
  };

  // 关闭模态框
  const handleCancel = () => {
    setVisible(false);
    setEditingEquipment(null);
  };

  // 提交表单
  const handleSubmit = async (values: EquipmentFormValues) => {
    try {
      await fetchEquipments();
      message.success(editingEquipment ? '设备更新成功' : '设备添加成功');
      setVisible(false);
      setEditingEquipment(null);
    } catch (error) {
      message.error(editingEquipment ? '设备更新失败' : '设备添加失败');
    }
  };

  // 删除设备
  const handleDelete = async (id: number) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个设备吗？',
      onOk: async () => {
        try {
          await deleteEquipment(id);
          await fetchEquipments();
          message.success('设备删除成功');
        } catch (error) {
          message.error('设备删除失败');
        }
      },
    });
  };

  // 更新设备状态
  const handleStatusChange = async (id: number, status: string) => {
    try {
      await updateEquipment(id, { status: status as any });
      await fetchEquipments();
      message.success('状态更新成功');
    } catch (error) {
      message.error('状态更新失败');
    }
  };

  // 导出表格
  const handleExport = () => {
    // 使用Ant Design的Table导出功能
    const csvContent = [
      ['设备名称', '类型', '数量', '状态', '位置', '备注', '创建时间', '更新时间'],
      ...filteredEquipments.map(item => [
        item.name,
        item.type,
        item.quantity.toString(),
        item.status,
        item.location,
        item.remark || '',
        new Date(item.createdAt).toLocaleString(),
        new Date(item.updatedAt).toLocaleString(),
      ])
    ]
      .map(e => e.join(','))
      .join('\n');

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `设备列表_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    message.success('导出成功');
  };

  // 表格列配置
  const columns: TableProps<Equipment>['columns'] = [
    {
      title: '设备名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '数量',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string, record: Equipment) => (
        <Select
          value={status}
          onChange={(value) => handleStatusChange(record.id, value)}
          style={{ width: 100 }}
        >
          <Option value="入库">入库</Option>
          <Option value="借出">借出</Option>
          <Option value="维修">维修</Option>
          <Option value="报废">报废</Option>
        </Select>
      ),
    },
    {
      title: '位置',
      dataIndex: 'location',
      key: 'location',
    },
    {
      title: '备注',
      dataIndex: 'remark',
      key: 'remark',
      ellipsis: true,
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => new Date(date).toLocaleString(),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Equipment) => (
        <Space size="middle">
          <Button type="primary" icon={<EditOutlined />} onClick={() => showModal(record)}>
            编辑
          </Button>
          <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)}>
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1>实验室耗材库存管理系统</h1>
        <Space>
          <Select
            value={selectedStatus}
            onChange={setSelectedStatus}
            style={{ width: 120 }}
            options={statusOptions}
          />
          <Button type="primary" icon={<ExportOutlined />} onClick={handleExport}>
            导出表格
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
            设备入库
          </Button>
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={filteredEquipments}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <EquipmentForm
        visible={visible}
        onCancel={handleCancel}
        onSubmit={handleSubmit}
        initialValues={editingEquipment || undefined}
      />
    </div>
  );
};

export default EquipmentList;

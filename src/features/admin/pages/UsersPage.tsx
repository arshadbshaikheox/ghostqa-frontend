/**
 * Users Management Page
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Table, Tag, Typography, Button, Space, Badge } from 'antd';
import { ArrowLeftOutlined, PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const { Title } = Typography;

const mockUsers = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin', status: 'active', lastLogin: '2026-01-12' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'project_owner', status: 'active', lastLogin: '2026-01-11' },
  { id: '3', name: 'Bob Wilson', email: 'bob@example.com', role: 'qa_engineer', status: 'inactive', lastLogin: '2026-01-05' },
];

const roleColors: Record<string, string> = { admin: 'purple', project_owner: 'blue', qa_engineer: 'green', developer: 'orange', viewer: 'default' };

export const UsersPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 24 }}>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/admin')} style={{ marginBottom: 16 }}>Back to Admin</Button>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Title level={2} style={{ margin: 0 }}>User Management</Title>
          <Badge count="Admin Only" style={{ backgroundColor: '#722ed1' }} />
        </div>
        <Button type="primary" icon={<PlusOutlined />}>Add User</Button>
      </div>
      <Card>
        <Table dataSource={mockUsers} columns={[
          { title: 'Name', dataIndex: 'name', key: 'name' },
          { title: 'Email', dataIndex: 'email', key: 'email' },
          { title: 'Role', dataIndex: 'role', key: 'role', render: (r: string) => <Tag color={roleColors[r]}>{r.replace('_', ' ').toUpperCase()}</Tag> },
          { title: 'Status', dataIndex: 'status', key: 'status', render: (s: string) => <Tag color={s === 'active' ? 'green' : 'default'}>{s.toUpperCase()}</Tag> },
          { title: 'Last Login', dataIndex: 'lastLogin', key: 'lastLogin' },
          { title: 'Actions', key: 'actions', render: () => (
            <Space>
              <Button type="text" icon={<EditOutlined />} />
              <Button type="text" danger icon={<DeleteOutlined />} />
            </Space>
          )},
        ]} rowKey="id" />
      </Card>
    </div>
  );
};

export default UsersPage;

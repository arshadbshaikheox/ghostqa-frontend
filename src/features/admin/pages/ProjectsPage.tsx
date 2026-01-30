/**
 * Admin Projects Page
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Table, Typography, Button, Badge } from 'antd';
import { ArrowLeftOutlined, EyeOutlined } from '@ant-design/icons';

const { Title } = Typography;

const mockProjects = [
  { id: '1', name: 'E-Commerce Platform', owner: 'John Doe', members: 8, runs: 156, createdAt: '2025-06-15' },
  { id: '2', name: 'Mobile Banking App', owner: 'Jane Smith', members: 12, runs: 234, createdAt: '2025-08-20' },
  { id: '3', name: 'Healthcare Portal', owner: 'Bob Wilson', members: 5, runs: 89, createdAt: '2025-10-01' },
];

export const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 24 }}>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/admin')} style={{ marginBottom: 16 }}>Back to Admin</Button>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0 }}>Project Registry</Title>
        <Badge count="Admin Only" style={{ backgroundColor: '#722ed1' }} />
      </div>
      <Card>
        <Table dataSource={mockProjects} columns={[
          { title: 'Project Name', dataIndex: 'name', key: 'name' },
          { title: 'Owner', dataIndex: 'owner', key: 'owner' },
          { title: 'Members', dataIndex: 'members', key: 'members' },
          { title: 'Total Runs', dataIndex: 'runs', key: 'runs' },
          { title: 'Created', dataIndex: 'createdAt', key: 'createdAt' },
          { title: 'Actions', key: 'actions', render: (_: any, r: any) => <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/p/${r.id}/dashboard`)}>View Project</Button> },
        ]} rowKey="id" />
      </Card>
    </div>
  );
};

export default ProjectsPage;

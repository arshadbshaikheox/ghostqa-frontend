/**
 * Admin Dashboard Page
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Row, Col, Statistic, Typography, Badge, Button } from 'antd';
import { UserOutlined, ProjectOutlined, PlayCircleOutlined, AuditOutlined } from '@ant-design/icons';

const { Title } = Typography;

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0 }}>Admin Dashboard</Title>
        <Badge count="Admin Only" style={{ backgroundColor: '#722ed1' }} />
      </div>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}><Card><Statistic title="Total Users" value={156} prefix={<UserOutlined />} /></Card></Col>
        <Col span={6}><Card><Statistic title="Total Projects" value={24} prefix={<ProjectOutlined />} /></Card></Col>
        <Col span={6}><Card><Statistic title="Active Runs" value={8} prefix={<PlayCircleOutlined />} valueStyle={{ color: '#1890ff' }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Audit Events (24h)" value={342} prefix={<AuditOutlined />} /></Card></Col>
      </Row>
      <Row gutter={16}>
        <Col span={8}>
          <Card title="User Management" extra={<Button type="link" onClick={() => navigate('/admin/users')}>Manage</Button>}>
            <p>Manage users, roles, and permissions across the platform.</p>
          </Card>
        </Col>
        <Col span={8}>
          <Card title="Project Registry" extra={<Button type="link" onClick={() => navigate('/admin/projects')}>View All</Button>}>
            <p>View and manage all projects across the platform.</p>
          </Card>
        </Col>
        <Col span={8}>
          <Card title="Audit Logs" extra={<Button type="link" onClick={() => navigate('/admin/audit')}>View Logs</Button>}>
            <p>Review system audit logs and activity history.</p>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboardPage;

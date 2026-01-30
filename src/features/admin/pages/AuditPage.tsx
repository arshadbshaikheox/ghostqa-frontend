/**
 * Audit Logs Page
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Table, Typography, Button, Badge, Select, Space, DatePicker } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { RangePicker } = DatePicker;

const mockAuditLogs = [
  { id: '1', timestamp: '2026-01-12 14:30:22', user: 'John Doe', action: 'LOGIN', resource: 'Session', details: 'Successful login' },
  { id: '2', timestamp: '2026-01-12 14:25:15', user: 'Jane Smith', action: 'CREATE', resource: 'Project', details: 'Created project "New App"' },
  { id: '3', timestamp: '2026-01-12 14:20:08', user: 'Bob Wilson', action: 'UPDATE', resource: 'User', details: 'Updated role to QA Engineer' },
  { id: '4', timestamp: '2026-01-12 14:15:33', user: 'System', action: 'DELETE', resource: 'Run', details: 'Auto-deleted old run data' },
];

export const AuditPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 24 }}>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/admin')} style={{ marginBottom: 16 }}>Back to Admin</Button>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0 }}>Audit Logs</Title>
        <Badge count="Read Only" style={{ backgroundColor: '#8c8c8c' }} />
      </div>
      <Card>
        <Space style={{ marginBottom: 16 }}>
          <RangePicker />
          <Select placeholder="User" style={{ width: 150 }} allowClear>
            <Select.Option value="john">John Doe</Select.Option>
            <Select.Option value="jane">Jane Smith</Select.Option>
          </Select>
          <Select placeholder="Action" style={{ width: 150 }} allowClear>
            <Select.Option value="LOGIN">Login</Select.Option>
            <Select.Option value="CREATE">Create</Select.Option>
            <Select.Option value="UPDATE">Update</Select.Option>
            <Select.Option value="DELETE">Delete</Select.Option>
          </Select>
        </Space>
        <Table dataSource={mockAuditLogs} columns={[
          { title: 'Timestamp', dataIndex: 'timestamp', key: 'timestamp' },
          { title: 'User', dataIndex: 'user', key: 'user' },
          { title: 'Action', dataIndex: 'action', key: 'action' },
          { title: 'Resource', dataIndex: 'resource', key: 'resource' },
          { title: 'Details', dataIndex: 'details', key: 'details' },
        ]} rowKey="id" />
      </Card>
    </div>
  );
};

export default AuditPage;

/**
 * Runs Page - List of test runs
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Tag, Button, Card, Space, Select } from 'antd';
import { EyeOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';

const mockRuns = [
  { id: 'run-001', name: 'Smoke Test', type: 'ui', status: 'passed', scenarios: 12, duration: '2m 34s', createdAt: '2026-01-12 10:30' },
  { id: 'run-002', name: 'Regression', type: 'combined', status: 'failed', scenarios: 45, duration: '15m 22s', createdAt: '2026-01-12 09:15' },
  { id: 'run-003', name: 'API Health', type: 'api', status: 'running', scenarios: 8, duration: '-', createdAt: '2026-01-12 10:45' },
];

export const RunsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Type', dataIndex: 'type', key: 'type', render: (t: string) => <Tag>{t.toUpperCase()}</Tag> },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (s: string) => <Tag color={{ passed: 'green', failed: 'red', running: 'blue' }[s]}>{s.toUpperCase()}</Tag>,
    },
    { title: 'Scenarios', dataIndex: 'scenarios', key: 'scenarios' },
    { title: 'Duration', dataIndex: 'duration', key: 'duration' },
    { title: 'Created', dataIndex: 'createdAt', key: 'createdAt' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/p/${projectId}/runs/${record.id}`)}>View</Button>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <PageHeader
        title="Test Runs"
        subtitle="View and manage test execution runs"
        showBackButton={false}
        extra={
          <Button type="primary" icon={<PlayCircleOutlined />} onClick={() => navigate(`/p/${projectId}/execution`)}>
            New Run
          </Button>
        }
      />
      <Card>
        <Space style={{ marginBottom: 16 }}>
          <Select placeholder="Status" style={{ width: 150 }} allowClear>
            <Select.Option value="passed">Passed</Select.Option>
            <Select.Option value="failed">Failed</Select.Option>
            <Select.Option value="running">Running</Select.Option>
          </Select>
          <Select placeholder="Type" style={{ width: 150 }} allowClear>
            <Select.Option value="ui">UI</Select.Option>
            <Select.Option value="api">API</Select.Option>
          </Select>
        </Space>
        <Table dataSource={mockRuns} columns={columns} rowKey="id" />
      </Card>
    </div>
  );
};

export default RunsPage;

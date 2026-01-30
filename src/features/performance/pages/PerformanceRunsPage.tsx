/**
 * Performance Runs Page
 * View performance test execution history
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Button, Card } from 'antd';
import { EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const mockRuns = [
  { id: 'perf-001', name: 'Load Test - Homepage', type: 'load', status: 'passed', avgResponse: '125ms', users: 100, date: '2026-01-12' },
  { id: 'perf-002', name: 'Stress Test - API', type: 'stress', status: 'failed', avgResponse: '2.5s', users: 500, date: '2026-01-11' },
  { id: 'perf-003', name: 'Baseline - Checkout', type: 'baseline', status: 'passed', avgResponse: '89ms', users: 50, date: '2026-01-10' },
];

const getStatusClass = (status: string) => {
  switch (status) {
    case 'passed': return 'good';
    case 'failed': return 'poor';
    default: return 'average';
  }
};

const getResponseTimeClass = (time: string) => {
  const ms = parseInt(time);
  if (ms < 200) return 'fast';
  if (ms < 1000) return 'medium';
  return 'slow';
};

export const PerformanceRunsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => (
        <span style={{ fontWeight: 500, color: 'var(--premium-text-primary)' }}>{name}</span>
      ),
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <span className="perf-score average" style={{ width: 'auto', height: 'auto', padding: '2px 8px', borderRadius: 4 }}>
          {type.toUpperCase()}
        </span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <span className={`perf-score ${getStatusClass(status)}`} style={{ width: 'auto', height: 'auto', padding: '2px 8px', borderRadius: 4 }}>
          {status.toUpperCase()}
        </span>
      ),
    },
    {
      title: 'Avg Response',
      dataIndex: 'avgResponse',
      key: 'avgResponse',
      render: (time: string) => (
        <span className={`metric-value ${getResponseTimeClass(time)}`}>{time}</span>
      ),
    },
    { title: 'Virtual Users', dataIndex: 'users', key: 'users' },
    { title: 'Date', dataIndex: 'date', key: 'date' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/p/${projectId}/performance/runs/${record.id}`)}>
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="performance-page">
      <PageHeader
        title="Performance Test Runs"
        subtitle="View performance test execution history"
        backTo={`/p/${projectId}/performance`}
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate(`/p/${projectId}/performance/create`)}>
            New Performance Test
          </Button>
        }
      />
      <Card className="performance-table-card">
        <Table
          dataSource={mockRuns}
          columns={columns}
          rowKey="id"
          className="performance-table"
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  );
};

export default PerformanceRunsPage;

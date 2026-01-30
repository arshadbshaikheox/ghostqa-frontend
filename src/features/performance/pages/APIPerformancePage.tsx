/**
 * API Performance Page
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, Table } from 'antd';
import { ApiOutlined, CheckCircleOutlined, WarningOutlined, RiseOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const mockData = [
  { endpoint: '/api/users', avg: '45ms', p95: '120ms', baseline: '50ms', status: 'normal' },
  { endpoint: '/api/orders', avg: '250ms', p95: '800ms', baseline: '100ms', status: 'regression' },
  { endpoint: '/api/products', avg: '35ms', p95: '80ms', baseline: '40ms', status: 'improved' },
];

const getStatusClass = (status: string) => {
  switch (status) {
    case 'normal': return 'good';
    case 'regression': return 'poor';
    case 'improved': return 'average';
    default: return '';
  }
};

const getResponseTimeClass = (time: string) => {
  const ms = parseInt(time);
  if (ms < 100) return 'fast';
  if (ms < 300) return 'medium';
  return 'slow';
};

export const APIPerformancePage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  const columns = [
    {
      title: 'Endpoint',
      dataIndex: 'endpoint',
      key: 'endpoint',
      render: (endpoint: string) => (
        <span style={{ fontWeight: 500, fontFamily: 'monospace', fontSize: 12, color: 'var(--premium-text-primary)' }}>
          {endpoint}
        </span>
      ),
    },
    {
      title: 'Avg Response',
      dataIndex: 'avg',
      key: 'avg',
      render: (time: string) => (
        <span className={`metric-value ${getResponseTimeClass(time)}`}>{time}</span>
      ),
    },
    {
      title: 'P95',
      dataIndex: 'p95',
      key: 'p95',
      render: (time: string) => (
        <span className={`metric-value ${getResponseTimeClass(time)}`}>{time}</span>
      ),
    },
    {
      title: 'Baseline',
      dataIndex: 'baseline',
      key: 'baseline',
      render: (time: string) => (
        <span className="metric-value" style={{ color: 'var(--premium-text-muted)' }}>{time}</span>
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
  ];

  return (
    <div className="performance-page">
      <PageHeader
        title="API Performance Metrics"
        subtitle="Monitor API endpoint response times and detect regressions"
        backTo={`/p/${projectId}/performance`}
      />

      {/* Stats Grid */}
      <div className="performance-stats">
        <div className="performance-stat">
          <div className="performance-stat-icon blue"><ApiOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Endpoints</div>
            <div className="performance-stat-value">3</div>
          </div>
        </div>
        <div className="performance-stat">
          <div className="performance-stat-icon green"><CheckCircleOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Normal</div>
            <div className="performance-stat-value green">1</div>
          </div>
        </div>
        <div className="performance-stat">
          <div className="performance-stat-icon red"><WarningOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Regressions</div>
            <div className="performance-stat-value" style={{ color: 'var(--premium-accent-red)' }}>1</div>
          </div>
        </div>
        <div className="performance-stat">
          <div className="performance-stat-icon cyan"><RiseOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Improved</div>
            <div className="performance-stat-value">1</div>
          </div>
        </div>
      </div>

      <Card className="performance-table-card">
        <Table
          dataSource={mockData}
          columns={columns}
          rowKey="endpoint"
          className="performance-table"
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default APIPerformancePage;

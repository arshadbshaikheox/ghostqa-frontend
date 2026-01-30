/**
 * Performance Run Detail Page
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, Table, Descriptions } from 'antd';
import { ThunderboltOutlined, ClockCircleOutlined, WarningOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const mockMetrics = [
  { metric: 'Response Time', current: '250ms', baseline: '100ms', threshold: '200ms', regression: true },
  { metric: 'Throughput', current: '150 req/s', baseline: '120 req/s', threshold: '100 req/s', regression: false },
];

export const PerformanceRunDetailPage: React.FC = () => {
  const { projectId, runId } = useParams<{ projectId: string; runId: string }>();

  const columns = [
    {
      title: 'Metric',
      dataIndex: 'metric',
      key: 'metric',
      render: (metric: string) => (
        <span style={{ fontWeight: 500, color: 'var(--premium-text-primary)' }}>{metric}</span>
      ),
    },
    {
      title: 'Current',
      dataIndex: 'current',
      key: 'current',
      render: (value: string) => (
        <span className="metric-value">{value}</span>
      ),
    },
    {
      title: 'Baseline',
      dataIndex: 'baseline',
      key: 'baseline',
      render: (value: string) => (
        <span className="metric-value" style={{ color: 'var(--premium-text-secondary)' }}>{value}</span>
      ),
    },
    {
      title: 'Threshold',
      dataIndex: 'threshold',
      key: 'threshold',
      render: (value: string) => (
        <span className="metric-value" style={{ color: 'var(--premium-text-muted)' }}>{value}</span>
      ),
    },
    {
      title: 'Status',
      key: 'status',
      render: (_: any, record: any) => (
        <span className={`perf-score ${record.regression ? 'poor' : 'good'}`} style={{ width: 'auto', height: 'auto', padding: '2px 8px', borderRadius: 4 }}>
          {record.regression ? 'REGRESSION' : 'OK'}
        </span>
      ),
    },
  ];

  return (
    <div className="performance-page">
      <PageHeader
        title={`Performance Run: ${runId}`}
        subtitle="View performance test metrics and results"
        backTo={`/p/${projectId}/performance/runs`}
      />

      {/* Stats Grid */}
      <div className="performance-stats">
        <div className="performance-stat">
          <div className="performance-stat-icon blue"><ThunderboltOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Run ID</div>
            <div className="performance-stat-value" style={{ fontSize: 14 }}>{runId}</div>
          </div>
        </div>
        <div className="performance-stat">
          <div className="performance-stat-icon amber"><WarningOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Status</div>
            <div className="performance-stat-value amber">REGRESSION</div>
          </div>
        </div>
        <div className="performance-stat">
          <div className="performance-stat-icon cyan"><ClockCircleOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Date</div>
            <div className="performance-stat-value" style={{ fontSize: 14 }}>2026-01-12</div>
          </div>
        </div>
        <div className="performance-stat">
          <div className="performance-stat-icon green"><CheckCircleOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Metrics Passed</div>
            <div className="performance-stat-value green">1/2</div>
          </div>
        </div>
      </div>

      <Card className="performance-table-card" style={{ marginBottom: 16 }}>
        <div style={{ padding: 16 }}>
          <Descriptions column={3} size="small">
            <Descriptions.Item label="Test Type">
              <span style={{ fontWeight: 500 }}>Load Test</span>
            </Descriptions.Item>
            <Descriptions.Item label="Virtual Users">
              <span className="metric-value">100</span>
            </Descriptions.Item>
            <Descriptions.Item label="Duration">
              <span className="metric-value">5 minutes</span>
            </Descriptions.Item>
          </Descriptions>
        </div>
      </Card>

      <Card className="performance-table-card" title="Metrics Comparison">
        <Table
          dataSource={mockMetrics}
          columns={columns}
          rowKey="metric"
          className="performance-table"
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default PerformanceRunDetailPage;

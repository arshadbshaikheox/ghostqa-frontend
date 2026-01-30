/**
 * UI Network Performance Page
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, Table } from 'antd';
import { GlobalOutlined, ClockCircleOutlined, ApiOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const mockData = [
  { flow: 'Login Flow', requests: 12, totalTime: '1.2s', criticalPath: '850ms' },
  { flow: 'Checkout Flow', requests: 28, totalTime: '3.5s', criticalPath: '2.1s' },
  { flow: 'Search Flow', requests: 8, totalTime: '650ms', criticalPath: '400ms' },
];

const getTimeClass = (time: string) => {
  const value = parseFloat(time);
  if (time.includes('ms')) {
    if (value < 500) return 'fast';
    if (value < 1000) return 'medium';
    return 'slow';
  }
  // seconds
  if (value < 1) return 'fast';
  if (value < 2) return 'medium';
  return 'slow';
};

export const UINetworkPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  const columns = [
    {
      title: 'Flow',
      dataIndex: 'flow',
      key: 'flow',
      render: (flow: string) => (
        <span style={{ fontWeight: 500, color: 'var(--premium-text-primary)' }}>{flow}</span>
      ),
    },
    {
      title: 'Requests',
      dataIndex: 'requests',
      key: 'requests',
      render: (count: number) => (
        <span className="metric-value">{count}</span>
      ),
    },
    {
      title: 'Total Time',
      dataIndex: 'totalTime',
      key: 'totalTime',
      render: (time: string) => (
        <span className={`metric-value ${getTimeClass(time)}`}>{time}</span>
      ),
    },
    {
      title: 'Critical Path',
      dataIndex: 'criticalPath',
      key: 'criticalPath',
      render: (time: string) => (
        <span className={`metric-value ${getTimeClass(time)}`}>{time}</span>
      ),
    },
  ];

  return (
    <div className="performance-page">
      <PageHeader
        title="UI Network Performance"
        subtitle="Track network calls and critical path during UI tests"
        backTo={`/p/${projectId}/performance`}
      />

      {/* Stats Grid */}
      <div className="performance-stats">
        <div className="performance-stat">
          <div className="performance-stat-icon blue"><GlobalOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">User Flows</div>
            <div className="performance-stat-value">3</div>
          </div>
        </div>
        <div className="performance-stat">
          <div className="performance-stat-icon green"><ApiOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Total Requests</div>
            <div className="performance-stat-value">48</div>
          </div>
        </div>
        <div className="performance-stat">
          <div className="performance-stat-icon cyan"><ClockCircleOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Avg Total Time</div>
            <div className="performance-stat-value">1.8s</div>
          </div>
        </div>
        <div className="performance-stat">
          <div className="performance-stat-icon amber"><ThunderboltOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Avg Critical Path</div>
            <div className="performance-stat-value">1.1s</div>
          </div>
        </div>
      </div>

      <Card className="performance-table-card">
        <Table
          dataSource={mockData}
          columns={columns}
          rowKey="flow"
          className="performance-table"
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default UINetworkPage;

/**
 * API Analytics Page
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, Table } from 'antd';
import { ApiOutlined, CheckCircleOutlined, ClockCircleOutlined, DatabaseOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const healthData = [
  { category: 'Auth Endpoints', count: 12, health: 100 },
  { category: 'User Endpoints', count: 24, health: 98 },
  { category: 'Order Endpoints', count: 18, health: 95 },
];

export const APIAnalyticsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  const columns = [
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (category: string) => (
        <span style={{ fontWeight: 500, color: 'var(--premium-text-primary)' }}>{category}</span>
      ),
    },
    {
      title: 'Endpoints',
      dataIndex: 'count',
      key: 'count',
    },
    {
      title: 'Health Rate',
      dataIndex: 'health',
      key: 'health',
      render: (rate: number) => (
        <span className={`analytics-stat-value ${rate >= 98 ? 'green' : rate >= 90 ? 'amber' : 'red'}`} style={{ fontSize: 14 }}>
          {rate}%
        </span>
      ),
    },
  ];

  return (
    <div className="analytics-page">
      <PageHeader
        title="API Analytics"
        subtitle="API endpoint health and performance metrics"
        backTo={`/p/${projectId}/analytics`}
      />

      {/* Stats Grid */}
      <div className="analytics-stats">
        <div className="analytics-stat">
          <div className="analytics-stat-icon blue"><ApiOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Total Tests</div>
            <div className="analytics-stat-value">1,456</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon green"><CheckCircleOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Health Rate</div>
            <div className="analytics-stat-value green">98.2%</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon cyan"><ClockCircleOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Avg Response</div>
            <div className="analytics-stat-value">85ms</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon purple"><DatabaseOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Endpoints</div>
            <div className="analytics-stat-value">54</div>
          </div>
        </div>
      </div>

      <Card className="analytics-table-card" title="Endpoint Health Breakdown">
        <Table
          dataSource={healthData}
          columns={columns}
          rowKey="category"
          className="analytics-table"
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default APIAnalyticsPage;

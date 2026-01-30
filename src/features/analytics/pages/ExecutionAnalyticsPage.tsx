/**
 * Execution Analytics Page
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, Table } from 'antd';
import { PlayCircleOutlined, CheckCircleOutlined, ClockCircleOutlined, LineChartOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const trendData = [
  { week: 'Week 1', runs: 45, passRate: 92 },
  { week: 'Week 2', runs: 52, passRate: 94 },
  { week: 'Week 3', runs: 48, passRate: 91 },
  { week: 'Week 4', runs: 56, passRate: 95 },
];

export const ExecutionAnalyticsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  const columns = [
    {
      title: 'Period',
      dataIndex: 'week',
      key: 'week',
      render: (week: string) => (
        <span style={{ fontWeight: 500, color: 'var(--premium-text-primary)' }}>{week}</span>
      ),
    },
    {
      title: 'Total Runs',
      dataIndex: 'runs',
      key: 'runs',
    },
    {
      title: 'Pass Rate',
      dataIndex: 'passRate',
      key: 'passRate',
      render: (rate: number) => (
        <span className={`analytics-stat-value ${rate >= 90 ? 'green' : rate >= 80 ? 'amber' : 'red'}`} style={{ fontSize: 14 }}>
          {rate}%
        </span>
      ),
    },
  ];

  return (
    <div className="analytics-page">
      <PageHeader
        title="Execution Analytics"
        subtitle="Test execution trends and metrics"
        backTo={`/p/${projectId}/analytics`}
      />

      {/* Stats Grid */}
      <div className="analytics-stats">
        <div className="analytics-stat">
          <div className="analytics-stat-icon blue"><PlayCircleOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Total Runs</div>
            <div className="analytics-stat-value">201</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon green"><CheckCircleOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Success Rate</div>
            <div className="analytics-stat-value green">93.5%</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon cyan"><ClockCircleOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Avg Duration</div>
            <div className="analytics-stat-value">4m 32s</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon purple"><LineChartOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Trend</div>
            <div className="analytics-stat-value green">+3%</div>
            <div className="trend-up">improving</div>
          </div>
        </div>
      </div>

      <Card className="analytics-table-card" title="Weekly Trends">
        <Table
          dataSource={trendData}
          columns={columns}
          rowKey="week"
          className="analytics-table"
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default ExecutionAnalyticsPage;

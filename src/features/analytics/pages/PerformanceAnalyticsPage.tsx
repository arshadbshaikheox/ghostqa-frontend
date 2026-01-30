/**
 * Performance Analytics Page
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, Empty } from 'antd';
import { ThunderboltOutlined, WarningOutlined, CheckCircleOutlined, RiseOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

export const PerformanceAnalyticsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  return (
    <div className="analytics-page">
      <PageHeader
        title="Performance Analytics"
        subtitle="Performance regression trends and baseline stability"
        backTo={`/p/${projectId}/analytics`}
      />

      {/* Stats Grid */}
      <div className="analytics-stats">
        <div className="analytics-stat">
          <div className="analytics-stat-icon amber"><WarningOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Regressions (30d)</div>
            <div className="analytics-stat-value amber">12</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon green"><CheckCircleOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Baseline Stability</div>
            <div className="analytics-stat-value green">89%</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon blue"><RiseOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Avg Improvement</div>
            <div className="analytics-stat-value">15%</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon cyan"><ThunderboltOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Tests Run</div>
            <div className="analytics-stat-value">234</div>
          </div>
        </div>
      </div>

      <Card className="analytics-chart-card" title="Performance Trends">
        <div style={{ padding: 24 }}>
          <Empty description="Performance trend charts will be displayed here after API integration" />
        </div>
      </Card>
    </div>
  );
};

export default PerformanceAnalyticsPage;

/**
 * Visual Analytics Page
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, Progress } from 'antd';
import { EyeOutlined, CheckCircleOutlined, WarningOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

export const VisualAnalyticsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  return (
    <div className="analytics-page">
      <PageHeader
        title="Visual Analytics"
        subtitle="Visual regression and stability metrics"
        backTo={`/p/${projectId}/analytics`}
      />

      {/* Stats Grid */}
      <div className="analytics-stats">
        <div className="analytics-stat">
          <div className="analytics-stat-icon blue"><EyeOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Total Comparisons</div>
            <div className="analytics-stat-value">892</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon green"><CheckCircleOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">No Change Rate</div>
            <div className="analytics-stat-value green">85%</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon amber"><WarningOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Structural Diffs</div>
            <div className="analytics-stat-value amber">24</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon red"><CloseCircleOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Critical Diffs</div>
            <div className="analytics-stat-value" style={{ color: 'var(--premium-accent-red)' }}>8</div>
          </div>
        </div>
      </div>

      <Card className="analytics-chart-card" title="Visual Stability">
        <div style={{ padding: 16 }}>
          <Progress percent={92} status="active" strokeColor="#8b5cf6" />
          <p style={{ marginTop: 12, color: 'var(--premium-text-secondary)', fontSize: 13, marginBottom: 0 }}>
            92% visual stability across all monitored pages
          </p>
        </div>
      </Card>
    </div>
  );
};

export default VisualAnalyticsPage;

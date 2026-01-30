/**
 * Analytics Overview Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Progress } from 'antd';
import { RiseOutlined, FallOutlined, ThunderboltOutlined, RobotOutlined, LineChartOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

export const AnalyticsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  return (
    <div className="analytics-page">
      <PageHeader
        title="Analytics"
        subtitle="Insights and metrics across your testing suite"
        showBackButton={false}
      />

      {/* Stats Grid */}
      <div className="analytics-stats">
        <div className="analytics-stat">
          <div className="analytics-stat-icon blue"><ThunderboltOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Brain Hit Rate</div>
            <div className="analytics-stat-value">87.5%</div>
            <div className="trend-up"><RiseOutlined /> +2.3% from last week</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon purple"><RobotOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Healing Rate</div>
            <div className="analytics-stat-value">23.8%</div>
            <div className="trend-up"><RiseOutlined /> +5.1% from last week</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon cyan"><LineChartOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Claude Usage</div>
            <div className="analytics-stat-value">1,247</div>
            <div className="trend-down"><FallOutlined /> -12% from last week</div>
          </div>
        </div>
        <div className="analytics-stat">
          <div className="analytics-stat-icon green"><CheckCircleOutlined /></div>
          <div className="analytics-stat-content">
            <div className="analytics-stat-label">Stability Index</div>
            <div className="analytics-stat-value green">94.2%</div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="analytics-grid">
        <Card
          className="analytics-chart-card"
          title="Execution Analytics"
          extra={<Button type="link" onClick={() => navigate(`/p/${projectId}/analytics/execution`)}>Details</Button>}
        >
          <div style={{ padding: 8 }}>
            <Progress percent={94} status="active" strokeColor="#3b82f6" />
            <p style={{ marginTop: 12, color: 'var(--premium-text-secondary)', fontSize: 13, marginBottom: 0 }}>
              94% test execution success rate
            </p>
          </div>
        </Card>
        <Card
          className="analytics-chart-card"
          title="API Analytics"
          extra={<Button type="link" onClick={() => navigate(`/p/${projectId}/analytics/api`)}>Details</Button>}
        >
          <div style={{ padding: 8 }}>
            <Progress percent={98} status="active" strokeColor="#10b981" />
            <p style={{ marginTop: 12, color: 'var(--premium-text-secondary)', fontSize: 13, marginBottom: 0 }}>
              98% API endpoint availability
            </p>
          </div>
        </Card>
      </div>

      <div className="analytics-grid">
        <Card
          className="analytics-chart-card"
          title="Performance Analytics"
          extra={<Button type="link" onClick={() => navigate(`/p/${projectId}/analytics/performance`)}>Details</Button>}
        >
          <div style={{ padding: 8 }}>
            <Progress percent={89} status="active" strokeColor="#f59e0b" />
            <p style={{ marginTop: 12, color: 'var(--premium-text-secondary)', fontSize: 13, marginBottom: 0 }}>
              89% performance benchmark compliance
            </p>
          </div>
        </Card>
        <Card
          className="analytics-chart-card"
          title="Visual Analytics"
          extra={<Button type="link" onClick={() => navigate(`/p/${projectId}/analytics/visual`)}>Details</Button>}
        >
          <div style={{ padding: 8 }}>
            <Progress percent={92} status="active" strokeColor="#8b5cf6" />
            <p style={{ marginTop: 12, color: 'var(--premium-text-secondary)', fontSize: 13, marginBottom: 0 }}>
              92% visual regression pass rate
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AnalyticsPage;

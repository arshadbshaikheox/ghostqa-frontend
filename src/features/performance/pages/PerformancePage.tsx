/**
 * Performance Overview Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Alert, Button, Space } from 'antd';
import { ThunderboltOutlined, WarningOutlined, CheckCircleOutlined, PlusOutlined, HistoryOutlined, ClockCircleOutlined, ApiOutlined, GlobalOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

export const PerformancePage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  return (
    <div className="performance-page">
      <PageHeader
        title="Performance Testing"
        subtitle="Monitor and analyze application performance"
        showBackButton={false}
        extra={
          <Space>
            <Button icon={<HistoryOutlined />} onClick={() => navigate(`/p/${projectId}/performance/runs`)}>
              View Runs
            </Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate(`/p/${projectId}/performance/create`)}>
              Run Performance Test
            </Button>
          </Space>
        }
      />

      <Alert
        message="2 performance regressions detected in the last 24 hours"
        type="warning"
        showIcon
        icon={<WarningOutlined />}
        style={{ marginBottom: 16, borderRadius: 8 }}
      />

      {/* Stats Grid */}
      <div className="performance-stats">
        <div className="performance-stat">
          <div className="performance-stat-icon blue"><ThunderboltOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Tests Run</div>
            <div className="performance-stat-value">234</div>
          </div>
        </div>
        <div className="performance-stat">
          <div className="performance-stat-icon amber"><WarningOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Regressions</div>
            <div className="performance-stat-value amber">5</div>
          </div>
        </div>
        <div className="performance-stat">
          <div className="performance-stat-icon green"><CheckCircleOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Baseline Health</div>
            <div className="performance-stat-value green">96%</div>
          </div>
        </div>
        <div className="performance-stat">
          <div className="performance-stat-icon cyan"><ClockCircleOutlined /></div>
          <div className="performance-stat-content">
            <div className="performance-stat-label">Avg Response</div>
            <div className="performance-stat-value">125ms</div>
          </div>
        </div>
      </div>

      {/* Performance Modules */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card
          className="performance-table-card"
          title={
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ApiOutlined /> API Performance
            </span>
          }
          extra={<Button type="link" onClick={() => navigate(`/p/${projectId}/performance/api`)}>View Details</Button>}
        >
          <div style={{ padding: 16 }}>
            <p style={{ color: 'var(--premium-text-secondary)', fontSize: 13, margin: 0 }}>
              Monitor API endpoint response times and detect regressions
            </p>
          </div>
        </Card>
        <Card
          className="performance-table-card"
          title={
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <GlobalOutlined /> UI Network Performance
            </span>
          }
          extra={<Button type="link" onClick={() => navigate(`/p/${projectId}/performance/ui-network`)}>View Details</Button>}
        >
          <div style={{ padding: 16 }}>
            <p style={{ color: 'var(--premium-text-secondary)', fontSize: 13, margin: 0 }}>
              Track network calls and critical path during UI tests
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PerformancePage;

/**
 * Visual Validation Overview Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Progress, Space } from 'antd';
import { EyeOutlined, CheckCircleOutlined, WarningOutlined, PlusOutlined, HistoryOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

export const VisualPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  return (
    <div className="visual-page">
      <PageHeader
        title="Visual Validation"
        subtitle="Compare screenshots and detect visual changes"
        showBackButton={false}
        extra={
          <Space>
            <Button icon={<HistoryOutlined />} onClick={() => navigate(`/p/${projectId}/visual/runs`)}>
              View Runs
            </Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate(`/p/${projectId}/visual/create`)}>
              Run Visual Test
            </Button>
          </Space>
        }
      />

      {/* Stats Grid */}
      <div className="visual-stats">
        <div className="visual-stat">
          <div className="visual-stat-icon blue"><EyeOutlined /></div>
          <div className="visual-stat-content">
            <div className="visual-stat-label">Total Comparisons</div>
            <div className="visual-stat-value">245</div>
          </div>
        </div>
        <div className="visual-stat">
          <div className="visual-stat-icon green"><CheckCircleOutlined /></div>
          <div className="visual-stat-content">
            <div className="visual-stat-label">No Change</div>
            <div className="visual-stat-value green">210</div>
          </div>
        </div>
        <div className="visual-stat">
          <div className="visual-stat-icon amber"><WarningOutlined /></div>
          <div className="visual-stat-content">
            <div className="visual-stat-label">Structural</div>
            <div className="visual-stat-value amber">8</div>
          </div>
        </div>
        <div className="visual-stat">
          <div className="visual-stat-icon red"><CloseCircleOutlined /></div>
          <div className="visual-stat-content">
            <div className="visual-stat-label">Critical</div>
            <div className="visual-stat-value red">2</div>
          </div>
        </div>
      </div>

      <Card title="Stability Score" className="visual-table-card">
        <div style={{ padding: 16 }}>
          <Progress percent={92} status="active" strokeColor="#10b981" />
          <p style={{ marginTop: 12, color: 'var(--premium-text-secondary)', fontSize: 13 }}>
            92% of visual tests passed without changes
          </p>
        </div>
      </Card>
    </div>
  );
};

export default VisualPage;

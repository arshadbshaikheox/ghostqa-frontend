/**
 * Bug Detail Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Typography, Button, Descriptions, Empty, Divider } from 'antd';
import { LinkOutlined, BugOutlined, ClockCircleOutlined, ExclamationCircleOutlined, FileSearchOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const { Title, Paragraph } = Typography;

export const BugDetailPage: React.FC = () => {
  const { projectId, bugId } = useParams<{ projectId: string; bugId: string }>();
  const navigate = useNavigate();

  return (
    <div className="bugs-page">
      <PageHeader
        title={`Bug: ${bugId}`}
        subtitle="View bug details and linked evidence"
        backTo={`/p/${projectId}/bugs`}
      />

      {/* Stats Grid */}
      <div className="bugs-stats">
        <div className="bugs-stat">
          <div className="bugs-stat-icon red"><BugOutlined /></div>
          <div className="bugs-stat-content">
            <div className="bugs-stat-label">Status</div>
            <div className="bugs-stat-value" style={{ color: 'var(--premium-accent-red)' }}>OPEN</div>
          </div>
        </div>
        <div className="bugs-stat">
          <div className="bugs-stat-icon amber"><ExclamationCircleOutlined /></div>
          <div className="bugs-stat-content">
            <div className="bugs-stat-label">Severity</div>
            <div className="bugs-stat-value amber">HIGH</div>
          </div>
        </div>
        <div className="bugs-stat">
          <div className="bugs-stat-icon blue"><ClockCircleOutlined /></div>
          <div className="bugs-stat-content">
            <div className="bugs-stat-label">Created</div>
            <div className="bugs-stat-value" style={{ fontSize: 14 }}>2026-01-12</div>
          </div>
        </div>
        <div className="bugs-stat">
          <div className="bugs-stat-icon green"><FileSearchOutlined /></div>
          <div className="bugs-stat-content">
            <div className="bugs-stat-label">Linked Run</div>
            <div className="bugs-stat-value" style={{ fontSize: 14 }}>run-001</div>
          </div>
        </div>
      </div>

      <Card className="bugs-table-card" style={{ marginBottom: 16 }}>
        <div style={{ padding: 16 }}>
          <Title level={4} style={{ marginBottom: 16, color: 'var(--premium-text-primary)' }}>
            Login button not responsive on mobile devices
          </Title>
          <Descriptions column={2} size="small">
            <Descriptions.Item label="Status">
              <span className="bug-status open">OPEN</span>
            </Descriptions.Item>
            <Descriptions.Item label="Severity">
              <span className="bug-priority high">HIGH</span>
            </Descriptions.Item>
            <Descriptions.Item label="Created">
              <span style={{ color: 'var(--premium-text-secondary)' }}>2026-01-12 10:30</span>
            </Descriptions.Item>
            <Descriptions.Item label="Updated">
              <span style={{ color: 'var(--premium-text-secondary)' }}>2026-01-12 14:20</span>
            </Descriptions.Item>
            <Descriptions.Item label="Linked Run">
              <a onClick={() => navigate(`/p/${projectId}/runs/run-001`)} style={{ color: 'var(--premium-accent-blue)' }}>run-001</a>
            </Descriptions.Item>
            <Descriptions.Item label="Linked Step">
              <a onClick={() => navigate(`/p/${projectId}/runs/run-001/steps/st-003`)} style={{ color: 'var(--premium-accent-blue)' }}>st-003</a>
            </Descriptions.Item>
          </Descriptions>

          <Divider />

          <Title level={5} style={{ marginBottom: 8, color: 'var(--premium-text-primary)' }}>Summary</Title>
          <Paragraph style={{ color: 'var(--premium-text-secondary)', marginBottom: 0 }}>
            The login button on the login page is not responding to tap events on mobile devices (iOS Safari, Chrome Mobile).
            Desktop browsers work correctly. This appears to be a touch event handling issue.
          </Paragraph>
        </div>
      </Card>

      <Card className="bugs-table-card" title="Evidence" style={{ marginBottom: 16 }}>
        <div style={{ padding: 24 }}>
          <Empty description="Screenshots and logs will appear here" />
        </div>
      </Card>

      <Card className="bugs-table-card" title="External Tracker">
        <div style={{ padding: 16 }}>
          <Button icon={<LinkOutlined />}>Open in Jira (PROJ-123)</Button>
        </div>
      </Card>
    </div>
  );
};

export default BugDetailPage;

/**
 * Artifact Detail Page
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, Descriptions, Button } from 'antd';
import { DownloadOutlined, FileTextOutlined, ClockCircleOutlined, DatabaseOutlined, CodeOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

export const ArtifactDetailPage: React.FC = () => {
  const { projectId, artifactId } = useParams<{ projectId: string; artifactId: string }>();

  const artifact = {
    id: artifactId,
    name: 'login.feature',
    type: 'feature_file',
    size: '2.3 KB',
    uploadedAt: '2026-01-12',
    content: `Feature: User Login\n  Scenario: Valid login\n    Given I am on login page\n    When I enter credentials\n    Then I should see dashboard`,
  };

  return (
    <div className="artifacts-page">
      <PageHeader
        title={artifact.name}
        subtitle="View artifact details and content"
        backTo={`/p/${projectId}/artifacts`}
      />

      {/* Stats Grid */}
      <div className="artifacts-stats">
        <div className="artifacts-stat">
          <div className="artifacts-stat-icon blue"><FileTextOutlined /></div>
          <div className="artifacts-stat-content">
            <div className="artifacts-stat-label">Type</div>
            <div className="artifacts-stat-value" style={{ fontSize: 14 }}>Feature File</div>
          </div>
        </div>
        <div className="artifacts-stat">
          <div className="artifacts-stat-icon purple"><DatabaseOutlined /></div>
          <div className="artifacts-stat-content">
            <div className="artifacts-stat-label">Size</div>
            <div className="artifacts-stat-value">{artifact.size}</div>
          </div>
        </div>
        <div className="artifacts-stat">
          <div className="artifacts-stat-icon green"><ClockCircleOutlined /></div>
          <div className="artifacts-stat-content">
            <div className="artifacts-stat-label">Uploaded</div>
            <div className="artifacts-stat-value" style={{ fontSize: 14 }}>{artifact.uploadedAt}</div>
          </div>
        </div>
        <div className="artifacts-stat">
          <div className="artifacts-stat-icon amber"><CodeOutlined /></div>
          <div className="artifacts-stat-content">
            <div className="artifacts-stat-label">Scenarios</div>
            <div className="artifacts-stat-value">1</div>
          </div>
        </div>
      </div>

      <Card className="artifacts-table-card" style={{ marginBottom: 16 }}>
        <div style={{ padding: 16 }}>
          <Descriptions column={3} size="small">
            <Descriptions.Item label="File Name">
              <span style={{ fontWeight: 500 }}>{artifact.name}</span>
            </Descriptions.Item>
            <Descriptions.Item label="Type">
              <span className="artifact-type-tag">{artifact.type.replace('_', ' ')}</span>
            </Descriptions.Item>
            <Descriptions.Item label="Artifact ID">
              <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{artifact.id}</span>
            </Descriptions.Item>
          </Descriptions>
        </div>
      </Card>

      <Card
        className="artifacts-table-card"
        title="Content Preview"
        extra={<Button icon={<DownloadOutlined />}>Download</Button>}
      >
        <div style={{ padding: 16 }}>
          <pre style={{
            background: 'var(--premium-bg-subtle)',
            padding: 16,
            borderRadius: 6,
            fontFamily: 'monospace',
            fontSize: 13,
            lineHeight: 1.6,
            margin: 0,
            color: 'var(--premium-text-primary)',
            overflow: 'auto',
          }}>
            {artifact.content}
          </pre>
        </div>
      </Card>
    </div>
  );
};

export default ArtifactDetailPage;

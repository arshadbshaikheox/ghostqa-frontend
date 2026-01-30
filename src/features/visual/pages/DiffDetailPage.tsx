/**
 * Visual Diff Detail Page
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, Empty, Descriptions } from 'antd';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

export const DiffDetailPage: React.FC = () => {
  const { diffId } = useParams<{ projectId: string; diffId: string }>();

  return (
    <div className="visual-page">
      <PageHeader
        title={`Visual Diff: ${diffId}`}
        subtitle="Compare baseline and current screenshots"
      />

      <Card className="visual-table-card" style={{ marginBottom: 16 }}>
        <div style={{ padding: 16 }}>
          <Descriptions column={3} size="small">
            <Descriptions.Item label="Page">
              <span style={{ fontWeight: 500 }}>Dashboard</span>
            </Descriptions.Item>
            <Descriptions.Item label="URL">
              <span style={{ fontFamily: 'monospace', fontSize: 12 }}>/dashboard</span>
            </Descriptions.Item>
            <Descriptions.Item label="Classification">
              <span className="diff-status new">STRUCTURAL</span>
            </Descriptions.Item>
            <Descriptions.Item label="Diff Percentage">
              <span className="diff-percent high">15.8%</span>
            </Descriptions.Item>
            <Descriptions.Item label="Decision">
              <span className="diff-status new">REVIEW</span>
            </Descriptions.Item>
          </Descriptions>
        </div>
      </Card>

      <div className="screenshot-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="screenshot-card">
          <div className="screenshot-card-header">Before (Baseline)</div>
          <div className="screenshot-card-body">
            <div style={{ background: 'var(--premium-bg-subtle)', height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6 }}>
              <Empty description="Baseline screenshot" />
            </div>
          </div>
        </div>
        <div className="screenshot-card">
          <div className="screenshot-card-header">After (Current)</div>
          <div className="screenshot-card-body">
            <div style={{ background: 'rgba(239, 68, 68, 0.05)', height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6 }}>
              <Empty description="Current screenshot" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiffDetailPage;

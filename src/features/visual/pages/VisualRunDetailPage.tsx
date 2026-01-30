/**
 * Visual Run Detail Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Button } from 'antd';
import { EyeOutlined, CheckCircleOutlined, WarningOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const mockDiffs = [
  { id: 'diff-001', page: 'Homepage', classification: 'no_change', diffPercent: 0, action: 'Pass' },
  { id: 'diff-002', page: 'Login Page', classification: 'cosmetic', diffPercent: 2.5, action: 'Pass' },
  { id: 'diff-003', page: 'Dashboard', classification: 'structural', diffPercent: 15.8, action: 'Review' },
];

const getClassificationClass = (classification: string) => {
  switch (classification) {
    case 'no_change': return 'passed';
    case 'cosmetic': return 'new';
    case 'structural': return 'new';
    case 'critical': return 'failed';
    default: return '';
  }
};

const getDiffClass = (diff: number) => {
  if (diff === 0) return 'low';
  if (diff < 5) return 'medium';
  return 'high';
};

export const VisualRunDetailPage: React.FC = () => {
  const { projectId, runId } = useParams<{ projectId: string; runId: string }>();
  const navigate = useNavigate();

  const columns = [
    {
      title: 'Page',
      dataIndex: 'page',
      key: 'page',
      render: (page: string) => (
        <span style={{ fontWeight: 500, color: 'var(--premium-text-primary)' }}>{page}</span>
      ),
    },
    {
      title: 'Classification',
      dataIndex: 'classification',
      key: 'classification',
      render: (classification: string) => (
        <span className={`diff-status ${getClassificationClass(classification)}`}>
          {classification.replace('_', ' ').toUpperCase()}
        </span>
      ),
    },
    {
      title: 'Diff %',
      dataIndex: 'diffPercent',
      key: 'diffPercent',
      render: (diff: number) => (
        <span className={`diff-percent ${getDiffClass(diff)}`}>{diff}%</span>
      ),
    },
    { title: 'Action', dataIndex: 'action', key: 'action' },
    {
      title: '',
      key: 'view',
      render: (_: any, record: any) => (
        <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/p/${projectId}/visual/diffs/${record.id}`)}>
          View Diff
        </Button>
      ),
    },
  ];

  return (
    <div className="visual-page">
      <PageHeader
        title={`Visual Run: ${runId}`}
        subtitle="Review visual comparison results"
        backTo={`/p/${projectId}/visual/runs`}
      />

      {/* Stats Grid */}
      <div className="visual-stats">
        <div className="visual-stat">
          <div className="visual-stat-icon blue"><EyeOutlined /></div>
          <div className="visual-stat-content">
            <div className="visual-stat-label">Total Pages</div>
            <div className="visual-stat-value">3</div>
          </div>
        </div>
        <div className="visual-stat">
          <div className="visual-stat-icon green"><CheckCircleOutlined /></div>
          <div className="visual-stat-content">
            <div className="visual-stat-label">No Change</div>
            <div className="visual-stat-value green">1</div>
          </div>
        </div>
        <div className="visual-stat">
          <div className="visual-stat-icon amber"><WarningOutlined /></div>
          <div className="visual-stat-content">
            <div className="visual-stat-label">Needs Review</div>
            <div className="visual-stat-value amber">2</div>
          </div>
        </div>
        <div className="visual-stat">
          <div className="visual-stat-icon red"><CloseCircleOutlined /></div>
          <div className="visual-stat-content">
            <div className="visual-stat-label">Critical</div>
            <div className="visual-stat-value red">0</div>
          </div>
        </div>
      </div>

      <Card className="visual-table-card">
        <Table
          dataSource={mockDiffs}
          columns={columns}
          rowKey="id"
          className="visual-table"
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default VisualRunDetailPage;

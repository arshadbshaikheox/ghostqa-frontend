/**
 * Visual Runs Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Button } from 'antd';
import { EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const mockRuns = [
  { id: 'vis-001', name: 'Homepage Check', status: 'passed', pages: 5, changes: 0, date: '2026-01-12' },
  { id: 'vis-002', name: 'Full Site Scan', status: 'warning', pages: 24, changes: 3, date: '2026-01-11' },
];

const getStatusClass = (status: string) => {
  switch (status) {
    case 'passed': return 'passed';
    case 'warning': return 'new';
    case 'failed': return 'failed';
    default: return '';
  }
};

export const VisualRunsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => (
        <span style={{ fontWeight: 500, color: 'var(--premium-text-primary)' }}>{name}</span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <span className={`diff-status ${getStatusClass(status)}`}>
          {status.toUpperCase()}
        </span>
      ),
    },
    { title: 'Pages', dataIndex: 'pages', key: 'pages' },
    {
      title: 'Changes',
      dataIndex: 'changes',
      key: 'changes',
      render: (changes: number) => (
        <span className={`diff-percent ${changes === 0 ? 'low' : changes < 5 ? 'medium' : 'high'}`}>
          {changes}
        </span>
      ),
    },
    { title: 'Date', dataIndex: 'date', key: 'date' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/p/${projectId}/visual/runs/${record.id}`)}>
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="visual-page">
      <PageHeader
        title="Visual Test Runs"
        subtitle="View visual regression test history"
        backTo={`/p/${projectId}/visual`}
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate(`/p/${projectId}/visual/create`)}>
            New Visual Test
          </Button>
        }
      />
      <Card className="visual-table-card">
        <Table
          dataSource={mockRuns}
          columns={columns}
          rowKey="id"
          className="visual-table"
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  );
};

export default VisualRunsPage;

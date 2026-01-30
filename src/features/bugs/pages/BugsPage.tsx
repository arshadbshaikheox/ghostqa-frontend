/**
 * Bugs Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Select, Space, Button } from 'antd';
import { BugOutlined, ExclamationCircleOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const mockBugs = [
  { id: 'bug-001', title: 'Login button not responsive', severity: 'high', status: 'open', createdAt: '2026-01-12' },
  { id: 'bug-002', title: 'Missing validation message', severity: 'medium', status: 'in_progress', createdAt: '2026-01-11' },
  { id: 'bug-003', title: 'Layout shift on mobile', severity: 'low', status: 'resolved', createdAt: '2026-01-10' },
];

export const BugsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  // Calculate stats
  const openBugs = mockBugs.filter(b => b.status === 'open').length;
  const inProgressBugs = mockBugs.filter(b => b.status === 'in_progress').length;
  const resolvedBugs = mockBugs.filter(b => b.status === 'resolved').length;

  return (
    <div className="bugs-page">
      <PageHeader title="Bugs" subtitle="Track and manage bugs from test runs" showBackButton={false} />

      {/* Stats Grid */}
      <div className="bugs-stats">
        <div className="bugs-stat">
          <div className="bugs-stat-icon blue"><BugOutlined /></div>
          <div className="bugs-stat-content">
            <div className="bugs-stat-label">Total Bugs</div>
            <div className="bugs-stat-value">{mockBugs.length}</div>
          </div>
        </div>
        <div className="bugs-stat">
          <div className="bugs-stat-icon red"><ExclamationCircleOutlined /></div>
          <div className="bugs-stat-content">
            <div className="bugs-stat-label">Open</div>
            <div className="bugs-stat-value red">{openBugs}</div>
          </div>
        </div>
        <div className="bugs-stat">
          <div className="bugs-stat-icon amber"><ClockCircleOutlined /></div>
          <div className="bugs-stat-content">
            <div className="bugs-stat-label">In Progress</div>
            <div className="bugs-stat-value amber">{inProgressBugs}</div>
          </div>
        </div>
        <div className="bugs-stat">
          <div className="bugs-stat-icon green"><CheckCircleOutlined /></div>
          <div className="bugs-stat-content">
            <div className="bugs-stat-label">Resolved</div>
            <div className="bugs-stat-value green">{resolvedBugs}</div>
          </div>
        </div>
      </div>

      <Card className="bugs-table-card">
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--premium-border-light)' }}>
          <Space>
            <Select placeholder="Status" style={{ width: 150 }} allowClear>
              <Select.Option value="open">Open</Select.Option>
              <Select.Option value="in_progress">In Progress</Select.Option>
              <Select.Option value="resolved">Resolved</Select.Option>
            </Select>
            <Select placeholder="Severity" style={{ width: 150 }} allowClear>
              <Select.Option value="critical">Critical</Select.Option>
              <Select.Option value="high">High</Select.Option>
              <Select.Option value="medium">Medium</Select.Option>
              <Select.Option value="low">Low</Select.Option>
            </Select>
          </Space>
        </div>
        <Table
          dataSource={mockBugs}
          className="bugs-table"
          columns={[
            {
              title: 'ID',
              dataIndex: 'id',
              key: 'id',
              width: 100,
              render: (id: string) => <span className="bug-id">{id}</span>
            },
            {
              title: 'Title',
              dataIndex: 'title',
              key: 'title',
              render: (title: string) => <span className="bug-title">{title}</span>
            },
            {
              title: 'Severity',
              dataIndex: 'severity',
              key: 'severity',
              render: (s: string) => <span className={`bug-priority ${s}`}>{s.toUpperCase()}</span>
            },
            {
              title: 'Status',
              dataIndex: 'status',
              key: 'status',
              render: (s: string) => <span className={`bug-status ${s.replace('_', '-')}`}>{s.replace('_', ' ').toUpperCase()}</span>
            },
            { title: 'Created', dataIndex: 'createdAt', key: 'createdAt' },
            {
              title: 'Actions',
              key: 'actions',
              render: (_: any, r: any) => (
                <Button type="link" size="small" onClick={() => navigate(`/p/${projectId}/bugs/${r.id}`)}>
                  View
                </Button>
              )
            },
          ]}
          rowKey="id"
        />
      </Card>
    </div>
  );
};

export default BugsPage;

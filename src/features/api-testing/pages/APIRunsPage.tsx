/**
 * API Runs Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Button, Card } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const mockRuns = [
  { id: 'api-001', name: 'Health Check', status: 'passed', endpoints: 24, passRate: '100%', date: '2026-01-12' },
  { id: 'api-002', name: 'Regression', status: 'failed', endpoints: 56, passRate: '91%', date: '2026-01-11' },
  { id: 'api-003', name: 'Smoke Test', status: 'passed', endpoints: 12, passRate: '100%', date: '2026-01-10' },
];

export const APIRunsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  return (
    <div className="api-testing-page">
      <PageHeader
        title="API Test Runs"
        subtitle="View API test execution history"
        showBackButton={false}
      />
      <Card className="api-table-card">
        <Table
          dataSource={mockRuns}
          className="api-table"
          columns={[
            { title: 'Name', dataIndex: 'name', key: 'name', render: (name: string) => <span className="run-name">{name}</span> },
            { title: 'Status', dataIndex: 'status', key: 'status', render: (s: string) => <span className={`api-status ${s}`}>{s.toUpperCase()}</span> },
            { title: 'Endpoints', dataIndex: 'endpoints', key: 'endpoints' },
            { title: 'Pass Rate', dataIndex: 'passRate', key: 'passRate' },
            { title: 'Date', dataIndex: 'date', key: 'date', render: (d: string) => <span className="run-date">{d}</span> },
            { title: 'Actions', key: 'actions', render: (_: any, r: any) => (
              <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/p/${projectId}/api/runs/${r.id}`)} className="api-action-btn">
                View
              </Button>
            )},
          ]}
          rowKey="id"
        />
      </Card>
    </div>
  );
};

export default APIRunsPage;

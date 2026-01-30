/**
 * API Testing Overview Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Button, Space } from 'antd';
import { ApiOutlined, CheckCircleOutlined, CloseCircleOutlined, SyncOutlined, HistoryOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const recentRuns = [
  { id: 'api-001', name: 'API Health Check', status: 'passed', endpoints: 24, date: '2026-01-12' },
  { id: 'api-002', name: 'Regression Suite', status: 'failed', endpoints: 56, date: '2026-01-11' },
];

export const APITestingPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  return (
    <div className="api-testing-page">
      <PageHeader
        title="API Testing"
        subtitle="Manage and run API tests"
        showBackButton={false}
        extra={
          <Space>
            <Button icon={<HistoryOutlined />} onClick={() => navigate(`/p/${projectId}/api-testing/runs`)}>
              View Runs
            </Button>
            <Button type="primary" onClick={() => window.open(`/p/${projectId}/api-testing/create`, '_blank')}>
              Create API Test
            </Button>
          </Space>
        }
      />

      {/* Stats Grid */}
      <div className="api-stats">
        <div className="api-stat">
          <div className="api-stat-icon blue"><ApiOutlined /></div>
          <div className="api-stat-content">
            <div className="api-stat-label">Total Endpoints</div>
            <div className="api-stat-value">86</div>
          </div>
        </div>
        <div className="api-stat">
          <div className="api-stat-icon green"><CheckCircleOutlined /></div>
          <div className="api-stat-content">
            <div className="api-stat-label">Healthy</div>
            <div className="api-stat-value green">78</div>
          </div>
        </div>
        <div className="api-stat">
          <div className="api-stat-icon red"><CloseCircleOutlined /></div>
          <div className="api-stat-content">
            <div className="api-stat-label">Broken</div>
            <div className="api-stat-value red">5</div>
          </div>
        </div>
        <div className="api-stat">
          <div className="api-stat-icon purple"><SyncOutlined /></div>
          <div className="api-stat-content">
            <div className="api-stat-label">Healed</div>
            <div className="api-stat-value purple">3</div>
          </div>
        </div>
      </div>

      <Card title="Recent API Runs" className="api-table-card">
        <Table
          dataSource={recentRuns}
          className="api-table"
          columns={[
            { title: 'Name', dataIndex: 'name', key: 'name', render: (name: string) => <span className="run-name">{name}</span> },
            { title: 'Status', dataIndex: 'status', key: 'status', render: (s: string) => <span className={`api-status ${s}`}>{s.toUpperCase()}</span> },
            { title: 'Endpoints', dataIndex: 'endpoints', key: 'endpoints' },
            { title: 'Date', dataIndex: 'date', key: 'date', render: (d: string) => <span className="run-date">{d}</span> },
          ]}
          rowKey="id"
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default APITestingPage;

/**
 * API Run Detail Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Typography, Button } from 'antd';
import { ArrowLeftOutlined, ApiOutlined, CheckCircleOutlined, CloseCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import '../styles.css';

const { Title } = Typography;

const mockEndpoints = [
  { id: 'ep-001', method: 'GET', endpoint: '/api/users', status: 'healthy', responseTime: '45ms', statusCode: 200 },
  { id: 'ep-002', method: 'POST', endpoint: '/api/users', status: 'healthy', responseTime: '120ms', statusCode: 201 },
  { id: 'ep-003', method: 'GET', endpoint: '/api/orders', status: 'broken', responseTime: '2500ms', statusCode: 500 },
];

const getResponseTimeClass = (time: string) => {
  const ms = parseInt(time);
  if (ms < 100) return 'fast';
  if (ms < 500) return 'medium';
  return 'slow';
};

const getStatusCodeClass = (code: number) => {
  if (code >= 200 && code < 300) return 'success';
  if (code >= 300 && code < 400) return 'redirect';
  if (code >= 400 && code < 500) return 'client-error';
  return 'server-error';
};

export const APIRunDetailPage: React.FC = () => {
  const { projectId, runId } = useParams<{ projectId: string; runId: string }>();
  const navigate = useNavigate();

  return (
    <div className="api-testing-page">
      <div className="api-page-header">
        <Title level={3} className="api-page-title">API Run: {runId}</Title>
      </div>

      {/* Stats Grid */}
      <div className="api-stats">
        <div className="api-stat">
          <div className="api-stat-icon blue"><ApiOutlined /></div>
          <div className="api-stat-content">
            <div className="api-stat-label">Endpoints</div>
            <div className="api-stat-value">24</div>
          </div>
        </div>
        <div className="api-stat">
          <div className="api-stat-icon green"><CheckCircleOutlined /></div>
          <div className="api-stat-content">
            <div className="api-stat-label">Healthy</div>
            <div className="api-stat-value green">22</div>
          </div>
        </div>
        <div className="api-stat">
          <div className="api-stat-icon red"><CloseCircleOutlined /></div>
          <div className="api-stat-content">
            <div className="api-stat-label">Broken</div>
            <div className="api-stat-value red">2</div>
          </div>
        </div>
        <div className="api-stat">
          <div className="api-stat-icon cyan"><ClockCircleOutlined /></div>
          <div className="api-stat-content">
            <div className="api-stat-label">Avg Response</div>
            <div className="api-stat-value">85ms</div>
          </div>
        </div>
      </div>

      <Card title="Endpoints" className="api-table-card">
        <Table
          dataSource={mockEndpoints}
          className="api-table"
          columns={[
            {
              title: 'Method',
              dataIndex: 'method',
              key: 'method',
              render: (m: string) => <span className={`http-method ${m.toLowerCase()}`}>{m}</span>
            },
            {
              title: 'Endpoint',
              dataIndex: 'endpoint',
              key: 'endpoint',
              render: (e: string) => <span className="endpoint-path">{e}</span>
            },
            {
              title: 'Status',
              dataIndex: 'status',
              key: 'status',
              render: (s: string) => <span className={`api-status ${s}`}>{s.toUpperCase()}</span>
            },
            {
              title: 'Response Time',
              dataIndex: 'responseTime',
              key: 'responseTime',
              render: (t: string) => <span className={`response-time ${getResponseTimeClass(t)}`}>{t}</span>
            },
            {
              title: 'Status Code',
              dataIndex: 'statusCode',
              key: 'statusCode',
              render: (c: number) => <span className={`status-code ${getStatusCodeClass(c)}`}>{c}</span>
            },
            {
              title: 'Actions',
              key: 'actions',
              render: (_: any, r: any) => (
                <Button type="link" onClick={() => navigate(`/p/${projectId}/api/endpoints/${r.id}/history`)} className="api-action-btn">
                  History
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

export default APIRunDetailPage;

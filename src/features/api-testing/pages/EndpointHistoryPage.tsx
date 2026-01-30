/**
 * Endpoint History Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Typography, Button, Descriptions } from 'antd';
import { ArrowLeftOutlined, HistoryOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import '../styles.css';

const { Title } = Typography;

const mockHistory = [
  { id: '1', date: '2026-01-12', status: 'healthy', responseTime: '45ms', statusCode: 200 },
  { id: '2', date: '2026-01-11', status: 'healthy', responseTime: '52ms', statusCode: 200 },
  { id: '3', date: '2026-01-10', status: 'broken', responseTime: '3200ms', statusCode: 500 },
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

export const EndpointHistoryPage: React.FC = () => {
  useParams<{ projectId: string; endpointId: string }>();
  const navigate = useNavigate();

  return (
    <div className="api-testing-page">
      <div className="api-page-header">
        <Title level={3} className="api-page-title">Endpoint History</Title>
      </div>

      <Card className="generation-form-card" style={{ marginBottom: 16 }}>
        <Descriptions column={3} size="small">
          <Descriptions.Item label="Method">
            <span className="http-method get">GET</span>
          </Descriptions.Item>
          <Descriptions.Item label="Endpoint">
            <span className="endpoint-path">/api/users</span>
          </Descriptions.Item>
          <Descriptions.Item label="Stability Score">
            <span style={{ color: 'var(--premium-accent-green)', fontWeight: 600 }}>95%</span>
          </Descriptions.Item>
        </Descriptions>
      </Card>

      {/* Stats Grid */}
      <div className="api-stats" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="api-stat">
          <div className="api-stat-icon blue"><HistoryOutlined /></div>
          <div className="api-stat-content">
            <div className="api-stat-label">Total Tests</div>
            <div className="api-stat-value">156</div>
          </div>
        </div>
        <div className="api-stat">
          <div className="api-stat-icon green"><CheckCircleOutlined /></div>
          <div className="api-stat-content">
            <div className="api-stat-label">Success Rate</div>
            <div className="api-stat-value green">98.5%</div>
          </div>
        </div>
        <div className="api-stat">
          <div className="api-stat-icon cyan"><ClockCircleOutlined /></div>
          <div className="api-stat-content">
            <div className="api-stat-label">Avg Response</div>
            <div className="api-stat-value">48ms</div>
          </div>
        </div>
      </div>

      <Card title="Test History" className="api-table-card">
        <Table
          dataSource={mockHistory}
          className="api-table"
          columns={[
            {
              title: 'Date',
              dataIndex: 'date',
              key: 'date',
              render: (d: string) => <span className="run-date">{d}</span>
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
          ]}
          rowKey="id"
        />
      </Card>
    </div>
  );
};

export default EndpointHistoryPage;

/**
 * Run Detail Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Tabs, Table, Tag, Typography, Row, Col, Statistic, Button } from 'antd';
import { ArrowLeftOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const { Title } = Typography;

const mockScenarios = [
  { id: 'sc-001', name: 'Valid login', status: 'passed', steps: 5, duration: '12s' },
  { id: 'sc-002', name: 'Invalid password', status: 'passed', steps: 4, duration: '8s' },
  { id: 'sc-003', name: 'Empty fields', status: 'failed', steps: 3, duration: '5s' },
];

export const RunDetailPage: React.FC = () => {
  const { projectId, runId } = useParams<{ projectId: string; runId: string }>();
  const navigate = useNavigate();

  const columns = [
    { title: 'Scenario', dataIndex: 'name', key: 'name' },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (s: string) => <Tag color={s === 'passed' ? 'green' : 'red'}>{s.toUpperCase()}</Tag>,
    },
    { title: 'Steps', dataIndex: 'steps', key: 'steps' },
    { title: 'Duration', dataIndex: 'duration', key: 'duration' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Button type="link" onClick={() => navigate(`/p/${projectId}/runs/${runId}/scenarios/${record.id}`)}>View Steps</Button>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Title level={2}>Run: {runId}</Title>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}><Card><Statistic title="Total Scenarios" value={12} /></Card></Col>
        <Col span={6}><Card><Statistic title="Passed" value={10} valueStyle={{ color: '#52c41a' }} prefix={<CheckCircleOutlined />} /></Card></Col>
        <Col span={6}><Card><Statistic title="Failed" value={2} valueStyle={{ color: '#f5222d' }} prefix={<CloseCircleOutlined />} /></Card></Col>
        <Col span={6}><Card><Statistic title="Duration" value="2m 34s" /></Card></Col>
      </Row>

      <Card>
        <Tabs defaultActiveKey="scenarios" items={[
          { key: 'scenarios', label: 'Scenarios', children: <Table dataSource={mockScenarios} columns={columns} rowKey="id" /> },
          { key: 'evidence', label: 'Evidence', children: <p>Screenshots and logs will appear here</p> },
          { key: 'logs', label: 'Logs', children: <pre style={{ background: '#f5f5f5', padding: 16 }}>Run logs...</pre> },
        ]} />
      </Card>
    </div>
  );
};

export default RunDetailPage;

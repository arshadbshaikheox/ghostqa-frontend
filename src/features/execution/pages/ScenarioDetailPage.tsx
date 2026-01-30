/**
 * Scenario Detail Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Tag, Typography, Button, Descriptions } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';

const { Title } = Typography;

const mockSteps = [
  { id: 'st-001', stepNumber: 1, text: 'Given I am on the login page', status: 'passed', duration: '2s' },
  { id: 'st-002', stepNumber: 2, text: 'When I enter valid email', status: 'passed', duration: '1s' },
  { id: 'st-003', stepNumber: 3, text: 'And I enter valid password', status: 'passed', duration: '1s' },
  { id: 'st-004', stepNumber: 4, text: 'And I click login button', status: 'healed', duration: '3s' },
  { id: 'st-005', stepNumber: 5, text: 'Then I should see dashboard', status: 'passed', duration: '2s' },
];

export const ScenarioDetailPage: React.FC = () => {
  const { projectId, runId, scenarioId } = useParams<{ projectId: string; runId: string; scenarioId: string }>();
  const navigate = useNavigate();

  const columns = [
    { title: '#', dataIndex: 'stepNumber', key: 'stepNumber' },
    { title: 'Step', dataIndex: 'text', key: 'text' },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (s: string) => <Tag color={{ passed: 'green', failed: 'red', healed: 'purple' }[s]}>{s.toUpperCase()}</Tag>,
    },
    { title: 'Duration', dataIndex: 'duration', key: 'duration' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Button type="link" onClick={() => navigate(`/p/${projectId}/runs/${runId}/steps/${record.id}`)}>Details</Button>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Title level={2}>Scenario: {scenarioId}</Title>
      <Card style={{ marginBottom: 24 }}>
        <Descriptions bordered>
          <Descriptions.Item label="Scenario Name">Valid login with credentials</Descriptions.Item>
          <Descriptions.Item label="Feature">login.feature</Descriptions.Item>
          <Descriptions.Item label="Status"><Tag color="green">PASSED</Tag></Descriptions.Item>
        </Descriptions>
      </Card>
      <Card title="Steps">
        <Table dataSource={mockSteps} columns={columns} rowKey="id" pagination={false} />
      </Card>
    </div>
  );
};

export default ScenarioDetailPage;

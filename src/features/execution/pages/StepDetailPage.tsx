/**
 * Step Detail Page - Tier attempts and evidence
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Typography, Button, Timeline, Tag, Descriptions, Image, Empty } from 'antd';
import { ArrowLeftOutlined, CheckCircleOutlined, CloseCircleOutlined, SyncOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const mockTierAttempts = [
  { tier: 'DOM', success: false, duration: '500ms', message: 'Element not found by selector' },
  { tier: 'Heuristic', success: false, duration: '800ms', message: 'No matching heuristic found' },
  { tier: 'OCR', success: false, duration: '1200ms', message: 'Text not visible on screen' },
  { tier: 'Claude', success: true, duration: '2500ms', message: 'Element located using visual reasoning' },
];

export const StepDetailPage: React.FC = () => {
  const { projectId, runId, stepId } = useParams<{ projectId: string; runId: string; stepId: string }>();
  const navigate = useNavigate();

  return (
    <div style={{ padding: 24 }}>
      <Title level={2}>Step Detail: {stepId}</Title>

      <Card style={{ marginBottom: 24 }}>
        <Descriptions bordered>
          <Descriptions.Item label="Step Text" span={3}>And I click login button</Descriptions.Item>
          <Descriptions.Item label="Status"><Tag color="purple">HEALED</Tag></Descriptions.Item>
          <Descriptions.Item label="Duration">3s</Descriptions.Item>
          <Descriptions.Item label="Resolution">Claude AI</Descriptions.Item>
        </Descriptions>
      </Card>

      <Card title="Tier Attempts" style={{ marginBottom: 24 }}>
        <Timeline>
          {mockTierAttempts.map((attempt, i) => (
            <Timeline.Item
              key={i}
              color={attempt.success ? 'green' : 'red'}
              dot={attempt.success ? <CheckCircleOutlined /> : <CloseCircleOutlined />}
            >
              <Text strong>{attempt.tier}</Text> - {attempt.duration}
              <br />
              <Text type="secondary">{attempt.message}</Text>
            </Timeline.Item>
          ))}
        </Timeline>
      </Card>

      <Card title="Evidence">
        <Empty description="Screenshots will appear here after API integration" />
      </Card>
    </div>
  );
};

export default StepDetailPage;

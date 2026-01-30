/**
 * Performance Test Create Page
 * Configure and launch a new performance test
 */
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Form, Input, Select, Button, Space, message, Checkbox, Divider, Typography, InputNumber } from 'antd';
import { PlayCircleOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const { TextArea } = Input;
const { Text } = Typography;

export const PerformanceCreatePage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('Performance test started successfully!');
      navigate(`/p/${projectId}/performance/runs`);
    }, 1500);
  };

  return (
    <div className="performance-page">
      <PageHeader
        title="Run Performance Test"
        subtitle="Configure and execute performance testing"
        backTo={`/p/${projectId}/performance`}
      />
      <Card className="performance-table-card">
        <div style={{ padding: 20, maxWidth: 600 }}>
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            className="generation-form"
          >
            <Form.Item
              label="Test Name"
              name="name"
              rules={[{ required: true, message: 'Please enter a test name' }]}
            >
              <Input placeholder="e.g., Load Test - Homepage" />
            </Form.Item>

            <Form.Item
              label="Test Type"
              name="testType"
              rules={[{ required: true, message: 'Please select a test type' }]}
            >
              <Select placeholder="Select test type">
                <Select.Option value="load">Load Test</Select.Option>
                <Select.Option value="stress">Stress Test</Select.Option>
                <Select.Option value="spike">Spike Test</Select.Option>
                <Select.Option value="endurance">Endurance Test</Select.Option>
                <Select.Option value="baseline">Baseline Test</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="Environment"
              name="environment"
              rules={[{ required: true, message: 'Please select an environment' }]}
            >
              <Select placeholder="Select environment">
                <Select.Option value="development">Development</Select.Option>
                <Select.Option value="staging">Staging</Select.Option>
                <Select.Option value="production">Production</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="Target URL"
              name="targetUrl"
              rules={[{ type: 'url', message: 'Please enter a valid URL' }]}
            >
              <Input placeholder="https://example.com" />
            </Form.Item>

            <Divider />

            <Text strong style={{ display: 'block', marginBottom: 12, color: 'var(--premium-text-primary)' }}>Load Configuration</Text>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Form.Item
                label="Virtual Users"
                name="virtualUsers"
                initialValue={10}
              >
                <InputNumber min={1} max={1000} style={{ width: '100%' }} placeholder="Number of users" />
              </Form.Item>
              <Form.Item
                label="Duration (minutes)"
                name="duration"
                initialValue={5}
              >
                <InputNumber min={1} max={60} style={{ width: '100%' }} placeholder="Test duration" />
              </Form.Item>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Form.Item
                label="Ramp Up (seconds)"
                name="rampUp"
                initialValue={30}
              >
                <InputNumber min={0} max={300} style={{ width: '100%' }} placeholder="Ramp up time" />
              </Form.Item>
              <Form.Item
                label="Think Time (ms)"
                name="thinkTime"
                initialValue={1000}
              >
                <InputNumber min={0} max={10000} style={{ width: '100%' }} placeholder="Delay between requests" />
              </Form.Item>
            </div>

            <Divider />

            <Text strong style={{ display: 'block', marginBottom: 12, color: 'var(--premium-text-primary)' }}>Metrics to Capture</Text>

            <Form.Item name="measureResponseTime" valuePropName="checked" initialValue={true}>
              <Checkbox>Response Time</Checkbox>
            </Form.Item>

            <Form.Item name="measureThroughput" valuePropName="checked" initialValue={true}>
              <Checkbox>Throughput (requests/sec)</Checkbox>
            </Form.Item>

            <Form.Item name="measureErrorRate" valuePropName="checked" initialValue={true}>
              <Checkbox>Error Rate</Checkbox>
            </Form.Item>

            <Form.Item name="measureConcurrency" valuePropName="checked">
              <Checkbox>Concurrent Users</Checkbox>
            </Form.Item>

            <Divider />

            <Form.Item
              label="Description (Optional)"
              name="description"
            >
              <TextArea placeholder="Add notes about this test run" rows={3} />
            </Form.Item>

            <Form.Item style={{ marginBottom: 0 }}>
              <Space>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  icon={<PlayCircleOutlined />}
                  size="large"
                >
                  {loading ? 'Starting...' : 'Run Performance Test'}
                </Button>
                <Button onClick={() => navigate(`/p/${projectId}/performance`)}>
                  Cancel
                </Button>
              </Space>
            </Form.Item>
          </Form>
        </div>
      </Card>
    </div>
  );
};

export default PerformanceCreatePage;

/**
 * Visual Test Create Page
 * Configure and launch a new visual validation test
 */
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Form, Input, Select, Button, Space, message, Checkbox, Divider, Typography, InputNumber } from 'antd';
import { PlayCircleOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const { TextArea } = Input;
const { Text } = Typography;

export const VisualCreatePage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('Visual test started successfully!');
      navigate(`/p/${projectId}/visual/runs`);
    }, 1500);
  };

  return (
    <div className="visual-page">
      <PageHeader
        title="Run Visual Test"
        subtitle="Configure and execute visual regression testing"
        backTo={`/p/${projectId}/visual`}
      />
      <Card className="visual-table-card">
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
              <Input placeholder="e.g., Homepage Visual Regression" />
            </Form.Item>

            <Form.Item
              label="Test Type"
              name="testType"
              rules={[{ required: true, message: 'Please select a test type' }]}
            >
              <Select placeholder="Select test type">
                <Select.Option value="full-page">Full Page Screenshot</Select.Option>
                <Select.Option value="component">Component Snapshot</Select.Option>
                <Select.Option value="responsive">Responsive Layout</Select.Option>
                <Select.Option value="cross-browser">Cross-Browser</Select.Option>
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

            <Text strong style={{ display: 'block', marginBottom: 12, color: 'var(--premium-text-primary)' }}>Browser Selection</Text>

            <Form.Item
              name="browsers"
              rules={[{ required: true, message: 'Please select at least one browser' }]}
            >
              <Checkbox.Group>
                <Space direction="vertical">
                  <Checkbox value="chrome">Chrome</Checkbox>
                  <Checkbox value="firefox">Firefox</Checkbox>
                  <Checkbox value="safari">Safari</Checkbox>
                  <Checkbox value="edge">Edge</Checkbox>
                </Space>
              </Checkbox.Group>
            </Form.Item>

            <Divider />

            <Text strong style={{ display: 'block', marginBottom: 12, color: 'var(--premium-text-primary)' }}>Viewport Configuration</Text>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Form.Item
                label="Width (px)"
                name="viewportWidth"
                initialValue={1920}
              >
                <InputNumber min={320} max={3840} style={{ width: '100%' }} />
              </Form.Item>
              <Form.Item
                label="Height (px)"
                name="viewportHeight"
                initialValue={1080}
              >
                <InputNumber min={480} max={2160} style={{ width: '100%' }} />
              </Form.Item>
            </div>

            <Form.Item name="responsiveViewports" valuePropName="checked">
              <Checkbox>Include responsive viewports (Mobile, Tablet, Desktop)</Checkbox>
            </Form.Item>

            <Divider />

            <Text strong style={{ display: 'block', marginBottom: 12, color: 'var(--premium-text-primary)' }}>Comparison Settings</Text>

            <Form.Item
              label="Diff Threshold (%)"
              name="diffThreshold"
              initialValue={0.1}
            >
              <InputNumber min={0} max={100} step={0.1} style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item name="ignoreAntialiasing" valuePropName="checked" initialValue={true}>
              <Checkbox>Ignore anti-aliasing differences</Checkbox>
            </Form.Item>

            <Form.Item name="ignoreCaret" valuePropName="checked" initialValue={true}>
              <Checkbox>Ignore text caret</Checkbox>
            </Form.Item>

            <Form.Item name="captureFullPage" valuePropName="checked">
              <Checkbox>Capture full page (scroll)</Checkbox>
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
                  {loading ? 'Starting...' : 'Run Visual Test'}
                </Button>
                <Button onClick={() => navigate(`/p/${projectId}/visual`)}>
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

export default VisualCreatePage;

/**
 * Execution Page - Premium Design
 * Run Launcher for test execution
 */
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Form, Select, Button, Checkbox, message, Radio, Space } from 'antd';
import {
  PlayCircleOutlined,
  HistoryOutlined,
  ChromeOutlined,
  GlobalOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

export const ExecutionPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('Test run started successfully!');
      navigate(`/p/${projectId}/execution/runs`);
    }, 1500);
  };

  return (
    <div className="execution-page premium-page">
      <PageHeader
        title="Launch Test Run"
        subtitle="Configure and start a new test execution"
        showBackButton={false}
        extra={
          <Button
            icon={<HistoryOutlined />}
            onClick={() => navigate(`/p/${projectId}/execution/runs`)}
          >
            View Runs
          </Button>
        }
      />

      <Card className="execution-form-card">
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          className="execution-form"
          initialValues={{
            browser: 'chrome',
            environment: 'staging',
            parallel: true,
            headless: true,
          }}
        >
          <Form.Item
            label="Browser"
            name="browser"
            rules={[{ required: true, message: 'Please select a browser' }]}
          >
            <Select placeholder="Select browser" size="large">
              <Select.Option value="chrome">
                <Space>
                  <ChromeOutlined />
                  Chrome
                </Space>
              </Select.Option>
              <Select.Option value="firefox">
                <Space>
                  <GlobalOutlined />
                  Firefox
                </Space>
              </Select.Option>
              <Select.Option value="edge">
                <Space>
                  <GlobalOutlined />
                  Edge
                </Space>
              </Select.Option>
              <Select.Option value="safari">
                <Space>
                  <GlobalOutlined />
                  Safari
                </Space>
              </Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Environment"
            name="environment"
            rules={[{ required: true, message: 'Please select an environment' }]}
          >
            <Select placeholder="Select environment" size="large">
              <Select.Option value="development">Development</Select.Option>
              <Select.Option value="staging">Staging</Select.Option>
              <Select.Option value="production">Production</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item label="Execution Mode" name="executionMode" initialValue="all">
            <Radio.Group>
              <Radio value="all">All Test Cases</Radio>
              <Radio value="failed">Failed Only</Radio>
              <Radio value="selected">Selected Tags</Radio>
            </Radio.Group>
          </Form.Item>

          <Form.Item style={{ marginBottom: 8 }}>
            <Space direction="vertical">
              <Form.Item name="parallel" valuePropName="checked" noStyle>
                <Checkbox>
                  <Space>
                    <ThunderboltOutlined />
                    Run scenarios in parallel
                  </Space>
                </Checkbox>
              </Form.Item>
              <Form.Item name="headless" valuePropName="checked" noStyle>
                <Checkbox>Run in headless mode</Checkbox>
              </Form.Item>
              <Form.Item name="retryFailed" valuePropName="checked" noStyle>
                <Checkbox>Retry failed scenarios (up to 2 times)</Checkbox>
              </Form.Item>
            </Space>
          </Form.Item>

          <Form.Item style={{ marginTop: 24, marginBottom: 0 }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              icon={<PlayCircleOutlined />}
              size="large"
            >
              Launch Test Run
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default ExecutionPage;

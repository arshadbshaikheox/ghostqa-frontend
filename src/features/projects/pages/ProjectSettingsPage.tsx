/**
 * Project Settings Page
 * Manage project configuration, credentials, and danger zone actions
 */

import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Card, Typography, message, Space, Divider, Popconfirm, Select, Row, Col, Tag } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined, GlobalOutlined, ProjectOutlined, UserOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useProject } from '@/contexts/ProjectContext';

const { Title, Text } = Typography;
const { TextArea } = Input;

const UI_FRAMEWORKS = [
  { value: 'react', label: 'React' },
  { value: 'angular', label: 'Angular' },
  { value: 'vue', label: 'Vue.js' },
  { value: 'nextjs', label: 'Next.js' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'html', label: 'HTML/CSS/JS' },
  { value: 'other', label: 'Other' },
];

const UI_LIBRARIES = [
  { value: 'mui', label: 'Material UI (MUI)' },
  { value: 'antd', label: 'Ant Design' },
  { value: 'chakra', label: 'Chakra UI' },
  { value: 'tailwind', label: 'Tailwind CSS' },
  { value: 'bootstrap', label: 'Bootstrap' },
  { value: 'custom', label: 'Custom/None' },
];

const ProjectSettingsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { selectedProject, selectProject } = useProject();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Populate form with selected project data
    if (selectedProject) {
      // Parse uiFramework if it's in "React + MUI" format
      let framework = '';
      let library = '';
      if (selectedProject.uiFramework) {
        const parts = selectedProject.uiFramework.split(' + ');
        framework = parts[0]?.toLowerCase() || '';
        library = parts[1]?.toLowerCase() || '';
      }

      // Get credentials - support both single credential and array format
      const credentials = (selectedProject as any).allCredentials ||
        (selectedProject.testingCredentials ? [{
          role: '',
          username: selectedProject.testingCredentials.username,
          password: selectedProject.testingCredentials.password,
        }] : [{ role: '', username: '', password: '' }]);

      form.setFieldsValue({
        name: selectedProject.name,
        description: selectedProject.description,
        baseUrl: selectedProject.baseUrl,
        environment: selectedProject.environment,
        uiFramework: framework,
        uiLibrary: library,
        credentials: credentials,
      });
    }
  }, [selectedProject, form]);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      // Mock API call - update project
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Filter out empty credentials
      const validCredentials = values.credentials?.filter(
        (cred: any) => cred.username || cred.password || cred.role
      );

      // Update the project in context
      if (selectedProject) {
        const updatedProject = {
          ...selectedProject,
          name: values.name,
          description: values.description,
          baseUrl: values.baseUrl,
          environment: values.environment,
          uiFramework: `${values.uiFramework || ''}${values.uiLibrary ? ' + ' + values.uiLibrary : ''}`.trim(),
          testingCredentials: validCredentials?.length > 0 ? validCredentials[0] : undefined,
          allCredentials: validCredentials?.length > 0 ? validCredentials : undefined,
          updatedAt: new Date().toISOString(),
        };
        selectProject(updatedProject);
      }

      message.success('Project settings updated successfully!');
    } catch (error) {
      message.error('Failed to update settings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      // Mock API call - placeholder for actual implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      message.success('Project deleted successfully!');
      navigate('/projects');
    } catch (error) {
      message.error('Failed to delete project. Please try again.');
    }
  };

  const handleBack = () => {
    navigate(`/p/${projectId}`);
  };

  const getEnvironmentColor = (env?: string) => {
    switch (env?.toLowerCase()) {
      case 'production': return 'green';
      case 'staging': return 'orange';
      case 'development': return 'blue';
      default: return 'default';
    }
  };

  if (!selectedProject) {
    return (
      <div style={{ padding: 24, textAlign: 'center' }}>
        <Card>
          <ProjectOutlined style={{ fontSize: 48, color: '#d9d9d9', marginBottom: 16 }} />
          <Title level={4}>No Project Selected</Title>
          <Text type="secondary">Please select a project from the projects page.</Text>
          <div style={{ marginTop: 16 }}>
            <Button type="primary" onClick={() => navigate('/projects')}>
              Go to Projects
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={handleBack}
          style={{ marginBottom: 8 }}
        >
          Back to Project
        </Button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Title level={2} style={{ margin: 0 }}>Project Settings</Title>
          {selectedProject.environment && (
            <Tag color={getEnvironmentColor(selectedProject.environment)}>
              {selectedProject.environment}
            </Tag>
          )}
        </div>
        <Text type="secondary">Configure {selectedProject.name}</Text>
      </div>

      <Card>
        <Form
          form={form}
          name="project-settings"
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="name"
            label="Project Name"
            rules={[
              { required: true, message: 'Please enter a project name' },
              { min: 3, message: 'Name must be at least 3 characters' },
              { max: 100, message: 'Name must not exceed 100 characters' }
            ]}
          >
            <Input placeholder="Enter project name" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
            rules={[
              { max: 500, message: 'Description must not exceed 500 characters' }
            ]}
          >
            <TextArea
              placeholder="Describe your project"
              rows={3}
              showCount
              maxLength={500}
            />
          </Form.Item>

          <Form.Item
            name="baseUrl"
            label="Application URL"
            rules={[
              { type: 'url', message: 'Please enter a valid URL' }
            ]}
          >
            <Input placeholder="https://example.com" prefix={<GlobalOutlined />} />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="uiFramework" label="UI Framework">
                <Select placeholder="Select framework" options={UI_FRAMEWORKS} allowClear />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="uiLibrary" label="UI Library">
                <Select placeholder="Select library" options={UI_LIBRARIES} allowClear />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="environment" label="Environment">
            <Select placeholder="Select environment">
              <Select.Option value="development">Development</Select.Option>
              <Select.Option value="staging">Staging</Select.Option>
              <Select.Option value="production">Production</Select.Option>
            </Select>
          </Form.Item>

          <Divider />

          <div style={{ marginBottom: 16 }}>
            <Text strong>Testing Credentials</Text>
            <Text type="secondary" style={{ display: 'block', fontSize: 12 }}>
              Credentials used for automated test login
            </Text>
          </div>

          <Form.List name="credentials">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }, index) => (
                  <div key={key} style={{ marginBottom: 16, padding: 16, background: '#fafafa', borderRadius: 8, position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                      <Text strong><UserOutlined /> Credential {index + 1}</Text>
                      {fields.length > 1 && (
                        <Button
                          type="text"
                          danger
                          icon={<DeleteOutlined />}
                          onClick={() => remove(name)}
                          size="small"
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                    <Row gutter={16}>
                      <Col span={8}>
                        <Form.Item
                          {...restField}
                          name={[name, 'role']}
                          label="Role"
                        >
                          <Input placeholder="e.g., Admin, User" />
                        </Form.Item>
                      </Col>
                      <Col span={8}>
                        <Form.Item
                          {...restField}
                          name={[name, 'username']}
                          label="Username"
                        >
                          <Input placeholder="test@example.com" />
                        </Form.Item>
                      </Col>
                      <Col span={8}>
                        <Form.Item
                          {...restField}
                          name={[name, 'password']}
                          label="Password"
                        >
                          <Input.Password placeholder="••••••••" />
                        </Form.Item>
                      </Col>
                    </Row>
                  </div>
                ))}
                <Button
                  type="dashed"
                  onClick={() => add({ username: '', password: '', role: '' })}
                  block
                  icon={<PlusOutlined />}
                  style={{ marginBottom: 16 }}
                >
                  Add Role
                </Button>
              </>
            )}
          </Form.List>

          <div style={{ marginBottom: 16, padding: 12, background: '#fafafa', borderRadius: 8 }}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Created: {new Date(selectedProject.createdAt).toLocaleDateString()}
            </Text>
            <Text type="secondary" style={{ display: 'block', fontSize: 12 }}>
              Last updated: {new Date(selectedProject.updatedAt).toLocaleDateString()}
            </Text>
          </div>

          <Form.Item style={{ marginBottom: 0 }}>
            <Space>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
              >
                Save Changes
              </Button>
              <Button onClick={handleBack}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>

        <Divider />

        <div>
          <Title level={4} type="danger">Danger Zone</Title>
          <Text type="secondary">
            Once you delete a project, there is no going back. All tests and data will be permanently deleted.
          </Text>
          <div style={{ marginTop: 16 }}>
            <Popconfirm
              title="Delete this project?"
              description="This action cannot be undone. All tests and data will be permanently deleted."
              onConfirm={handleDelete}
              okText="Yes, delete"
              cancelText="Cancel"
              okButtonProps={{ danger: true }}
            >
              <Button danger>Delete Project</Button>
            </Popconfirm>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ProjectSettingsPage;

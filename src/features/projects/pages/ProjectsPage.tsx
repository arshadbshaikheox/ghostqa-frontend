/**
 * Projects Page
 * Main projects listing with cards and create functionality
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Row,
  Col,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Typography,
  Space,
  Tag,
  Empty,
  message,
} from 'antd';
import {
  PlusOutlined,
  ProjectOutlined,
  GlobalOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  DeleteOutlined,
  UserOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { Project } from '@/shared/types';
import { useProject } from '@/contexts/ProjectContext';
import { PageHeader } from '@/shared/components/PageHeader';
import './ProjectsPage.css';

const { Text, Paragraph, Title } = Typography;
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

// Mock projects data
const initialProjects: Project[] = [
  {
    id: 'demo-project-1',
    name: 'Demo Project',
    description: 'A demo project for development and testing',
    baseUrl: 'https://demo.example.com',
    environment: 'development',
    uiFramework: 'React + MUI',
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-12T10:00:00Z',
    createdBy: 'dev-user-1',
    testCaseCount: 45,
    lastRunAt: '2026-01-12T08:30:00Z',
  },
  {
    id: '2',
    name: 'E-commerce Platform',
    description: 'Main e-commerce application testing',
    baseUrl: 'https://shop.example.com',
    environment: 'production',
    uiFramework: 'Next.js + Tailwind',
    isActive: true,
    createdAt: '2026-01-05T10:00:00Z',
    updatedAt: '2026-01-11T10:00:00Z',
    createdBy: 'dev-user-1',
    testCaseCount: 128,
    lastRunAt: '2026-01-11T14:20:00Z',
  },
];

export const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();
  const { selectProject } = useProject();
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleCreateProject = async (values: any) => {
    setLoading(true);
    try {
      // Filter out empty credentials
      const validCredentials = values.credentials?.filter(
        (cred: any) => cred.username || cred.password || cred.role
      );

      const newProject: Project = {
        id: `project-${Date.now()}`,
        name: values.name,
        description: values.description,
        baseUrl: values.baseUrl,
        environment: values.environment || 'development',
        uiFramework: `${values.uiFramework || ''}${values.uiLibrary ? ' + ' + values.uiLibrary : ''}`.trim(),
        testingCredentials: validCredentials?.length > 0 ? validCredentials[0] : undefined,
        // Store all credentials in a custom field for future use
        allCredentials: validCredentials?.length > 0 ? validCredentials : undefined,
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'current-user',
        testCaseCount: 0,
      } as Project;

      setProjects([...projects, newProject]);
      message.success('Project created successfully!');
      setIsCreateModalOpen(false);
      form.resetFields();
    } catch (error) {
      message.error('Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  const handleProjectClick = (project: Project) => {
    // Navigate directly to project dashboard
    selectProject(project);
    navigate(`/p/${project.id}`);
  };

  const handleConfigClick = (e: React.MouseEvent, project: Project) => {
    e.stopPropagation(); // Prevent card click
    selectProject(project);
    navigate(`/p/${project.id}/settings`);
  };

  const getEnvironmentColor = (env?: string) => {
    switch (env?.toLowerCase()) {
      case 'production': return 'green';
      case 'staging': return 'orange';
      case 'development': return 'blue';
      default: return 'default';
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="projects-page">
      <PageHeader
        title="Projects"
        subtitle="Manage your testing projects"
        showBackButton={false}
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={() => setIsCreateModalOpen(true)}
          >
            Create Project
          </Button>
        }
      />

      {projects.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No projects yet"
          style={{ marginTop: 100 }}
        >
          <Button type="primary" onClick={() => setIsCreateModalOpen(true)}>
            Create Your First Project
          </Button>
        </Empty>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="project-card"
              hoverable
              onClick={() => handleProjectClick(project)}
            >
              <div className="project-card-header">
                <div className="project-icon">
                  <ProjectOutlined />
                </div>
                <div className="project-card-actions">
                  <Tag color={getEnvironmentColor(project.environment)}>
                    {project.environment}
                  </Tag>
                  <Button
                    type="text"
                    icon={<SettingOutlined />}
                    size="small"
                    onClick={(e) => handleConfigClick(e, project)}
                    className="config-button"
                    title="Configuration"
                  />
                </div>
              </div>
              <Title level={4} className="project-name">{project.name}</Title>
              <Paragraph type="secondary" ellipsis={{ rows: 2 }} className="project-description">
                {project.description || 'No description'}
              </Paragraph>
              <div className="project-meta">
                <div className="project-meta-item">
                  <GlobalOutlined />
                  <Text type="secondary" ellipsis style={{ maxWidth: 150 }}>
                    {project.baseUrl || 'No URL'}
                  </Text>
                </div>
                {project.uiFramework && (
                  <div className="project-meta-item">
                    <Tag color="purple">{project.uiFramework}</Tag>
                  </div>
                )}
              </div>
              <div className="project-stats">
                <div className="project-stat">
                  <FileTextOutlined />
                  <span>{project.testCaseCount || 0} tests</span>
                </div>
                <div className="project-stat">
                  <ClockCircleOutlined />
                  <span>{formatDate(project.lastRunAt)}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create Project Modal */}
      <Modal
        title="Create New Project"
        open={isCreateModalOpen}
        onCancel={() => {
          setIsCreateModalOpen(false);
          form.resetFields();
        }}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateProject}
        >
          <Form.Item
            name="name"
            label="Project Name"
            rules={[{ required: true, message: 'Please enter project name' }]}
          >
            <Input placeholder="My Awesome Project" size="large" />
          </Form.Item>

          <Form.Item name="description" label="Description">
            <TextArea placeholder="Brief description of your project" rows={3} />
          </Form.Item>

          <Form.Item
            name="baseUrl"
            label="Application URL"
            rules={[{ type: 'url', message: 'Please enter a valid URL' }]}
          >
            <Input placeholder="https://myapp.example.com" prefix={<GlobalOutlined />} />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="uiFramework" label="UI Framework">
                <Select placeholder="Select framework" options={UI_FRAMEWORKS} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="uiLibrary" label="UI Library">
                <Select placeholder="Select library" options={UI_LIBRARIES} />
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

          <div style={{ marginBottom: 16 }}>
            <Text strong>Testing Credentials</Text>
            <Text type="secondary" style={{ display: 'block', fontSize: 12 }}>
              Credentials used for automated test login
            </Text>
          </div>

          <Form.List name="credentials" initialValue={[{ username: '', password: '', role: '' }]}>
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

          <Form.Item style={{ marginBottom: 0, marginTop: 24 }}>
            <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
              <Button onClick={() => {
                setIsCreateModalOpen(false);
                form.resetFields();
              }}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                Create Project
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ProjectsPage;

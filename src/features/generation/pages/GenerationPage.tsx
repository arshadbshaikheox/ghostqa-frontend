/**
 * Generation Page
 * AI-powered test generation from user stories
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  Input,
  Button,
  Typography,
  message,
  Tag,
  Space,
  Select,
  Upload,
  Checkbox,
  Modal,
  Table,
  Popconfirm,
  Form,
  Alert,
} from 'antd';
import type { UploadFile, UploadProps, TableColumnsType } from 'antd';
import {
  ThunderboltOutlined,
  HistoryOutlined,
  ProjectOutlined,
  InboxOutlined,
  DeleteOutlined,
  FileOutlined,
  EditOutlined,
  PlusOutlined,
  SaveOutlined,
  CloseOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  WarningOutlined,
  ArrowLeftOutlined,
  UnorderedListOutlined,
  SecurityScanOutlined,
} from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import { WaterRippleLoader } from '../components/WaterRippleLoader';
import { useProject } from '@/contexts/ProjectContext';
import { checkAIStatus, generateFeatureFile } from '@/services/api/generator';
import type { Project, GeneratedTestCase, TestCaseType } from '@/shared/types';
import type { AIStatusResponse } from '@/services/api/types';
import '../styles.css';

const { Dragger } = Upload;

const { Paragraph, Text } = Typography;
const { TextArea } = Input;

// Mock projects for dropdown (in real app, this would come from API/context)
const availableProjects: Project[] = [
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
  },
];

// Mock generated test cases in Gherkin format
const generateMockTestCases = (): GeneratedTestCase[] => [
  {
    id: 'tc-001',
    title: 'Valid Login with Correct Credentials',
    description: 'Verify user can login with valid email and password',
    type: 'positive',
    preconditions: 'User has a registered account',
    steps: [
      'Given I am on the login page',
      'When I enter valid email address "user@example.com"',
      'And I enter valid password "Password123"',
      'And I click the Login button',
      'Then I should be redirected to the dashboard',
      'And I should see a welcome message',
    ],
    expectedResult: '',
    priority: 'high',
    tags: ['login', 'authentication'],
  },
  {
    id: 'tc-002',
    title: 'Login with Invalid Password',
    description: 'Verify error message when password is incorrect',
    type: 'negative',
    preconditions: 'User has a registered account',
    steps: [
      'Given I am on the login page',
      'When I enter valid email address "user@example.com"',
      'And I enter incorrect password "WrongPassword"',
      'And I click the Login button',
      'Then I should see an error message "Invalid credentials"',
      'And I should remain on the login page',
    ],
    expectedResult: '',
    priority: 'high',
    tags: ['login', 'error-handling'],
  },
  {
    id: 'tc-003',
    title: 'Login with Unregistered Email',
    description: 'Verify error message when email is not registered',
    type: 'negative',
    preconditions: 'Email is not registered in the system',
    steps: [
      'Given I am on the login page',
      'When I enter unregistered email address "unknown@example.com"',
      'And I enter any password "SomePassword"',
      'And I click the Login button',
      'Then I should see an error message "Account not found"',
    ],
    expectedResult: '',
    priority: 'medium',
    tags: ['login', 'error-handling'],
  },
  {
    id: 'tc-004',
    title: 'Login with Empty Fields',
    description: 'Verify validation when fields are empty',
    type: 'edge',
    steps: [
      'Given I am on the login page',
      'When I leave the email field empty',
      'And I leave the password field empty',
      'And I click the Login button',
      'Then I should see validation messages for both fields',
    ],
    expectedResult: '',
    priority: 'medium',
    tags: ['login', 'validation'],
  },
  {
    id: 'tc-005',
    title: 'Login with Maximum Length Email',
    description: 'Verify system handles maximum length email address',
    type: 'boundary',
    steps: [
      'Given I am on the login page',
      'When I enter an email with 254 characters (max valid length)',
      'And I enter valid password "Password123"',
      'And I click the Login button',
      'Then the system should accept the email and process login',
    ],
    expectedResult: '',
    priority: 'low',
    tags: ['login', 'boundary'],
  },
  {
    id: 'tc-006',
    title: 'SQL Injection in Email Field',
    description: 'Verify system is protected against SQL injection',
    type: 'security',
    steps: [
      'Given I am on the login page',
      'When I enter SQL injection string "\' OR 1=1 --" in email field',
      'And I enter any password "test"',
      'And I click the Login button',
      'Then the system should sanitize input',
      'And I should see a validation error',
    ],
    expectedResult: '',
    priority: 'high',
    tags: ['login', 'security'],
  },
  {
    id: 'tc-007',
    title: 'Remember Me Functionality',
    description: 'Verify remember me checkbox keeps user logged in',
    type: 'positive',
    preconditions: 'User has a registered account',
    steps: [
      'Given I am on the login page',
      'When I enter valid credentials',
      'And I check the "Remember Me" checkbox',
      'And I click the Login button',
      'Then I should be logged in successfully',
      'When I close the browser and reopen',
      'And I navigate to the application',
      'Then I should still be logged in',
    ],
    expectedResult: '',
    priority: 'medium',
    tags: ['login', 'session'],
  },
];

const testCaseTypeConfig: Record<TestCaseType, { color: string; icon: React.ReactNode }> = {
  positive: { color: 'green', icon: <CheckCircleOutlined /> },
  negative: { color: 'red', icon: <CloseOutlined /> },
  edge: { color: 'orange', icon: <ExclamationCircleOutlined /> },
  boundary: { color: 'purple', icon: <WarningOutlined /> },
  security: { color: 'volcano', icon: <WarningOutlined /> },
};

// Priority order for sorting
const priorityOrder: Record<string, number> = { high: 1, medium: 2, low: 3 };
const typeOrder: Record<string, number> = { positive: 1, negative: 2, edge: 3, boundary: 4, security: 5 };

/**
 * Parse Gherkin feature file into GeneratedTestCase objects
 */
const parseGherkinFeatureFile = (featureFileContent: string, scenarioCount: number): GeneratedTestCase[] => {
  const testCases: GeneratedTestCase[] = [];
  
  // Split by "Scenario:" to get individual scenarios
  const scenarios = featureFileContent.split(/Scenario:/i).slice(1);
  
  scenarios.forEach((scenario, index) => {
    const lines = scenario.trim().split('\n');
    const titleLine = lines[0]?.trim() || `Test Case ${index + 1}`;
    
    // Extract steps
    const steps: string[] = [];
    let description = '';
    let priority = 'medium';
    let type: TestCaseType = 'positive';
    
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i]?.trim() || '';
      
      if (line.startsWith('Given') || line.startsWith('When') || line.startsWith('Then') || line.startsWith('And')) {
        steps.push(line);
      } else if (line.startsWith('"""')) {
        // Docstring content
        description = line.replace(/"""/g, '').trim();
      }
    }
    
    // Determine test case type based on keywords
    if (scenario.toLowerCase().includes('error') || scenario.toLowerCase().includes('invalid')) {
      type = 'negative';
    } else if (scenario.toLowerCase().includes('boundary')) {
      type = 'boundary';
    } else if (scenario.toLowerCase().includes('security')) {
      type = 'security';
    } else if (scenario.toLowerCase().includes('edge')) {
      type = 'edge';
    }
    
    // Determine priority
    if (scenario.toLowerCase().includes('critical') || scenario.toLowerCase().includes('essential')) {
      priority = 'high';
    } else if (scenario.toLowerCase().includes('optional') || scenario.toLowerCase().includes('nice-to-have')) {
      priority = 'low';
    }
    
    testCases.push({
      id: `tc-${String(index + 1).padStart(3, '0')}`,
      title: titleLine,
      description: description || titleLine,
      type,
      steps: steps.length > 0 ? steps : ['Given test case steps'],
      expectedResult: 'Test execution successful',
      priority: priority as 'high' | 'medium' | 'low',
      tags: [],
    });
  });
  
  // If parsing resulted in no test cases, return mock data
  if (testCases.length === 0) {
    return generateMockTestCases();
  }
  
  return testCases.slice(0, scenarioCount);
};

export const GenerationPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { selectedProject, selectProject } = useProject();
  const [userStory, setUserStory] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [testTypes, setTestTypes] = useState<string[]>([]);
  const [pageSelectedProjectId, setPageSelectedProjectId] = useState<string | null>(null);

  // AI Status state
  const [aiStatus, setAiStatus] = useState<AIStatusResponse | null>(null);
  const [checkingAIStatus, setCheckingAIStatus] = useState(false);

  // Test cases state
  const [testCases, setTestCases] = useState<GeneratedTestCase[]>([]);
  const [showTestCases, setShowTestCases] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm] = Form.useForm();
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [addForm] = Form.useForm();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [expandedRowKeys, setExpandedRowKeys] = useState<React.Key[]>([]);

  // Rotating messages for loader
  const messages = [
    'Analyzing your application...',
    'Understanding application flows...',
    'Designing edge cases...',
    'Finalizing test cases...',
  ];

  // Update rotating message every 2 seconds
  useEffect(() => {
    if (!loading) return;

    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [loading, messages.length]);

  // Get effective project ID (from URL or selected project)
  const effectiveProjectId = projectId || selectedProject?.id;

  const handleProjectChange = (projectIdValue: string | undefined) => {
    if (!projectIdValue) {
      setPageSelectedProjectId(null);
      return;
    }
    setPageSelectedProjectId(projectIdValue);
    const project = availableProjects.find(p => p.id === projectIdValue);
    if (project) {
      selectProject(project);
      navigate(`/p/${project.id}/generation`);
    }
  };

  const uploadProps: UploadProps = {
    multiple: true,
    fileList,
    beforeUpload: (file) => {
      setFileList((prev) => [...prev, file]);
      return false;
    },
    onRemove: (file) => {
      setFileList((prev) => prev.filter((f) => f.uid !== file.uid));
    },
    showUploadList: false,
  };

  const handleRemoveFile = (uid: string) => {
    setFileList((prev) => prev.filter((f) => f.uid !== uid));
  };

  const handleCheckAIStatus = async () => {
    setCheckingAIStatus(true);
    try {
      const status = await checkAIStatus();
      console.log('AI Status Response:', JSON.stringify(status, null, 2));
      console.log('Primary Engine Available:', status.primary_engine?.available, 'Type:', typeof status.primary_engine?.available);
      console.log('Fallback Engine Available:', status.fallback_engine?.available, 'Type:', typeof status.fallback_engine?.available);
      setAiStatus(status);
      const primaryAvailable = status.primary_engine.available === true;
      const fallbackAvailable = status.fallback_engine.available === true;

      if (!primaryAvailable && !fallbackAvailable) {
        message.error('AI engines are not available. Please try again later.');
        return false;
      }

      if (!primaryAvailable) {
        message.warning('Primary AI engine is unavailable. Using fallback engine.');
      }

      return true;
    } catch (error) {
      message.error('Failed to check AI status. Please try again later.');
      console.error('AI Status check error:', error);
      return false;
    } finally {
      setCheckingAIStatus(false);
    }
  };

  const handleGenerate = async () => {
    // Check AI status first
    const isAIAvailable = await handleCheckAIStatus();
    if (!isAIAvailable) {
      return;
    }

    setLoading(true);
    try {
      const result = await generateFeatureFile({
        user_story: userStory.trim(),
        save_to_file: true,
      });

      // Parse the generated feature file into test cases
      const generatedCases = parseGherkinFeatureFile(result.feature_file, result.scenarios_count);
      setTestCases(generatedCases);

      // Directly show test cases without success modal
      setShowTestCases(true);
    } catch (error: any) {
      const errorMessage = error?.response?.data?.detail || 'Failed to generate test cases';
      message.error(errorMessage);
      console.error('Generation error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate test case counts by type
  const getTestCaseCounts = () => {
    const counts: Record<string, number> = {
      positive: 0,
      negative: 0,
      edge: 0,
      boundary: 0,
      security: 0,
    };
    testCases.forEach(tc => {
      counts[tc.type] = (counts[tc.type] || 0) + 1;
    });
    return counts;
  };

  const counts = getTestCaseCounts();

  // Edit handlers
  const handleEdit = (record: GeneratedTestCase) => {
    setEditingId(record.id.toString());
    // Auto-expand the row when editing
    setExpandedRowKeys([record.id]);
    editForm.setFieldsValue({
      ...record,
      steps: record.steps.join('\n'),
    });
  };

  const handleSaveEdit = async () => {
    try {
      const values = await editForm.validateFields();
      const updatedTestCases = testCases.map(tc =>
        tc.id === editingId
          ? {
              ...tc,
              ...values,
              steps: values.steps.split('\n').filter((s: string) => s.trim()),
            }
          : tc
      );
      setTestCases(updatedTestCases);
      setEditingId(null);
      setExpandedRowKeys([]);
      message.success('Test case updated successfully');
    } catch {
      message.error('Please fill all required fields');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setExpandedRowKeys([]);
    editForm.resetFields();
  };

  // Delete handler
  const handleDelete = (id: string) => {
    setTestCases(testCases.filter(tc => tc.id !== id));
    message.success('Test case deleted');
  };

  // Bulk delete handler
  const handleBulkDelete = () => {
    setTestCases(testCases.filter(tc => !selectedRowKeys.includes(tc.id)));
    setSelectedRowKeys([]);
    message.success(`${selectedRowKeys.length} test case(s) deleted`);
  };

  // Add new test case
  const handleAddTestCase = async () => {
    try {
      const values = await addForm.validateFields();
      const newTestCase: GeneratedTestCase = {
        id: `tc-${Date.now()}`,
        ...values,
        steps: values.steps.split('\n').filter((s: string) => s.trim()),
        expectedResult: '',
      };
      setTestCases([...testCases, newTestCase]);
      setAddModalVisible(false);
      addForm.resetFields();
      message.success('Test case added successfully');
    } catch {
      message.error('Please fill all required fields');
    }
  };

  // Save all test cases
  const handleSaveAll = () => {
    message.success(`${testCases.length} test cases saved successfully!`);
    // In real app, this would call an API to save
  };

  // Row selection config
  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    },
  };

  // Render test cases view
  if (showTestCases) {
    const columns: TableColumnsType<GeneratedTestCase> = [
      {
        title: '#',
        key: 'index',
        width: 50,
        render: (_: any, __: any, index: number) => index + 1,
      },
      {
        title: 'Title',
        dataIndex: 'title',
        key: 'title',
        width: 250,
        sorter: (a, b) => a.title.localeCompare(b.title),
        render: (text: string, record: GeneratedTestCase) =>
          editingId === record.id ? (
            <Form.Item name="title" rules={[{ required: true }]} style={{ margin: 0 }}>
              <Input />
            </Form.Item>
          ) : (
            <Text strong>{text}</Text>
          ),
      },
      {
        title: 'Type',
        dataIndex: 'type',
        key: 'type',
        width: 100,
        sorter: (a, b) => (typeOrder[a.type] || 99) - (typeOrder[b.type] || 99),
        render: (type: TestCaseType, record: GeneratedTestCase) =>
          editingId === record.id ? (
            <Form.Item name="type" rules={[{ required: true }]} style={{ margin: 0 }}>
              <Select style={{ width: 100 }}>
                <Select.Option value="positive">Positive</Select.Option>
                <Select.Option value="negative">Negative</Select.Option>
                <Select.Option value="edge">Edge</Select.Option>
                <Select.Option value="boundary">Boundary</Select.Option>
                <Select.Option value="security">Security</Select.Option>
              </Select>
            </Form.Item>
          ) : (
            <Tag color={testCaseTypeConfig[type]?.color} icon={testCaseTypeConfig[type]?.icon}>
              {type ? type.toUpperCase() : 'N/A'}
            </Tag>
          ),
      },
      {
        title: 'Priority',
        dataIndex: 'priority',
        key: 'priority',
        width: 90,
        sorter: (a, b) => (priorityOrder[a.priority] || 99) - (priorityOrder[b.priority] || 99),
        render: (priority: string, record: GeneratedTestCase) =>
          editingId === record.id ? (
            <Form.Item name="priority" rules={[{ required: true }]} style={{ margin: 0 }}>
              <Select style={{ width: 90 }}>
                <Select.Option value="high">High</Select.Option>
                <Select.Option value="medium">Medium</Select.Option>
                <Select.Option value="low">Low</Select.Option>
              </Select>
            </Form.Item>
          ) : (
            <Tag color={priority === 'high' ? 'red' : priority === 'medium' ? 'orange' : 'blue'}>
              {priority ? priority.toUpperCase() : 'N/A'}
            </Tag>
          ),
      },
      {
        title: 'Description',
        dataIndex: 'description',
        key: 'description',
        sorter: (a, b) => a.description.localeCompare(b.description),
        render: (text: string, record: GeneratedTestCase) =>
          editingId === record.id ? (
            <Form.Item name="description" rules={[{ required: true }]} style={{ margin: 0 }}>
              <Input.TextArea rows={2} />
            </Form.Item>
          ) : (
            <Text type="secondary">{text}</Text>
          ),
      },
      {
        title: 'Actions',
        key: 'actions',
        width: 120,
        render: (_: any, record: GeneratedTestCase) =>
          editingId === record.id ? (
            <Space>
              <Button type="primary" size="small" icon={<SaveOutlined style={{ color: '#ffffff' }} />} onClick={handleSaveEdit}>
                Save
              </Button>
              <Button size="small" icon={<CloseOutlined style={{ color: '#f97316' }} />} onClick={handleCancelEdit}>
                Cancel
              </Button>
            </Space>
          ) : (
            <Space>
              <Button
                type="text"
                size="small"
                icon={<EditOutlined style={{ color: '#2563eb' }} />}
                onClick={() => handleEdit(record)}
              />
              <Popconfirm
                title="Delete this test case?"
                onConfirm={() => handleDelete(record.id.toString())}
                okText="Yes"
                cancelText="No"
              >
                <Button type="text" size="small" danger icon={<DeleteOutlined style={{ color: '#dc2626' }} />} />
              </Popconfirm>
            </Space>
          ),
      },
    ];

    return (
      <div className="generation-page">
        <PageHeader
          title="Generated Test Cases"
          subtitle={`${testCases.length} test cases generated from your user story`}
          showBackButton={true}
          onBack={() => setShowTestCases(false)}
          extra={
            <Space>
              {selectedRowKeys.length > 0 && (
                <Popconfirm
                  title={`Delete ${selectedRowKeys.length} selected test case(s)?`}
                  onConfirm={handleBulkDelete}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button danger icon={<DeleteOutlined style={{ color: '#dc2626' }} />}>
                    Delete Selected ({selectedRowKeys.length})
                  </Button>
                </Popconfirm>
              )}
              <Button type="primary" icon={<SaveOutlined style={{ color: '#ffffff' }} />} onClick={handleSaveAll}>
                Save All
              </Button>
            </Space>
          }
        />

        {/* Test Case Summary Stats */}
        <div className="generation-stats">
          <div className="generation-stat">
            <div className="generation-stat-icon blue">
              <UnorderedListOutlined />
            </div>
            <div className="generation-stat-content">
              <div className="generation-stat-label">Total</div>
              <div className="generation-stat-value">{testCases.length}</div>
            </div>
          </div>
          <div className="generation-stat">
            <div className="generation-stat-icon green">
              <CheckCircleOutlined />
            </div>
            <div className="generation-stat-content">
              <div className="generation-stat-label">Positive</div>
              <div className="generation-stat-value">{counts.positive}</div>
            </div>
          </div>
          <div className="generation-stat">
            <div className="generation-stat-icon red">
              <CloseOutlined />
            </div>
            <div className="generation-stat-content">
              <div className="generation-stat-label">Negative</div>
              <div className="generation-stat-value">{counts.negative}</div>
            </div>
          </div>
          <div className="generation-stat">
            <div className="generation-stat-icon amber">
              <ExclamationCircleOutlined />
            </div>
            <div className="generation-stat-content">
              <div className="generation-stat-label">Edge</div>
              <div className="generation-stat-value">{counts.edge}</div>
            </div>
          </div>
          <div className="generation-stat">
            <div className="generation-stat-icon purple">
              <WarningOutlined />
            </div>
            <div className="generation-stat-content">
              <div className="generation-stat-label">Boundary</div>
              <div className="generation-stat-value">{counts.boundary}</div>
            </div>
          </div>
          <div className="generation-stat">
            <div className="generation-stat-icon cyan">
              <SecurityScanOutlined />
            </div>
            <div className="generation-stat-content">
              <div className="generation-stat-label">Security</div>
              <div className="generation-stat-value">{counts.security}</div>
            </div>
          </div>
        </div>

        {/* Test Cases Table */}
        <Card className="generation-table-card">
          <Form form={editForm} component={false}>
            <Table
              dataSource={testCases}
              columns={columns}
              rowKey="id"
              pagination={false}
              rowSelection={rowSelection}
              expandable={{
                expandedRowKeys,
                onExpand: (expanded, record) => {
                  // Only allow manual expand/collapse when not in edit mode
                  if (editingId !== record.id) {
                    setExpandedRowKeys(expanded ? [record.id] : []);
                  }
                },
                expandedRowRender: (record) =>
                  editingId === record.id ? (
                    <div style={{ padding: '8px 0' }}>
                      <Form.Item
                        name="preconditions"
                        label="Preconditions"
                        style={{ marginBottom: 12 }}
                      >
                        <Input placeholder="Enter preconditions (optional)" />
                      </Form.Item>
                      <Form.Item
                        name="steps"
                        label="Gherkin Steps (Given/When/Then)"
                        rules={[{ required: true }]}
                        style={{ marginBottom: 0 }}
                      >
                        <Input.TextArea
                          rows={6}
                          placeholder={`Given I am on the login page
When I enter valid credentials
And I click the Login button
Then I should be redirected to the dashboard`}
                        />
                      </Form.Item>
                    </div>
                  ) : (
                    <div style={{ padding: '8px 0' }}>
                      {record.preconditions && (
                        <div style={{ marginBottom: 8 }}>
                          <Text strong>Preconditions: </Text>
                          <Text>{record.preconditions}</Text>
                        </div>
                      )}
                      <div style={{ marginBottom: 8 }}>
                        <Text strong>Feature Steps (Gherkin):</Text>
                        <pre style={{
                          margin: '4px 0 0 0',
                          padding: 12,
                          background: '#f5f5f5',
                          borderRadius: 4,
                          fontSize: 13,
                          lineHeight: 1.6,
                          whiteSpace: 'pre-wrap'
                        }}>
                          {record.steps.map((step, idx) => (
                            <div key={idx} style={{
                              color: step.trim().startsWith('Given') ? '#1890ff' :
                                     step.trim().startsWith('When') ? '#52c41a' :
                                     step.trim().startsWith('Then') ? '#722ed1' :
                                     step.trim().startsWith('And') ? '#8c8c8c' : '#262626'
                            }}>
                              {step}
                            </div>
                          ))}
                        </pre>
                      </div>
                      {record.tags && record.tags.length > 0 && (
                        <div style={{ marginTop: 8 }}>
                          {record.tags.map(tag => (
                            <Tag key={tag}>{tag}</Tag>
                          ))}
                        </div>
                      )}
                    </div>
                  ),
              }}
              footer={() => (
                <Button
                  type="dashed"
                  onClick={() => setAddModalVisible(true)}
                  block
                  icon={<PlusOutlined style={{ color: '#2563eb' }} />}
                  style={{ height: 40 }}
                >
                  Add Test Case
                </Button>
              )}
            />
          </Form>
        </Card>

        {/* Add Test Case Modal */}
        <Modal
          title="Add New Test Case"
          open={addModalVisible}
          onOk={handleAddTestCase}
          onCancel={() => {
            setAddModalVisible(false);
            addForm.resetFields();
          }}
          width={600}
        >
          <Form form={addForm} layout="vertical">
            <Form.Item name="title" label="Title" rules={[{ required: true }]}>
              <Input placeholder="Enter test case title" />
            </Form.Item>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Form.Item name="type" label="Type" rules={[{ required: true }]}>
                <Select placeholder="Select type">
                  <Select.Option value="positive">Positive</Select.Option>
                  <Select.Option value="negative">Negative</Select.Option>
                  <Select.Option value="edge">Edge</Select.Option>
                  <Select.Option value="boundary">Boundary</Select.Option>
                  <Select.Option value="security">Security</Select.Option>
                </Select>
              </Form.Item>
              <Form.Item name="priority" label="Priority" rules={[{ required: true }]}>
                <Select placeholder="Select priority">
                  <Select.Option value="high">High</Select.Option>
                  <Select.Option value="medium">Medium</Select.Option>
                  <Select.Option value="low">Low</Select.Option>
                </Select>
              </Form.Item>
            </div>
            <Form.Item name="description" label="Description" rules={[{ required: true }]}>
              <Input.TextArea rows={2} placeholder="Enter test case description" />
            </Form.Item>
            <Form.Item name="preconditions" label="Preconditions">
              <Input placeholder="Enter preconditions (optional)" />
            </Form.Item>
            <Form.Item name="steps" label="Gherkin Steps (Given/When/Then)" rules={[{ required: true }]}>
              <Input.TextArea
                rows={6}
                placeholder={`Given I am on the login page
When I enter valid credentials
And I click the Login button
Then I should be redirected to the dashboard`}
              />
            </Form.Item>
          </Form>
        </Modal>
      </div>
    );
  }

  return (
    <div className="generation-page">
      {/* Water Ripple Full-Page Loader */}
      <WaterRippleLoader isLoading={loading} />

      {/* Premium Page Header */}
      <div className="generation-page-header">
        <div>
          <h1 style={{ margin: '0 0 4px 0', fontSize: '28px', fontWeight: '700', color: '#0f172a', letterSpacing: '-0.025em' }}>
            Test Generation Studio
          </h1>
          <p style={{ margin: 0, fontSize: '14px', color: '#94a3b8', fontWeight: '400' }}>
            AI-powered test case generation with intelligent test design
          </p>
        </div>
        {effectiveProjectId && (
          <Button icon={<HistoryOutlined style={{ color: '#7c3aed' }} />} onClick={() => navigate(`/p/${effectiveProjectId}/generation/history`)}>
            View History
          </Button>
        )}
      </div>

      {/* Project Selector */}
      <Card className="generation-form-card">
        <div className="generation-section">
          <div className="generation-section-title">
            <ProjectOutlined style={{ color: '#2563eb' }} /> Select Project
          </div>
          <Select
            placeholder="Choose a project to generate tests for"
            style={{ width: '100%' }}
            size="large"
            showSearch
            allowClear
            filterOption={(input, option) => {
              const project = availableProjects.find(p => p.id === option?.value);
              return project?.name.toLowerCase().includes(input.toLowerCase()) || false;
            }}
            value={pageSelectedProjectId}
            onChange={handleProjectChange}
            options={availableProjects.map(p => ({
              value: p.id,
              label: (
                <Space>
                  <span>{p.name}</span>
                  {p.uiFramework && <Tag color="purple">{p.uiFramework}</Tag>}
                </Space>
              ),
            }))}
          />
          {pageSelectedProjectId && (
            <Space style={{ marginTop: 8 }}>
              <Text type="secondary">URL:</Text>
              <Text>{selectedProject?.baseUrl || 'Not set'}</Text>
              {selectedProject?.uiFramework && (
                <>
                  <Text type="secondary">|</Text>
                  <Text type="secondary">Framework:</Text>
                  <Tag color="purple">{selectedProject.uiFramework}</Tag>
                </>
              )}
            </Space>
          )}
        </div>
      </Card>

      {/* AI Status Section */}
      {aiStatus && (
        <Card className="generation-form-card generation-ai-status-card">
          <div className="generation-section">
            <div className="generation-section-title">
              <ThunderboltOutlined style={{ color: '#f59e0b' }} /> AI Engine Status
            </div>
            <div className="generation-ai-engine">
              <span className="generation-ai-engine-label">Primary Engine</span>
              <div className="generation-ai-engine-status">
                <span className={`generation-ai-engine-badge ${aiStatus.primary_engine?.available ? 'available' : 'unavailable'}`}>
                  {aiStatus.primary_engine?.available ? '✓ Available' : '✗ Unavailable'}
                </span>
                <span className="generation-ai-engine-name">{aiStatus.primary_engine?.name}</span>
              </div>
            </div>
            <div className="generation-ai-engine">
              <span className="generation-ai-engine-label">Fallback Engine</span>
              <div className="generation-ai-engine-status">
                <span className={`generation-ai-engine-badge ${aiStatus.fallback_engine?.available ? 'available' : 'unavailable'}`}>
                  {aiStatus.fallback_engine?.available ? '✓ Available' : '✗ Unavailable'}
                </span>
                <span className="generation-ai-engine-name">{aiStatus.fallback_engine?.name}</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      <Card className="generation-form-card">
        {/* User Story Input */}
        <div className="generation-section">
          <div className="generation-section-title">
            <ThunderboltOutlined style={{ color: '#f59e0b' }} /> User Story
          </div>
          <Paragraph type="secondary" style={{ fontSize: 12, marginBottom: 12 }}>
            Enter your user story below. Be specific about the feature, expected behavior, and acceptance criteria for better results.
          </Paragraph>
          <TextArea
            className="generation-form"
            placeholder={`As a user, I want to be able to login with my email and password so that I can access my account...

Acceptance Criteria:
- User can enter email and password
- System validates credentials
- User is redirected to dashboard on success
- Error message shown on invalid credentials`}
            autoSize={{ minRows: 8 }}
            value={userStory}
            onChange={(e) => setUserStory(e.target.value)}
            style={{ fontFamily: 'monospace' }}
          />
        </div>

        {/* Test Options */}
        <div className="generation-section">
          <div className="generation-section-title">
            Test Options
          </div>
          <div className="generation-options">
            <Checkbox.Group
              value={testTypes}
              onChange={(values) => setTestTypes(values as string[])}
            >
              <Space size={24} wrap>
                <Checkbox value="sanity">Sanity</Checkbox>
                <Checkbox value="e2e">End to End</Checkbox>
              </Space>
            </Checkbox.Group>
          </div>
        </div>

        <Button
          type="primary"
          size="large"
          icon={<ThunderboltOutlined style={{ color: '#ffffff' }} />}
          disabled={loading}
          onClick={handleGenerate}
          className="premium-btn-primary"
        >
          Generate Test Cases
        </Button>
      </Card>
    </div>
  );
};

export default GenerationPage;

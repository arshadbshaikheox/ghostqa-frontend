/**
 * Generation Edit Page
 * Edit test cases from a previous generation job
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  Button,
  Typography,
  message,
  Tag,
  Space,
  Select,
  Table,
  Popconfirm,
  Form,
  Input,
  Spin,
  Modal,
} from 'antd';
import type { TableColumnsType } from 'antd';
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  SaveOutlined,
  CloseOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  WarningOutlined,
  UnorderedListOutlined,
  SecurityScanOutlined,
} from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import type { GeneratedTestCase, TestCaseType } from '@/shared/types';
import '../styles.css';

const { Text } = Typography;

// Mock function to fetch test cases for a generation job (Gherkin format)
const fetchGenerationJob = (generationId: string): Promise<{ userStory: string; testCases: GeneratedTestCase[] }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        userStory: 'As a user, I want to be able to login with my email and password so that I can access my dashboard and manage my account settings.',
        testCases: [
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
        ],
      });
    }, 500);
  });
};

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

export const GenerationEditPage: React.FC = () => {
  const { projectId, generationId } = useParams<{ projectId: string; generationId: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [testCases, setTestCases] = useState<GeneratedTestCase[]>([]);
  const [userStory, setUserStory] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm] = Form.useForm();
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [addForm] = Form.useForm();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [expandedRowKeys, setExpandedRowKeys] = useState<React.Key[]>([]);

  useEffect(() => {
    if (generationId) {
      fetchGenerationJob(generationId).then((data) => {
        setTestCases(data.testCases);
        setUserStory(data.userStory);
        setLoading(false);
      });
    }
  }, [generationId]);

  // Calculate test case counts by type
  const getTestCaseCounts = () => {
    const counts: Record<string, number> = {
      positive: 0,
      negative: 0,
      edge: 0,
      boundary: 0,
      security: 0,
    };
    testCases.forEach((tc) => {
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
      const updatedTestCases = testCases.map((tc) =>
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
    setTestCases(testCases.filter((tc) => tc.id !== id));
    message.success('Test case deleted');
  };

  // Bulk delete handler
  const handleBulkDelete = () => {
    setTestCases(testCases.filter((tc) => !selectedRowKeys.includes(tc.id)));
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
    navigate(`/p/${projectId}/generation/history`);
  };

  // Row selection config
  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    },
  };

  if (loading) {
    return (
      <div style={{ padding: 24, textAlign: 'center' }}>
        <Spin size="large" />
        <div style={{ marginTop: 16 }}>Loading test cases...</div>
      </div>
    );
  }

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
            {type.toUpperCase()}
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
            {priority.toUpperCase()}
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
            <Button type="primary" size="small" icon={<SaveOutlined />} onClick={handleSaveEdit}>
              Save
            </Button>
            <Button size="small" icon={<CloseOutlined />} onClick={handleCancelEdit}>
              Cancel
            </Button>
          </Space>
        ) : (
          <Space>
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
            />
            <Popconfirm
              title="Delete this test case?"
              onConfirm={() => handleDelete(record.id.toString())}
              okText="Yes"
              cancelText="No"
            >
              <Button type="text" size="small" danger icon={<DeleteOutlined />} />
            </Popconfirm>
          </Space>
        ),
    },
  ];

  return (
    <div className="generation-page">
      <PageHeader
        title={`Edit Generation: ${generationId}`}
        subtitle="Modify test cases from this generation job"
        backTo={`/p/${projectId}/generation/history`}
        extra={
          <Space>
            {selectedRowKeys.length > 0 && (
              <Popconfirm
                title={`Delete ${selectedRowKeys.length} selected test case(s)?`}
                onConfirm={handleBulkDelete}
                okText="Yes"
                cancelText="No"
              >
                <Button danger icon={<DeleteOutlined />}>
                  Delete Selected ({selectedRowKeys.length})
                </Button>
              </Popconfirm>
            )}
            <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveAll}>
              Save All
            </Button>
          </Space>
        }
      />

      {/* User Story Card */}
      <Card className="generation-form-card" style={{ marginBottom: 16 }} size="small">
        <Text strong>User Story: </Text>
        <Text type="secondary">{userStory}</Text>
      </Card>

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
                        {record.tags.map((tag) => (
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
                icon={<PlusOutlined />}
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
};

export default GenerationEditPage;

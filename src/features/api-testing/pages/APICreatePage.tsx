/**
 * API Test Create Page
 * Postman-like interface for creating and testing API requests
 */
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Card,
  Input,
  Select,
  Button,
  Space,
  Tabs,
  Table,
  Typography,
  Radio,
  Row,
  Col,
  message,
  Spin,
  Badge,
  Tooltip,
  Dropdown,
} from 'antd';
import type { MenuProps } from 'antd';
import {
  SendOutlined,
  SaveOutlined,
  PlusOutlined,
  DeleteOutlined,
  CopyOutlined,
  DownOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  CodeOutlined,
  FileTextOutlined,
  LockOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import './APICreatePage.css';

const { Text } = Typography;
const { TextArea } = Input;

// HTTP Methods with colors
const httpMethods = [
  { value: 'GET', color: '#52c41a' },
  { value: 'POST', color: '#faad14' },
  { value: 'PUT', color: '#1890ff' },
  { value: 'PATCH', color: '#722ed1' },
  { value: 'DELETE', color: '#f5222d' },
  { value: 'HEAD', color: '#13c2c2' },
  { value: 'OPTIONS', color: '#eb2f96' },
];

// Key-Value pair interface
interface KeyValuePair {
  key: string;
  id: string;
  value: string;
  description?: string;
  enabled: boolean;
}

// Response interface
interface APIResponse {
  status: number;
  statusText: string;
  time: number;
  size: string;
  headers: Record<string, string>;
  body: string;
}

export const APICreatePage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  // Request state
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  // Params state
  const [params, setParams] = useState<KeyValuePair[]>([
    { id: '1', key: '', value: '', description: '', enabled: true },
  ]);

  // Headers state
  const [headers, setHeaders] = useState<KeyValuePair[]>([
    { id: '1', key: 'Content-Type', value: 'application/json', description: '', enabled: true },
    { id: '2', key: '', value: '', description: '', enabled: true },
  ]);

  // Auth state
  const [authType, setAuthType] = useState('none');
  const [authData, setAuthData] = useState({
    basicUsername: '',
    basicPassword: '',
    bearerToken: '',
    apiKeyName: '',
    apiKeyValue: '',
    apiKeyLocation: 'header',
  });

  // Body state
  const [bodyType, setBodyType] = useState('none');
  const [bodyContent, setBodyContent] = useState('');
  const [formData, setFormData] = useState<KeyValuePair[]>([
    { id: '1', key: '', value: '', description: '', enabled: true },
  ]);

  // Response state
  const [response, setResponse] = useState<APIResponse | null>(null);
  const [responseTab, setResponseTab] = useState('body');

  // Add new row to key-value table
  const addRow = (
    data: KeyValuePair[],
    setData: React.Dispatch<React.SetStateAction<KeyValuePair[]>>
  ) => {
    setData([...data, { id: Date.now().toString(), key: '', value: '', description: '', enabled: true }]);
  };

  // Update row in key-value table
  const updateRow = (
    data: KeyValuePair[],
    setData: React.Dispatch<React.SetStateAction<KeyValuePair[]>>,
    id: string,
    field: string,
    value: any
  ) => {
    setData(data.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  // Delete row from key-value table
  const deleteRow = (
    data: KeyValuePair[],
    setData: React.Dispatch<React.SetStateAction<KeyValuePair[]>>,
    id: string
  ) => {
    if (data.length > 1) {
      setData(data.filter((row) => row.id !== id));
    }
  };

  // Key-value table columns
  const getKeyValueColumns = (
    data: KeyValuePair[],
    setData: React.Dispatch<React.SetStateAction<KeyValuePair[]>>
  ) => [
    {
      title: '',
      dataIndex: 'enabled',
      width: 40,
      render: (enabled: boolean, record: KeyValuePair) => (
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => updateRow(data, setData, record.id, 'enabled', e.target.checked)}
          style={{ cursor: 'pointer' }}
        />
      ),
    },
    {
      title: 'Key',
      dataIndex: 'key',
      render: (text: string, record: KeyValuePair) => (
        <Input
          value={text}
          placeholder="Key"
          variant="borderless"
          onChange={(e) => updateRow(data, setData, record.id, 'key', e.target.value)}
          style={{ background: 'transparent' }}
        />
      ),
    },
    {
      title: 'Value',
      dataIndex: 'value',
      render: (text: string, record: KeyValuePair) => (
        <Input
          value={text}
          placeholder="Value"
          variant="borderless"
          onChange={(e) => updateRow(data, setData, record.id, 'value', e.target.value)}
          style={{ background: 'transparent' }}
        />
      ),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      render: (text: string, record: KeyValuePair) => (
        <Input
          value={text}
          placeholder="Description"
          variant="borderless"
          onChange={(e) => updateRow(data, setData, record.id, 'description', e.target.value)}
          style={{ background: 'transparent' }}
        />
      ),
    },
    {
      title: '',
      width: 40,
      render: (_: any, record: KeyValuePair) => (
        <Button
          type="text"
          size="small"
          danger
          icon={<DeleteOutlined />}
          onClick={() => deleteRow(data, setData, record.id)}
          disabled={data.length === 1}
        />
      ),
    },
  ];

  // Send request
  const handleSend = async () => {
    if (!url.trim()) {
      message.warning('Please enter a request URL');
      return;
    }

    setLoading(true);
    setResponse(null);

    // Simulate API call
    setTimeout(() => {
      // Mock response
      const mockResponse: APIResponse = {
        status: Math.random() > 0.3 ? 200 : 404,
        statusText: Math.random() > 0.3 ? 'OK' : 'Not Found',
        time: Math.floor(Math.random() * 500) + 50,
        size: `${Math.floor(Math.random() * 5000) + 500} B`,
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'x-powered-by': 'Express',
          'cache-control': 'no-cache',
          'date': new Date().toUTCString(),
        },
        body: JSON.stringify(
          {
            success: true,
            data: {
              id: 1,
              name: 'Sample User',
              email: 'user@example.com',
              createdAt: new Date().toISOString(),
            },
            message: 'Request successful',
          },
          null,
          2
        ),
      };
      setResponse(mockResponse);
      setLoading(false);
      message.success(`Request completed in ${mockResponse.time}ms`);
    }, 1000);
  };

  // Save test
  const handleSave = () => {
    message.success('API test saved successfully!');
  };

  // Save menu items
  const saveMenuItems: MenuProps['items'] = [
    { key: 'save', label: 'Save', icon: <SaveOutlined /> },
    { key: 'saveAs', label: 'Save As...', icon: <CopyOutlined /> },
    { key: 'addToCollection', label: 'Add to Collection', icon: <PlusOutlined /> },
  ];

  // Get status color
  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return '#52c41a';
    if (status >= 300 && status < 400) return '#1890ff';
    if (status >= 400 && status < 500) return '#faad14';
    return '#f5222d';
  };

  // Get status class for response
  const getStatusClass = (status: number) => {
    if (status >= 200 && status < 300) return 'status-2xx';
    if (status >= 300 && status < 400) return 'status-3xx';
    if (status >= 400 && status < 500) return 'status-4xx';
    return 'status-5xx';
  };

  return (
    <div className="api-create-page">
      <div className="api-page-header">
        <PageHeader
          title="Create API Test"
          subtitle="Build and test API requests"
          backTo={`/p/${projectId}/api-testing`}
        />
      </div>

      <div className="api-create-content">
        {/* Request Section */}
        <Card className="request-card" styles={{ body: { padding: 0 } }}>
          {/* URL Bar */}
          <div className="url-bar-container">
            <Select
              value={method}
              onChange={setMethod}
              className={`method-selector method-${method.toLowerCase()}`}
              size="large"
              popupMatchSelectWidth={false}
            >
              {httpMethods.map((m) => (
                <Select.Option key={m.value} value={m.value}>
                  <span style={{ color: m.color, fontWeight: 600 }}>{m.value}</span>
                </Select.Option>
              ))}
            </Select>
            <div className="url-input">
              <Input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Enter request URL (e.g., https://api.example.com/users)"
                size="large"
                onPressEnter={handleSend}
              />
            </div>
            <Button
              type="primary"
              size="large"
              icon={<SendOutlined />}
              loading={loading}
              onClick={handleSend}
              className={`send-button method-${method.toLowerCase()}`}
            >
              Send
            </Button>
            <Dropdown menu={{ items: saveMenuItems, onClick: ({ key }) => key === 'save' && handleSave() }}>
              <Button size="large" icon={<SaveOutlined />} className="save-dropdown-button">
                Save <DownOutlined />
              </Button>
            </Dropdown>
          </div>

          {/* Request Tabs */}
          <div className="request-tabs-container">
            <Tabs
              className="request-tabs"
              defaultActiveKey="params"
              items={[
            {
              key: 'params',
              label: (
                <span>
                  <SettingOutlined /> Params
                  {params.filter((p) => p.key).length > 0 && (
                    <Badge
                      count={params.filter((p) => p.key && p.enabled).length}
                      size="small"
                      style={{ marginLeft: 8 }}
                    />
                  )}
                </span>
              ),
              children: (
                <div>
                  <Text type="secondary" style={{ marginBottom: 8, display: 'block' }}>
                    Query Parameters
                  </Text>
                  <Table
                    dataSource={params}
                    columns={getKeyValueColumns(params, setParams)}
                    pagination={false}
                    size="small"
                    rowKey="id"
                    style={{ marginBottom: 8 }}
                  />
                  <Button
                    type="dashed"
                    size="small"
                    icon={<PlusOutlined />}
                    onClick={() => addRow(params, setParams)}
                  >
                    Add Parameter
                  </Button>
                </div>
              ),
            },
            {
              key: 'authorization',
              label: (
                <span>
                  <LockOutlined /> Authorization
                </span>
              ),
              children: (
                <div>
                  <Row gutter={24}>
                    <Col span={6}>
                      <Text strong style={{ display: 'block', marginBottom: 8 }}>
                        Type
                      </Text>
                      <Radio.Group
                        value={authType}
                        onChange={(e) => setAuthType(e.target.value)}
                        style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
                      >
                        <Radio value="none">No Auth</Radio>
                        <Radio value="basic">Basic Auth</Radio>
                        <Radio value="bearer">Bearer Token</Radio>
                        <Radio value="apiKey">API Key</Radio>
                      </Radio.Group>
                    </Col>
                    <Col span={18}>
                      {authType === 'none' && (
                        <div
                          style={{
                            padding: 40,
                            textAlign: 'center',
                            background: '#fafafa',
                            borderRadius: 8,
                          }}
                        >
                          <Text type="secondary">
                            This request does not use any authorization.
                          </Text>
                        </div>
                      )}
                      {authType === 'basic' && (
                        <Space direction="vertical" style={{ width: '100%' }}>
                          <div>
                            <Text strong>Username</Text>
                            <Input
                              value={authData.basicUsername}
                              onChange={(e) =>
                                setAuthData({ ...authData, basicUsername: e.target.value })
                              }
                              placeholder="Enter username"
                              style={{ marginTop: 4 }}
                            />
                          </div>
                          <div>
                            <Text strong>Password</Text>
                            <Input.Password
                              value={authData.basicPassword}
                              onChange={(e) =>
                                setAuthData({ ...authData, basicPassword: e.target.value })
                              }
                              placeholder="Enter password"
                              style={{ marginTop: 4 }}
                            />
                          </div>
                        </Space>
                      )}
                      {authType === 'bearer' && (
                        <div>
                          <Text strong>Token</Text>
                          <TextArea
                            value={authData.bearerToken}
                            onChange={(e) =>
                              setAuthData({ ...authData, bearerToken: e.target.value })
                            }
                            placeholder="Enter bearer token"
                            rows={4}
                            style={{ marginTop: 4, fontFamily: 'monospace' }}
                          />
                        </div>
                      )}
                      {authType === 'apiKey' && (
                        <Space direction="vertical" style={{ width: '100%' }}>
                          <div>
                            <Text strong>Key</Text>
                            <Input
                              value={authData.apiKeyName}
                              onChange={(e) =>
                                setAuthData({ ...authData, apiKeyName: e.target.value })
                              }
                              placeholder="e.g., X-API-Key"
                              style={{ marginTop: 4 }}
                            />
                          </div>
                          <div>
                            <Text strong>Value</Text>
                            <Input.Password
                              value={authData.apiKeyValue}
                              onChange={(e) =>
                                setAuthData({ ...authData, apiKeyValue: e.target.value })
                              }
                              placeholder="Enter API key value"
                              style={{ marginTop: 4 }}
                            />
                          </div>
                          <div>
                            <Text strong>Add to</Text>
                            <Select
                              value={authData.apiKeyLocation}
                              onChange={(value) =>
                                setAuthData({ ...authData, apiKeyLocation: value })
                              }
                              style={{ width: '100%', marginTop: 4 }}
                            >
                              <Select.Option value="header">Header</Select.Option>
                              <Select.Option value="query">Query Params</Select.Option>
                            </Select>
                          </div>
                        </Space>
                      )}
                    </Col>
                  </Row>
                </div>
              ),
            },
            {
              key: 'headers',
              label: (
                <span>
                  <FileTextOutlined /> Headers
                  {headers.filter((h) => h.key).length > 0 && (
                    <Badge
                      count={headers.filter((h) => h.key && h.enabled).length}
                      size="small"
                      style={{ marginLeft: 8 }}
                    />
                  )}
                </span>
              ),
              children: (
                <div>
                  <Table
                    dataSource={headers}
                    columns={getKeyValueColumns(headers, setHeaders)}
                    pagination={false}
                    size="small"
                    rowKey="id"
                    style={{ marginBottom: 8 }}
                  />
                  <Button
                    type="dashed"
                    size="small"
                    icon={<PlusOutlined />}
                    onClick={() => addRow(headers, setHeaders)}
                  >
                    Add Header
                  </Button>
                </div>
              ),
            },
            {
              key: 'body',
              label: (
                <span>
                  <CodeOutlined /> Body
                </span>
              ),
              children: (
                <div>
                  <Radio.Group
                    value={bodyType}
                    onChange={(e) => setBodyType(e.target.value)}
                    style={{ marginBottom: 16 }}
                  >
                    <Radio.Button value="none">none</Radio.Button>
                    <Radio.Button value="formData">form-data</Radio.Button>
                    <Radio.Button value="urlencoded">x-www-form-urlencoded</Radio.Button>
                    <Radio.Button value="raw">raw</Radio.Button>
                    <Radio.Button value="binary">binary</Radio.Button>
                  </Radio.Group>

                  {bodyType === 'none' && (
                    <div
                      style={{
                        padding: 40,
                        textAlign: 'center',
                        background: '#fafafa',
                        borderRadius: 8,
                      }}
                    >
                      <Text type="secondary">This request does not have a body.</Text>
                    </div>
                  )}

                  {(bodyType === 'formData' || bodyType === 'urlencoded') && (
                    <div>
                      <Table
                        dataSource={formData}
                        columns={getKeyValueColumns(formData, setFormData)}
                        pagination={false}
                        size="small"
                        rowKey="id"
                        style={{ marginBottom: 8 }}
                      />
                      <Button
                        type="dashed"
                        size="small"
                        icon={<PlusOutlined />}
                        onClick={() => addRow(formData, setFormData)}
                      >
                        Add Field
                      </Button>
                    </div>
                  )}

                  {bodyType === 'raw' && (
                    <div>
                      <Select
                        defaultValue="json"
                        size="small"
                        style={{ marginBottom: 8, width: 150 }}
                      >
                        <Select.Option value="json">JSON</Select.Option>
                        <Select.Option value="text">Text</Select.Option>
                        <Select.Option value="xml">XML</Select.Option>
                        <Select.Option value="html">HTML</Select.Option>
                      </Select>
                      <TextArea
                        value={bodyContent}
                        onChange={(e) => setBodyContent(e.target.value)}
                        placeholder={`{
  "name": "John Doe",
  "email": "john@example.com"
}`}
                        rows={12}
                        style={{ fontFamily: 'monospace', fontSize: 13 }}
                      />
                    </div>
                  )}

                  {bodyType === 'binary' && (
                    <div
                      style={{
                        padding: 40,
                        textAlign: 'center',
                        background: '#fafafa',
                        borderRadius: 8,
                        border: '2px dashed #d9d9d9',
                      }}
                    >
                      <Button icon={<PlusOutlined />}>Select File</Button>
                      <div style={{ marginTop: 8 }}>
                        <Text type="secondary">Click to select a file to upload</Text>
                      </div>
                    </div>
                  )}
                </div>
              ),
            },
              ]}
            />
          </div>
        </Card>

        {/* Response Section */}
        <Card className="response-card" styles={{ body: { padding: 0 } }}>
          {/* Response Header */}
          <div className="response-header">
            <h4 className="response-title">Response</h4>
            {response && (
              <div className="response-meta">
                <Tooltip title="Status">
                  <div className="response-meta-item">
                    {response.status >= 200 && response.status < 300 ? (
                      <CheckCircleOutlined style={{ color: getStatusColor(response.status) }} />
                    ) : (
                      <CloseCircleOutlined style={{ color: getStatusColor(response.status) }} />
                    )}
                    <span className={`status-badge ${getStatusClass(response.status)}`}>
                      {response.status} {response.statusText}
                    </span>
                  </div>
                </Tooltip>
                <div className="response-meta-item">
                  <ClockCircleOutlined style={{ color: '#8c8c8c' }} />
                  <Text type="secondary">{response.time} ms</Text>
                </div>
                <div className="response-meta-item">
                  <FileTextOutlined style={{ color: '#8c8c8c' }} />
                  <Text type="secondary">{response.size}</Text>
                </div>
              </div>
            )}
          </div>

          {/* Loading State */}
          {loading && (
            <div className="response-loading">
              <Spin size="large" />
              <div style={{ marginTop: 16 }}>
                <Text type="secondary">Sending request...</Text>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!loading && !response && (
            <div className="response-empty">
              <SendOutlined className="response-empty-icon" />
              <div className="response-empty-text">
                Enter a URL and click Send to get a response
              </div>
            </div>
          )}

          {/* Response Content */}
          {!loading && response && (
            <Tabs
              className="response-tabs"
              activeKey={responseTab}
              onChange={setResponseTab}
              items={[
                {
                  key: 'body',
                  label: 'Body',
                  children: (
                    <div>
                      <div className="response-body-header">
                        <Radio.Group defaultValue="pretty" size="small" className="body-type-selector">
                          <Radio.Button value="pretty">Pretty</Radio.Button>
                          <Radio.Button value="raw">Raw</Radio.Button>
                          <Radio.Button value="preview">Preview</Radio.Button>
                        </Radio.Group>
                        <div className="response-body-actions">
                          <Button size="small" icon={<CopyOutlined />}>
                            Copy
                          </Button>
                          <Button size="small" icon={<SaveOutlined />}>
                            Save
                          </Button>
                        </div>
                      </div>
                      <pre className="response-code">
                        {response.body}
                      </pre>
                    </div>
                  ),
                },
                {
                  key: 'headers',
                  label: `Headers (${Object.keys(response.headers).length})`,
                  children: (
                    <div className="response-headers-table">
                      <Table
                        dataSource={Object.entries(response.headers).map(([key, value]) => ({
                          key,
                          value,
                        }))}
                        columns={[
                          {
                            title: 'Key',
                            dataIndex: 'key',
                            width: '40%',
                            render: (text: string) => <span className="header-key">{text}</span>,
                          },
                          {
                            title: 'Value',
                            dataIndex: 'value',
                            render: (text: string) => <Text>{text}</Text>,
                          },
                        ]}
                        pagination={false}
                        size="small"
                        rowKey="key"
                      />
                    </div>
                  ),
                },
                {
                  key: 'testResults',
                  label: 'Test Results',
                  children: (
                    <div className="test-results-empty">
                      <Text type="secondary">No tests configured for this request</Text>
                      <div style={{ marginTop: 8 }}>
                        <Button type="link">Add Tests</Button>
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          )}
        </Card>

        {/* Footer Actions */}
        <div className="footer-actions">
          <Space>
            <Button onClick={() => window.close()}>Cancel</Button>
            <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
              Save API Test
            </Button>
          </Space>
        </div>
      </div>
    </div>
  );
};

export default APICreatePage;

/**
 * Artifacts Page - List of uploaded artifacts
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Button, Card, Space, Select } from 'antd';
import { UploadOutlined, EyeOutlined, FileTextOutlined, FolderOutlined, ApiOutlined, FileOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const mockArtifacts = [
  { id: 'art-001', name: 'login.feature', type: 'feature_file', size: '2.3 KB', uploadedAt: '2026-01-12' },
  { id: 'art-002', name: 'api-spec.yaml', type: 'api_spec', size: '15.8 KB', uploadedAt: '2026-01-11' },
  { id: 'art-003', name: 'checkout.feature', type: 'feature_file', size: '4.1 KB', uploadedAt: '2026-01-10' },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'feature_file': return <FileTextOutlined />;
    case 'api_spec': return <ApiOutlined />;
    default: return <FileOutlined />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'feature_file': return 'blue';
    case 'api_spec': return 'green';
    default: return 'gray';
  }
};

export const ArtifactsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: any) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className={`artifacts-stat-icon ${getTypeColor(record.type)}`} style={{ width: 32, height: 32, fontSize: 14 }}>
            {getTypeIcon(record.type)}
          </div>
          <span style={{ fontWeight: 500, color: 'var(--premium-text-primary)' }}>{name}</span>
        </div>
      ),
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <span className="artifact-type-tag">
          {type.replace('_', ' ')}
        </span>
      ),
    },
    {
      title: 'Size',
      dataIndex: 'size',
      key: 'size',
      render: (size: string) => (
        <span className="artifact-size">{size}</span>
      ),
    },
    { title: 'Uploaded', dataIndex: 'uploadedAt', key: 'uploadedAt' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/p/${projectId}/artifacts/${record.id}`)}>
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="artifacts-page">
      <PageHeader
        title="Artifacts"
        subtitle="Manage uploaded test artifacts and specifications"
        extra={
          <Button type="primary" icon={<UploadOutlined />} onClick={() => navigate(`/p/${projectId}/artifacts/upload`)}>
            Upload Artifact
          </Button>
        }
      />

      {/* Stats Grid */}
      <div className="artifacts-stats">
        <div className="artifacts-stat">
          <div className="artifacts-stat-icon blue"><FolderOutlined /></div>
          <div className="artifacts-stat-content">
            <div className="artifacts-stat-label">Total Artifacts</div>
            <div className="artifacts-stat-value">24</div>
          </div>
        </div>
        <div className="artifacts-stat">
          <div className="artifacts-stat-icon green"><FileTextOutlined /></div>
          <div className="artifacts-stat-content">
            <div className="artifacts-stat-label">Feature Files</div>
            <div className="artifacts-stat-value">12</div>
          </div>
        </div>
        <div className="artifacts-stat">
          <div className="artifacts-stat-icon purple"><ApiOutlined /></div>
          <div className="artifacts-stat-content">
            <div className="artifacts-stat-label">API Specs</div>
            <div className="artifacts-stat-value">8</div>
          </div>
        </div>
        <div className="artifacts-stat">
          <div className="artifacts-stat-icon amber"><FileOutlined /></div>
          <div className="artifacts-stat-content">
            <div className="artifacts-stat-label">Other Files</div>
            <div className="artifacts-stat-value">4</div>
          </div>
        </div>
      </div>

      <Card className="artifacts-table-card">
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--premium-border-light, #f0f0f0)' }}>
          <Space>
            <Select placeholder="Filter by type" style={{ width: 200 }} allowClear>
              <Select.Option value="feature_file">Feature Files</Select.Option>
              <Select.Option value="api_spec">API Specs</Select.Option>
            </Select>
          </Space>
        </div>
        <Table
          dataSource={mockArtifacts}
          columns={columns}
          rowKey="id"
          className="artifacts-table"
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  );
};

export default ArtifactsPage;

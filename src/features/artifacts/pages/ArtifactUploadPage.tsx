/**
 * Artifact Upload Page
 */
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, Upload, Select, message } from 'antd';
import { InboxOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const { Dragger } = Upload;

export const ArtifactUploadPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const [fileType, setFileType] = useState<string>('feature_file');

  const uploadProps = {
    name: 'file',
    multiple: true,
    action: '/api/upload',
    onChange(info: any) {
      if (info.file.status === 'done') {
        message.success(`${info.file.name} uploaded successfully`);
      } else if (info.file.status === 'error') {
        message.error(`${info.file.name} upload failed.`);
      }
    },
  };

  return (
    <div className="artifacts-page">
      <PageHeader
        title="Upload Artifacts"
        subtitle="Upload feature files and test data"
        backTo={`/p/${projectId}/artifacts`}
      />

      <Card className="artifacts-table-card">
        <div style={{ padding: 20 }}>
          <div style={{ marginBottom: 20 }}>
            <label style={{
              display: 'block',
              marginBottom: 8,
              fontSize: 12,
              fontWeight: 500,
              color: 'var(--premium-text-secondary)',
            }}>
              Artifact Type
            </label>
            <Select
              value={fileType}
              onChange={setFileType}
              style={{ width: 280 }}
            >
              <Select.Option value="feature_file">Feature File (.feature)</Select.Option>
              <Select.Option value="api_spec">API Specification (OpenAPI/Swagger)</Select.Option>
              <Select.Option value="postman">Postman Collection</Select.Option>
            </Select>
          </div>

          <div className="artifacts-upload">
            <Dragger {...uploadProps}>
              <p className="ant-upload-drag-icon">
                <InboxOutlined style={{ color: 'var(--premium-accent-blue)', fontSize: 48 }} />
              </p>
              <p className="ant-upload-text" style={{ color: 'var(--premium-text-primary)', fontWeight: 500 }}>
                Click or drag files to upload
              </p>
              <p className="ant-upload-hint" style={{ color: 'var(--premium-text-muted)' }}>
                Support for single or bulk upload. Supported formats: .feature, .yaml, .json
              </p>
            </Dragger>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ArtifactUploadPage;

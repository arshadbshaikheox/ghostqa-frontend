/**
 * Reports Page
 */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Button, Select, Space } from 'antd';
import { DownloadOutlined, EyeOutlined, FileTextOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const mockReports = [
  { id: 'rpt-001', name: 'Weekly Summary', type: 'execution_summary', generatedAt: '2026-01-12', size: '2.4 MB' },
  { id: 'rpt-002', name: 'Detailed Report', type: 'detailed', generatedAt: '2026-01-11', size: '8.1 MB' },
  { id: 'rpt-003', name: 'Defect Readiness', type: 'defect_readiness', generatedAt: '2026-01-10', size: '1.2 MB' },
];

export const ReportsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  return (
    <div className="reports-page">
      <PageHeader
        title="Reports"
        subtitle="View and download test reports"
        showBackButton={false}
        extra={
          <Button type="primary" icon={<FileTextOutlined />}>
            Generate Report
          </Button>
        }
      />

      <Card className="reports-table-card">
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--premium-border-light)' }}>
          <Space>
            <Select placeholder="Filter by type" style={{ width: 200 }} allowClear>
              <Select.Option value="execution_summary">Execution Summary</Select.Option>
              <Select.Option value="detailed">Detailed</Select.Option>
              <Select.Option value="defect_readiness">Defect Readiness</Select.Option>
            </Select>
          </Space>
        </div>
        <Table
          dataSource={mockReports}
          className="reports-table"
          columns={[
            {
              title: 'Name',
              dataIndex: 'name',
              key: 'name',
              render: (name: string) => <span style={{ fontWeight: 500, color: 'var(--premium-text-primary)' }}>{name}</span>
            },
            {
              title: 'Type',
              dataIndex: 'type',
              key: 'type',
              render: (t: string) => (
                <span style={{
                  padding: '2px 8px',
                  borderRadius: 4,
                  fontSize: 11,
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  background: 'var(--premium-bg-subtle)',
                  color: 'var(--premium-text-secondary)'
                }}>
                  {t.replace('_', ' ')}
                </span>
              )
            },
            { title: 'Generated', dataIndex: 'generatedAt', key: 'generatedAt' },
            {
              title: 'Size',
              dataIndex: 'size',
              key: 'size',
              render: (size: string) => (
                <span style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--premium-text-secondary)' }}>
                  {size}
                </span>
              )
            },
            {
              title: 'Actions',
              key: 'actions',
              render: (_: any, r: any) => (
                <Space>
                  <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => navigate(`/p/${projectId}/reports/${r.id}`)}>
                    View
                  </Button>
                  <Button type="link" size="small" icon={<DownloadOutlined />}>
                    Download
                  </Button>
                </Space>
              )
            },
          ]}
          rowKey="id"
        />
      </Card>
    </div>
  );
};

export default ReportsPage;

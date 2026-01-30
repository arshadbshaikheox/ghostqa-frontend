/**
 * Report Detail Page
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, Button, Descriptions, Space, Empty } from 'antd';
import { DownloadOutlined, FilePdfOutlined, FileExcelOutlined, FileTextOutlined, ClockCircleOutlined, DatabaseOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

export const ReportDetailPage: React.FC = () => {
  const { projectId, reportId } = useParams<{ projectId: string; reportId: string }>();

  return (
    <div className="reports-page">
      <PageHeader
        title={`Report: ${reportId}`}
        subtitle="View report details and download options"
        backTo={`/p/${projectId}/reports`}
      />

      {/* Stats Grid */}
      <div className="reports-stats">
        <div className="reports-stat">
          <div className="reports-stat-icon blue"><FileTextOutlined /></div>
          <div className="reports-stat-content">
            <div className="reports-stat-label">Report Type</div>
            <div className="reports-stat-value" style={{ fontSize: 14 }}>Execution Summary</div>
          </div>
        </div>
        <div className="reports-stat">
          <div className="reports-stat-icon green"><ClockCircleOutlined /></div>
          <div className="reports-stat-content">
            <div className="reports-stat-label">Generated</div>
            <div className="reports-stat-value" style={{ fontSize: 14 }}>2026-01-12 10:30</div>
          </div>
        </div>
        <div className="reports-stat">
          <div className="reports-stat-icon purple"><DatabaseOutlined /></div>
          <div className="reports-stat-content">
            <div className="reports-stat-label">Size</div>
            <div className="reports-stat-value">2.4 MB</div>
          </div>
        </div>
        <div className="reports-stat">
          <div className="reports-stat-icon amber"><DownloadOutlined /></div>
          <div className="reports-stat-content">
            <div className="reports-stat-label">Runs Included</div>
            <div className="reports-stat-value">5</div>
          </div>
        </div>
      </div>

      <Card className="reports-table-card" style={{ marginBottom: 16 }}>
        <div style={{ padding: 16 }}>
          <Descriptions column={2} size="small">
            <Descriptions.Item label="Report Name">
              <span style={{ fontWeight: 500 }}>Weekly Summary Report</span>
            </Descriptions.Item>
            <Descriptions.Item label="Format">
              <span className="report-type">PDF + Excel</span>
            </Descriptions.Item>
          </Descriptions>
        </div>
      </Card>

      <Card className="reports-table-card" title="Download Options" style={{ marginBottom: 16 }}>
        <div style={{ padding: 16 }}>
          <Space size="middle">
            <Button type="primary" icon={<FilePdfOutlined />} size="large">
              Download PDF
            </Button>
            <Button icon={<FileExcelOutlined />} size="large">
              Download Excel
            </Button>
          </Space>
        </div>
      </Card>

      <Card className="reports-table-card" title="Preview">
        <div style={{ padding: 24 }}>
          <Empty description="Report preview will be available after API integration" />
        </div>
      </Card>
    </div>
  );
};

export default ReportDetailPage;

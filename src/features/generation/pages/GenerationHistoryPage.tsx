/**
 * Generation History Page
 * List of past generation jobs
 */

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Tag, Button, Card } from 'antd';
import { EyeOutlined, PlusOutlined, EditOutlined } from '@ant-design/icons';
import { PageHeader } from '@/shared/components/PageHeader';
import '../styles.css';

const mockHistory = [
  { id: 'gen-001', status: 'completed', userStory: 'Login functionality...', createdAt: '2026-01-12 10:30' },
  { id: 'gen-002', status: 'completed', userStory: 'Shopping cart...', createdAt: '2026-01-11 14:20' },
  { id: 'gen-003', status: 'processing', userStory: 'User profile...', createdAt: '2026-01-12 11:00' },
  { id: 'gen-004', status: 'failed', userStory: 'Payment flow...', createdAt: '2026-01-10 09:15' },
];

export const GenerationHistoryPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const colors: Record<string, string> = { completed: 'green', processing: 'blue', failed: 'red' };
        return <Tag color={colors[status]}>{status.toUpperCase()}</Tag>;
      },
    },
    {
      title: 'User Story',
      dataIndex: 'userStory',
      key: 'userStory',
      render: (text: string) => text.substring(0, 50) + '...',
    },
    { title: 'Created', dataIndex: 'createdAt', key: 'createdAt' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/p/${projectId}/generation/${record.id}`)}
          >
            View
          </Button>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => navigate(`/p/${projectId}/generation/${record.id}/edit`)}
            disabled={record.status !== 'completed'}
          >
            Edit
          </Button>
        </>
      ),
    },
  ];

  return (
    <div className="generation-history-page">
      <PageHeader
        title="Generation History"
        subtitle="View past test generation jobs"
        showBackButton={false}
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate(`/p/${projectId}/generation`)}>
            New Generation
          </Button>
        }
      />

      <Card className="generation-table-card">
        <Table
          dataSource={mockHistory}
          columns={columns}
          rowKey="id"
          className="generation-table"
        />
      </Card>
    </div>
  );
};

export default GenerationHistoryPage;

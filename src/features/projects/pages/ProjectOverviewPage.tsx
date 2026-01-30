/**
 * Project Overview Page
 * Shows project-specific information, stats, and quick actions
 */

import React, { useState, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Row,
  Col,
  Card,
  Statistic,
  Typography,
  Button,
  Space,
  Tag,
  Progress,
  message,
  Tooltip,
  Segmented,
} from 'antd';
import {
  CheckCircleOutlined,
  SyncOutlined,
  BugOutlined,
  PlayCircleOutlined,
  EyeOutlined,
  ApiOutlined,
  ThunderboltOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  ReloadOutlined,
  RobotOutlined,
  ExperimentOutlined,
  RiseOutlined,
  ProjectOutlined,
  GlobalOutlined,
  SettingOutlined,
  FolderAddOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons';
import { useProject } from '@/contexts/ProjectContext';

const { Title, Text } = Typography;

// Project-specific stats data
const projectStatsData = {
  today: {
    totalRuns: 3,
    passRate: 85.0,
    activeBugs: 2,
    testsGenerated: 5,
    change: { runs: +1, passRate: -3.0, bugs: +1, tests: +2 },
  },
  week: {
    totalRuns: 18,
    passRate: 91.2,
    activeBugs: 4,
    testsGenerated: 22,
    change: { runs: +5, passRate: +2.1, bugs: -1, tests: +8 },
  },
  month: {
    totalRuns: 72,
    passRate: 93.5,
    activeBugs: 6,
    testsGenerated: 89,
    change: { runs: +15, passRate: +4.2, bugs: -3, tests: +28 },
  },
};

export const ProjectOverviewPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { selectedProject } = useProject();
  const [timePeriod, setTimePeriod] = useState<string>('week');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const currentData = projectStatsData[timePeriod as keyof typeof projectStatsData];

  const handleTimePeriodChange = useCallback((value: string) => {
    setTimePeriod(value);
  }, []);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      message.success('Project data refreshed');
    }, 1000);
  }, []);

  const getEnvironmentColor = (env?: string) => {
    switch (env?.toLowerCase()) {
      case 'production': return 'green';
      case 'staging': return 'orange';
      case 'development': return 'blue';
      default: return 'default';
    }
  };

  const StatCard: React.FC<{
    title: string;
    value: number;
    suffix?: string;
    icon: React.ReactNode;
    color: string;
    change?: number;
  }> = ({ title, value, suffix, icon, color, change }) => (
    <Card className="dashboard-stat-card" hoverable>
      <div className="stat-card-content">
        <div className="stat-card-icon" style={{ backgroundColor: `${color}15` }}>
          {React.cloneElement(icon as React.ReactElement, { style: { color, fontSize: 24 } })}
        </div>
        <Statistic title={title} value={value} suffix={suffix} valueStyle={{ color }} />
        {change !== undefined && (
          <div className="stat-card-change">
            {change >= 0 ? (
              <Text type="success"><ArrowUpOutlined /> +{Math.abs(change)}{suffix || ''}</Text>
            ) : (
              <Text type="danger"><ArrowDownOutlined /> {change}{suffix || ''}</Text>
            )}
          </div>
        )}
      </div>
    </Card>
  );

  return (
    <div className="dashboard-page">
      {/* Project Header */}
      <Card style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #1890ff 0%, #722ed1 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: 28,
              flexShrink: 0,
            }}
          >
            <ProjectOutlined />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <Title level={3} style={{ margin: 0 }}>
                {selectedProject?.name || 'Project Overview'}
              </Title>
              {selectedProject?.environment && (
                <Tag color={getEnvironmentColor(selectedProject.environment)}>
                  {selectedProject.environment}
                </Tag>
              )}
              {selectedProject?.uiFramework && (
                <Tag color="purple">{selectedProject.uiFramework}</Tag>
              )}
            </div>
            {selectedProject?.description && (
              <Text type="secondary" style={{ display: 'block', marginBottom: 8 }}>
                {selectedProject.description}
              </Text>
            )}
            {selectedProject?.baseUrl && (
              <Space size="small">
                <GlobalOutlined style={{ color: '#1890ff' }} />
                <a href={selectedProject.baseUrl} target="_blank" rel="noopener noreferrer">
                  {selectedProject.baseUrl}
                </a>
              </Space>
            )}
          </div>
          <Space>
            <Link to="/projects">
              <Button icon={<ArrowLeftOutlined />}>
                Back to Projects
              </Button>
            </Link>
            <Link to={`/p/${projectId}/settings`}>
              <Button type="primary" icon={<SettingOutlined />}>
                Project Settings
              </Button>
            </Link>
          </Space>
        </div>
      </Card>

      {/* Time Period Selector */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <Space>
          <Segmented
            options={[
              { label: 'Today', value: 'today' },
              { label: 'Week', value: 'week' },
              { label: 'Month', value: 'month' },
            ]}
            value={timePeriod}
            onChange={(value) => handleTimePeriodChange(value as string)}
          />
          <Tooltip title="Refresh">
            <Button
              icon={<ReloadOutlined spin={isRefreshing} />}
              onClick={handleRefresh}
            />
          </Tooltip>
        </Space>
      </div>

      {/* Project Stats Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Test Runs"
            value={currentData.totalRuns}
            icon={<SyncOutlined />}
            color="#1890ff"
            change={currentData.change.runs}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Pass Rate"
            value={currentData.passRate}
            suffix="%"
            icon={<CheckCircleOutlined />}
            color="#52c41a"
            change={currentData.change.passRate}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Open Bugs"
            value={currentData.activeBugs}
            icon={<BugOutlined />}
            color="#f5222d"
            change={currentData.change.bugs}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Tests Generated"
            value={currentData.testsGenerated}
            icon={<RobotOutlined />}
            color="#722ed1"
            change={currentData.change.tests}
          />
        </Col>
      </Row>

      {/* Main Content */}
      <Row gutter={[16, 16]}>
        {/* Quick Actions */}
        <Col xs={24} lg={12}>
          <Card
            title={<Space><ThunderboltOutlined /><span>Project Actions</span></Space>}
            className="dashboard-card"
          >
            <Row gutter={[12, 12]}>
              <Col span={12}>
                <Link to={`/p/${projectId}/execution`}>
                  <Button type="primary" icon={<PlayCircleOutlined />} block size="large">
                    Run Tests
                  </Button>
                </Link>
              </Col>
              <Col span={12}>
                <Link to={`/p/${projectId}/generation`}>
                  <Button icon={<RobotOutlined />} block size="large">
                    Generate Tests
                  </Button>
                </Link>
              </Col>
              <Col span={12}>
                <Link to={`/p/${projectId}/api-testing`}>
                  <Button icon={<ApiOutlined />} block size="large">
                    API Testing
                  </Button>
                </Link>
              </Col>
              <Col span={12}>
                <Link to={`/p/${projectId}/visual`}>
                  <Button icon={<EyeOutlined />} block size="large">
                    Visual Tests
                  </Button>
                </Link>
              </Col>
              <Col span={12}>
                <Link to={`/p/${projectId}/bugs`}>
                  <Button icon={<BugOutlined />} block size="large">
                    View Bugs
                  </Button>
                </Link>
              </Col>
              <Col span={12}>
                <Button
                  icon={<FolderAddOutlined />}
                  block
                  size="large"
                  onClick={() => message.info('Folder creation coming soon!')}
                >
                  Create Folder
                </Button>
              </Col>
              <Col span={12}>
                <Link to={`/p/${projectId}/settings`}>
                  <Button icon={<SettingOutlined />} block size="large">
                    Settings
                  </Button>
                </Link>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Project Health */}
        <Col xs={24} lg={12}>
          <Card
            title={<Space><RiseOutlined /><span>Project Health</span></Space>}
            className="dashboard-card"
          >
            <div className="health-score">
              <Progress
                type="dashboard"
                percent={Math.round(currentData.passRate)}
                format={(percent) => (
                  <div className="health-score-value">
                    <span className="score">{percent}</span>
                    <span className="label">Health</span>
                  </div>
                )}
                strokeColor={{ '0%': '#52c41a', '100%': '#1890ff' }}
                size={160}
              />
              <div className="health-metrics">
                <div className="metric">
                  <Text type="secondary">Stability</Text>
                  <Text strong style={{ color: '#52c41a' }}>92%</Text>
                </div>
                <div className="metric">
                  <Text type="secondary">Coverage</Text>
                  <Text strong style={{ color: '#1890ff' }}>68%</Text>
                </div>
                <div className="metric">
                  <Text type="secondary">Flakiness</Text>
                  <Text strong style={{ color: '#faad14' }}>5%</Text>
                </div>
              </div>
            </div>
          </Card>
        </Col>

        {/* Test Distribution for this Project */}
        <Col xs={24}>
          <Card
            title={<Space><ExperimentOutlined /><span>Test Distribution</span></Space>}
            className="dashboard-card"
          >
            <Row gutter={[24, 16]}>
              <Col xs={24} sm={12} md={6}>
                <div className="breakdown-item">
                  <div className="breakdown-header">
                    <Text>UI Tests</Text>
                    <Text strong>32</Text>
                  </div>
                  <Progress percent={52} strokeColor="#1890ff" size="small" />
                </div>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <div className="breakdown-item">
                  <div className="breakdown-header">
                    <Text>API Tests</Text>
                    <Text strong>18</Text>
                  </div>
                  <Progress percent={29} strokeColor="#52c41a" size="small" />
                </div>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <div className="breakdown-item">
                  <div className="breakdown-header">
                    <Text>Visual Tests</Text>
                    <Text strong>8</Text>
                  </div>
                  <Progress percent={13} strokeColor="#722ed1" size="small" />
                </div>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <div className="breakdown-item">
                  <div className="breakdown-header">
                    <Text>Performance</Text>
                    <Text strong>4</Text>
                  </div>
                  <Progress percent={6} strokeColor="#faad14" size="small" />
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ProjectOverviewPage;

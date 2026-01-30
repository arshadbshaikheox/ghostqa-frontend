/**
 * Dashboard Page - Premium Redesign
 * Modern, clean, enterprise-grade dashboard
 */

import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Typography, Tooltip, Progress, message } from 'antd';
import '../styles.css';
import {
  CheckCircleOutlined,
  SyncOutlined,
  BugOutlined,
  PlayCircleOutlined,
  EyeOutlined,
  ApiOutlined,
  ThunderboltOutlined,
  ReloadOutlined,
  RobotOutlined,
  RiseOutlined,
  FolderOutlined,
  BarChartOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;

// Platform-wide stats data generator
const generatePlatformData = () => ({
  today: {
    totalRuns: 24 + Math.floor(Math.random() * 5),
    passRate: 89.2 + (Math.random() * 2 - 1),
    activeBugs: 8 + Math.floor(Math.random() * 3),
    testsGenerated: 35 + Math.floor(Math.random() * 5),
    totalProjects: 5,
    change: { runs: +6, passRate: -1.5, bugs: +2, tests: +12 },
  },
  week: {
    totalRuns: 156 + Math.floor(Math.random() * 10),
    passRate: 93.1 + (Math.random() * 2 - 1),
    activeBugs: 15 + Math.floor(Math.random() * 3),
    testsGenerated: 178 + Math.floor(Math.random() * 10),
    totalProjects: 5,
    change: { runs: +28, passRate: +2.8, bugs: -4, tests: +45 },
  },
  month: {
    totalRuns: 642 + Math.floor(Math.random() * 20),
    passRate: 94.7 + (Math.random() * 2 - 1),
    activeBugs: 23 + Math.floor(Math.random() * 5),
    testsGenerated: 712 + Math.floor(Math.random() * 20),
    totalProjects: 5,
    change: { runs: +98, passRate: +4.1, bugs: -12, tests: +186 },
  },
});

// Recent project activity
const recentProjects = [
  { id: 'demo-project-1', name: 'Demo Project', lastRun: '2 hours ago', passRate: 91, status: 'passed' },
  { id: '2', name: 'E-commerce Platform', lastRun: '5 hours ago', passRate: 88, status: 'failed' },
  { id: '3', name: 'Mobile API', lastRun: '1 day ago', passRate: 95, status: 'passed' },
  { id: '4', name: 'Admin Dashboard', lastRun: '2 days ago', passRate: 100, status: 'passed' },
  { id: '5', name: 'Payment Gateway', lastRun: '3 days ago', passRate: 82, status: 'passed' },
];

// Test distribution data
const testDistribution = [
  { label: 'UI Tests', count: 312, percent: 52, color: 'blue' },
  { label: 'API Tests', count: 178, percent: 30, color: 'green' },
  { label: 'Visual Tests', count: 68, percent: 11, color: 'purple' },
  { label: 'Performance', count: 42, percent: 7, color: 'amber' },
];

// Quick action items
const quickActions = [
  { label: 'All Projects', icon: <FolderOutlined />, link: '/projects' },
  { label: 'Run Tests', icon: <PlayCircleOutlined />, link: '/p/demo-project-1/execution' },
  { label: 'Generate Tests', icon: <RobotOutlined />, link: '/p/demo-project-1/generation' },
  { label: 'API Testing', icon: <ApiOutlined />, link: '/p/demo-project-1/api-testing' },
  { label: 'Visual Tests', icon: <EyeOutlined />, link: '/p/demo-project-1/visual' },
  { label: 'View Bugs', icon: <BugOutlined />, link: '/p/demo-project-1/bugs' },
];

// Metric Card Component
interface MetricCardProps {
  label: string;
  value: number;
  suffix?: string;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'red' | 'purple' | 'cyan';
}

const MetricCard: React.FC<MetricCardProps> = ({ label, value, suffix, icon, color }) => (
  <div className="metric-card">
    <div className={`metric-icon ${color}`}>{icon}</div>
    <div className="metric-content">
      <div className="metric-label">{label}</div>
      <div className="metric-value-row">
        <span className="metric-value">{value}</span>
        {suffix && <span className="metric-suffix">{suffix}</span>}
      </div>
    </div>
  </div>
);

// Pass Rate Helper
const getPassRateClass = (rate: number) => {
  if (rate >= 90) return 'high';
  if (rate >= 70) return 'medium';
  return 'low';
};

const GeneratedTestsSummaryCard: React.FC = () => (
  <div className="metric-card">
    <div className="metric-icon cyan">
      <RobotOutlined />
    </div>
    <div className="metric-content">
      <div className="metric-label">Generated Tests</div>
      <div className="metric-value-row">
        <span className="metric-value">12</span>
      </div>
    </div>
  </div>
);

export const DashboardPage: React.FC = () => {
  const [timePeriod, setTimePeriod] = useState<string>('week');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [platformData, setPlatformData] = useState(generatePlatformData());

  const currentData = platformData[timePeriod as keyof typeof platformData];

  const handleTimePeriodChange = useCallback((value: string) => {
    setTimePeriod(value);
  }, []);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setPlatformData(generatePlatformData());
      setIsRefreshing(false);
      message.success('Dashboard refreshed');
    }, 800);
  }, []);

  return (
    <div className="dashboard-page">
      {/* Header */}
      <header className="dashboard-header">
        <div className="dashboard-header-left">
          <Title level={2}>Platform Dashboard</Title>
          <Text type="secondary">Overview across all projects</Text>
        </div>
        <div className="dashboard-header-right">
          <div className="time-toggle">
            {['today', 'week', 'month'].map((period) => (
              <button
                key={period}
                className={`time-toggle-btn ${timePeriod === period ? 'active' : ''}`}
                onClick={() => handleTimePeriodChange(period)}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
          <Tooltip title="Refresh">
            <button
              className={`ant-btn ${isRefreshing ? 'refreshing' : ''}`}
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <ReloadOutlined />
            </button>
          </Tooltip>
        </div>
      </header>

      {/* Metrics Row */}
      <div className="dashboard-metrics">
        <MetricCard
          label="Projects"
          value={currentData.totalProjects}
          icon={<FolderOutlined />}
          color="purple"
        />
        <MetricCard
          label="Total Runs"
          value={currentData.totalRuns}
          icon={<SyncOutlined />}
          color="blue"
        />
        <MetricCard
          label="Pass Rate"
          value={parseFloat(currentData.passRate.toFixed(1))}
          suffix="%"
          icon={<CheckCircleOutlined />}
          color="green"
        />
        <MetricCard
          label="Active Bugs"
          value={currentData.activeBugs}
          icon={<BugOutlined />}
          color="red"
        />
        <GeneratedTestsSummaryCard />
      </div>

      {/* Main Grid */}
      <div className="dashboard-grid">
        {/* Projects Table */}
        <div className="dash-card projects-card">
          <div className="dash-card-header">
            <div className="dash-card-title">
              <FolderOutlined />
              Recent Project Activity
            </div>
            <Link to="/projects" className="dash-card-action">View All</Link>
          </div>
          <table className="projects-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Last Run</th>
                <th>Pass Rate</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentProjects.map((project) => (
                <tr key={project.id}>
                  <td>
                    <div className="project-name">
                      <FolderOutlined />
                      <Link to={`/p/${project.id}`}>{project.name}</Link>
                    </div>
                  </td>
                  <td>
                    <span className="last-run">{project.lastRun}</span>
                  </td>
                  <td>
                    <div className="pass-rate-bar">
                      <div className="pass-rate-track">
                        <div
                          className={`pass-rate-fill ${getPassRateClass(project.passRate)}`}
                          style={{ width: `${project.passRate}%` }}
                        />
                      </div>
                      <span className="pass-rate-value">{project.passRate}%</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${project.status}`}>
                      <span className="status-dot" />
                      {project.status}
                    </span>
                  </td>
                  <td>
                    <Link to={`/p/${project.id}`} className="view-btn">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quick Actions */}
        <div className="dash-card actions-card">
          <div className="dash-card-header">
            <div className="dash-card-title">
              <ThunderboltOutlined />
              Quick Actions
            </div>
          </div>
          <div className="dash-card-body">
            <div className="actions-grid">
              {quickActions.map((action) => (
                <Link key={action.label} to={action.link} className="action-btn">
                  {action.icon}
                  {action.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Platform Health */}
        <div className="dash-card health-card">
          <div className="dash-card-header">
            <div className="dash-card-title">
              <RiseOutlined />
              Platform Health
            </div>
          </div>
          <div className="dash-card-body">
            <div className="health-content">
              <div className="health-gauge">
                <Progress
                  type="circle"
                  percent={Math.round(currentData.passRate)}
                  strokeColor={{
                    '0%': '#059669',
                    '100%': '#2563eb',
                  }}
                  strokeWidth={10}
                  size={120}
                />
                <div className="health-gauge-center">
                  <div className="health-gauge-value">{Math.round(currentData.passRate)}</div>
                  <div className="health-gauge-label">Score</div>
                </div>
              </div>
              <div className="health-stats">
                <div className="health-stat">
                  <span className="health-stat-label">Stability</span>
                  <span className="health-stat-value green">95%</span>
                </div>
                <div className="health-stat">
                  <span className="health-stat-label">Coverage</span>
                  <span className="health-stat-value blue">78%</span>
                </div>
                <div className="health-stat">
                  <span className="health-stat-label">Flakiness</span>
                  <span className="health-stat-value amber">3%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Test Distribution */}
        <div className="dash-card distribution-card">
          <div className="dash-card-header">
            <div className="dash-card-title">
              <BarChartOutlined />
              Test Distribution
            </div>
            <Link to="/p/demo-project-1/reports" className="dash-card-action">Reports</Link>
          </div>
          <div className="dash-card-body">
            <div className="distribution-grid">
              {testDistribution.map((item) => (
                <div key={item.label} className="distribution-item">
                  <div className="distribution-header">
                    <span className="distribution-label">{item.label}</span>
                    <span className="distribution-value">{item.count}</span>
                  </div>
                  <div className="distribution-bar">
                    <div
                      className={`distribution-fill ${item.color}`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

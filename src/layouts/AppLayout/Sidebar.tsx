/**
 * Sidebar Navigation
 * Collapsible sidebar with navigation menu for all project modules
 */

import React, { useState, useEffect } from 'react';
import { Layout, Menu } from 'antd';
import type { MenuProps } from 'antd';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import {
  DashboardOutlined,
  ThunderboltOutlined,
  PlayCircleOutlined,
  ApiOutlined,
  RocketOutlined,
  EyeOutlined,
  FileSearchOutlined,
  BugOutlined,
  BarChartOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  FolderOutlined,
} from '@ant-design/icons';
import './styles.css';

const { Sider } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode,
  key: string,
  icon?: React.ReactNode,
  children?: MenuItem[],
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

// Menu items - Dashboard and Projects are global routes, others are project-relative
const menuItems: MenuItem[] = [
  getItem('Dashboard', 'dashboard', <DashboardOutlined />),
  getItem('Projects', 'projects', <FolderOutlined />),
  getItem('Generation', 'generation', <ThunderboltOutlined />),
  getItem('Execution', 'execution', <PlayCircleOutlined />),
  getItem('API Testing', 'api-testing', <ApiOutlined />),
  getItem('Performance', 'performance', <RocketOutlined />),
  getItem('Visual', 'visual', <EyeOutlined />),
  getItem('Reports', 'reports', <FileSearchOutlined />),
  getItem('Bugs', 'bugs', <BugOutlined />),
  getItem('Analytics', 'analytics', <BarChartOutlined />),
];

interface SidebarProps {
  collapsed?: boolean;
  onCollapse?: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed: controlledCollapsed, onCollapse }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { projectId } = useParams<{ projectId: string }>();
  const [internalCollapsed, setInternalCollapsed] = useState(false);

  // Use controlled collapsed state if provided, otherwise use internal state
  const collapsed = controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;

  // Get the current route key from location pathname
  const getCurrentKey = (): string => {
    const pathname = location.pathname;

    // Special case for global /dashboard route
    if (pathname === '/dashboard') {
      return 'dashboard';
    }

    // Special case for global /projects route
    if (pathname === '/projects' || pathname.startsWith('/projects/')) {
      return 'projects';
    }

    // Extract the path after /p/:projectId/
    const match = pathname.match(/^\/p\/[^/]+\/(.*)$/);
    if (match && match[1]) {
      // Return the first segment of the path after projectId
      const segment = match[1].split('/')[0];
      return segment || '';
    }
    // If we're at /p/:projectId (project dashboard), no sidebar item is selected
    if (pathname.match(/^\/p\/[^/]+\/?$/)) {
      return '';
    }
    return '';
  };

  const [selectedKeys, setSelectedKeys] = useState<string[]>([getCurrentKey()]);

  // Update selected keys when location changes
  useEffect(() => {
    setSelectedKeys([getCurrentKey()]);
  }, [location.pathname]);

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    // Global routes - Dashboard and Projects
    if (e.key === 'dashboard') {
      navigate('/dashboard');
      return;
    }
    if (e.key === 'projects') {
      navigate('/projects');
      return;
    }
    // Navigate to the project-relative path
    const basePath = `/p/${projectId}`;
    const targetPath = `${basePath}/${e.key}`;
    navigate(targetPath);
  };

  const handleCollapse = (value: boolean) => {
    if (onCollapse) {
      onCollapse(value);
    } else {
      setInternalCollapsed(value);
    }
  };

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={handleCollapse}
      width={240}
      className="app-sidebar"
      theme="light"
      trigger={
        <div className="sidebar-trigger">
          {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        </div>
      }
    >
      <Menu
        mode="inline"
        theme="light"
        selectedKeys={selectedKeys}
        onClick={handleMenuClick}
        items={menuItems}
        className="sidebar-menu"
      />
    </Sider>
  );
};

/**
 * Main Application Layout
 * Combines Header, Sidebar, and Content area
 */

import React, { useState } from 'react';
import { Layout } from 'antd';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import type { Project } from '@/shared/types';
import './styles.css';

const { Content } = Layout;

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleProjectChange = (project: Project) => {
    console.log('Project changed:', project);
    // Additional logic for project change can be added here
    // For example, refresh data, update breadcrumbs, etc.
  };

  const handleSidebarCollapse = (collapsed: boolean) => {
    setSidebarCollapsed(collapsed);
  };

  return (
    <Layout className="app-layout">
      <Header onProjectChange={handleProjectChange} />
      <Layout className="app-layout-body">
        <Sidebar collapsed={sidebarCollapsed} onCollapse={handleSidebarCollapse} />
        <Layout className={`app-layout-content-wrapper ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
          <Content className="app-content">
            <div className="app-content-inner">{children}</div>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default AppLayout;

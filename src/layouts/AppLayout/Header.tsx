/**
 * Application Header
 * Contains project search bar and user menu
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Layout, Dropdown, Avatar, Input, Space, Typography, Empty } from 'antd';
import type { MenuProps } from 'antd';
import {
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  DownOutlined,
  SearchOutlined,
  ProjectOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useProject } from '@/contexts/ProjectContext';
import { env } from '@/config/env';
import type { Project } from '@/shared/types';
import './styles.css';

const { Header: AntHeader } = Layout;
const { Text } = Typography;

interface AppHeaderProps {
  onProjectChange?: (project: Project) => void;
}

export const Header: React.FC<AppHeaderProps> = ({ onProjectChange }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { selectedProject, selectProject } = useProject();
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchValue, setSearchValue] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [, setLoadingProjects] = useState(false);

  // Load projects on mount
  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setLoadingProjects(true);
    try {
      // Mock data - replace with actual API call
      const mockProjects: Project[] = [
        {
          id: 'demo-project-1',
          name: 'Demo Project',
          description: 'A demo project for development and testing',
          baseUrl: 'https://demo.example.com',
          environment: 'development',
          isActive: true,
          createdAt: '2026-01-10T10:00:00Z',
          updatedAt: '2026-01-12T10:00:00Z',
          createdBy: user?.id?.toString() || '',
          memberCount: 5,
        },
        {
          id: '2',
          name: 'E-commerce Platform',
          description: 'Main e-commerce application',
          baseUrl: 'https://shop.example.com',
          environment: 'production',
          isActive: true,
          createdAt: '2026-01-05T10:00:00Z',
          updatedAt: '2026-01-11T10:00:00Z',
          createdBy: user?.id?.toString() || '',
          memberCount: 12,
        },
        {
          id: '3',
          name: 'Mobile Banking App',
          description: 'iOS and Android banking application',
          baseUrl: 'https://banking.example.com',
          environment: 'staging',
          isActive: true,
          createdAt: '2026-01-01T10:00:00Z',
          updatedAt: '2026-01-10T10:00:00Z',
          createdBy: user?.id?.toString() || '',
          memberCount: 8,
        },
        {
          id: '4',
          name: 'Healthcare Portal',
          description: 'Patient management system',
          baseUrl: 'https://health.example.com',
          environment: 'production',
          isActive: true,
          createdAt: '2025-12-15T10:00:00Z',
          updatedAt: '2026-01-09T10:00:00Z',
          createdBy: user?.id?.toString() || '',
          memberCount: 6,
        },
        {
          id: '5',
          name: 'CRM System',
          description: 'Customer relationship management',
          baseUrl: 'https://crm.example.com',
          environment: 'staging',
          isActive: true,
          createdAt: '2025-12-20T10:00:00Z',
          updatedAt: '2026-01-08T10:00:00Z',
          createdBy: user?.id?.toString() || '',
          memberCount: 4,
        },
      ];
      setProjects(mockProjects);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoadingProjects(false);
    }
  };

  // Filter projects based on search value
  const filteredProjects = useMemo(() => {
    if (!searchValue.trim()) {
      return projects;
    }
    const searchLower = searchValue.toLowerCase();
    return projects.filter(
      (project) =>
        project.name.toLowerCase().includes(searchLower) ||
        project.description?.toLowerCase().includes(searchLower)
    );
  }, [projects, searchValue]);

  const handleProjectSelect = (project: Project) => {
    selectProject(project);
    onProjectChange?.(project);
    setSearchValue('');
    setIsSearchFocused(false);
    navigate(`/p/${project.id}`);
  };

  const handleLogout = () => {
    logout();
  };

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
      onClick: () => {
        console.log('Navigate to profile');
      },
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
      onClick: () => {
        console.log('Navigate to settings');
      },
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      danger: true,
      onClick: handleLogout,
    },
  ];

  const getEnvironmentColor = (env?: string) => {
    switch (env?.toLowerCase()) {
      case 'production':
        return '#52c41a';
      case 'staging':
        return '#faad14';
      default:
        return '#1890ff';
    }
  };

  return (
    <AntHeader className="app-header">
      <div className="app-header-content">
        <div className="app-header-left">
          <div className="app-logo">
            <svg
              width="32"
              height="32"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="48" height="48" rx="8" fill="#1890ff" />
              <path
                d="M24 12L32 20L24 28L16 20L24 12Z"
                fill="white"
                opacity="0.9"
              />
              <path
                d="M24 20L32 28L24 36L16 28L24 20Z"
                fill="white"
                opacity="0.6"
              />
            </svg>
          </div>
          <Text strong className="app-title">
            {env.appName}
          </Text>
        </div>

        <div className="app-header-center">
          <div className="project-search-container">
            <Input
              className="project-search-input"
              placeholder="Search projects..."
              prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => {
                // Delay to allow click on dropdown items
                setTimeout(() => setIsSearchFocused(false), 200);
              }}
              allowClear
            />
            {isSearchFocused && searchValue.trim() && (
              <div className="project-search-dropdown">
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((project) => (
                    <div
                      key={project.id}
                      className={`project-search-item ${selectedProject?.id === project.id ? 'selected' : ''}`}
                      onClick={() => handleProjectSelect(project)}
                    >
                      <div className="project-item-icon">
                        <ProjectOutlined />
                      </div>
                      <div className="project-item-name">{project.name}</div>
                      <div
                        className="project-item-env"
                        style={{ backgroundColor: getEnvironmentColor(project.environment) }}
                      >
                        {project.environment}
                      </div>
                    </div>
                  ))
                ) : (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description={`No projects found for "${searchValue}"`}
                    style={{ padding: '16px 0' }}
                  />
                )}
              </div>
            )}
          </div>
        </div>

        <div className="app-header-right">
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" trigger={['click']}>
            <div className="user-menu">
              <Avatar
                size="default"
                icon={<UserOutlined />}
                src={user?.avatar}
                className="user-avatar"
              />
              <Space size={4}>
                <Text className="user-name">{user?.fullName || 'User'}</Text>
                <DownOutlined style={{ fontSize: 12, color: '#fff' }} />
              </Space>
            </div>
          </Dropdown>
        </div>
      </div>
    </AntHeader>
  );
};

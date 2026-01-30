/**
 * Project List Page - Premium Design
 * Displays all projects in a grid layout
 */
import React, { useState } from 'react';
import { Input, Button } from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  SettingOutlined,
  FolderOutlined,
  LinkOutlined,
  FileTextOutlined,
  InboxOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useProject } from '@/contexts';
import type { Project } from '@/shared/types';
import './ProjectsPage.css';

// Mock project data
const mockProjects: Project[] = [
  {
    id: 'demo-project-1',
    name: 'Demo Project',
    description: 'Main demonstration project for Ghost QA testing',
    baseUrl: 'https://demo.example.com',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    createdBy: 'user-1',
    isActive: true,
    testCaseCount: 45,
  },
  {
    id: '2',
    name: 'E-Commerce Platform',
    description: 'Main e-commerce website testing project',
    baseUrl: 'https://shop.example.com',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    createdBy: 'user-1',
    isActive: true,
    testCaseCount: 45,
  },
  {
    id: '3',
    name: 'Mobile App API',
    description: 'API testing for mobile application backend',
    baseUrl: 'https://api.example.com',
    createdAt: '2024-02-20',
    updatedAt: '2024-02-20',
    createdBy: 'user-1',
    isActive: true,
    testCaseCount: 32,
  },
  {
    id: '4',
    name: 'Admin Dashboard',
    description: 'Internal admin panel testing',
    baseUrl: 'https://admin.example.com',
    createdAt: '2024-03-10',
    updatedAt: '2024-03-10',
    createdBy: 'user-1',
    isActive: true,
    testCaseCount: 28,
  },
  {
    id: '5',
    name: 'Customer Portal',
    description: 'Customer self-service portal testing',
    baseUrl: 'https://portal.example.com',
    createdAt: '2024-04-05',
    updatedAt: '2024-04-05',
    createdBy: 'user-1',
    isActive: true,
    testCaseCount: 19,
  },
];

const ProjectListPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { selectProject } = useProject();

  const filteredProjects = mockProjects.filter(
    (project) =>
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (project.description?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
  );

  const handleProjectClick = (project: Project) => {
    selectProject(project);
    navigate(`/p/${project.id}`);
  };

  const handleSettingsClick = (e: React.MouseEvent, project: Project) => {
    e.stopPropagation();
    selectProject(project);
    navigate(`/p/${project.id}/settings`);
  };

  return (
    <div className="projects-page">
      {/* Header */}
      <header className="projects-header">
        <div className="projects-header-left">
          <h1 className="projects-header-title">Projects</h1>
          <span className="projects-header-subtitle">{mockProjects.length} projects</span>
        </div>
        <div className="projects-header-right">
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/projects/new')}>
            Create Project
          </Button>
        </div>
      </header>

      {/* Toolbar */}
      <div className="projects-toolbar">
        <Input
          className="projects-search"
          placeholder="Search projects..."
          prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
          onChange={(e) => setSearchTerm(e.target.value)}
          allowClear
        />
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="projects-empty">
          <InboxOutlined className="projects-empty-icon" />
          <div className="projects-empty-title">No projects found</div>
          <div className="projects-empty-description">
            {searchTerm
              ? 'Try adjusting your search terms'
              : 'Get started by creating your first project'}
          </div>
          {!searchTerm && (
            <Button type="primary" onClick={() => navigate('/projects/new')}>
              Create Your First Project
            </Button>
          )}
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="project-card"
              onClick={() => handleProjectClick(project)}
            >
              <div className="project-card-header">
                <div className="project-icon">
                  <FolderOutlined />
                </div>
                <div className="project-card-actions">
                  <button
                    className="project-card-action"
                    onClick={(e) => handleSettingsClick(e, project)}
                    title="Settings"
                  >
                    <SettingOutlined />
                  </button>
                </div>
              </div>

              <h3 className="project-name">{project.name}</h3>
              <p className="project-description">
                {project.description || 'No description'}
              </p>

              <div className="project-meta">
                <div className="project-meta-item">
                  <FileTextOutlined />
                  <span>{project.testCaseCount || 0} test cases</span>
                </div>
                <div className="project-meta-item">
                  <LinkOutlined />
                  <span>{project.baseUrl || 'No URL configured'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectListPage;

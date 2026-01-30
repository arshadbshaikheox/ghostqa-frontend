/**
 * Authentication Layout
 * Centered card layout for login/register pages
 */

import React from 'react';
import { Layout, Card } from 'antd';
import { env } from '@/config/env';
import './styles.css';

const { Content } = Layout;

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <Layout className="auth-layout">
      <Content className="auth-content">
        <div className="auth-container">
          <div className="auth-header">
            <div className="auth-logo">
              <svg
                width="48"
                height="48"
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
            <h1 className="auth-title">{env.appName}</h1>
            <p className="auth-subtitle">Autonomous QA Testing Platform</p>
          </div>
          <Card className="auth-card" bordered={false}>
            {children}
          </Card>
        </div>
      </Content>
    </Layout>
  );
};

export default AuthLayout;

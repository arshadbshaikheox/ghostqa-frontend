/**
 * PageHeader Component
 * Reusable header with back button, title, and optional actions
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Typography } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import './styles.css';

const { Title, Text } = Typography;

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  backTo?: string;
  onBack?: () => void;
  extra?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  showBackButton = true,
  backTo,
  onBack,
  extra,
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      // If custom onBack callback is provided, use it
      onBack();
    } else if (backTo) {
      // If explicit backTo path is provided, use it
      navigate(backTo);
    } else {
      // Use browser history to go back to previous page
      navigate(-1);
    }
  };

  return (
    <div className="page-header">
      <div className="page-header-left">
        {showBackButton && (
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={handleBack}
            className="page-header-back-btn"
          >
            Back
          </Button>
        )}
        <div className="page-header-title-wrapper">
          <Title level={3} className="page-header-title">{title}</Title>
          {subtitle && <Text type="secondary" className="page-header-subtitle">{subtitle}</Text>}
        </div>
      </div>
      {extra && <div className="page-header-right">{extra}</div>}
    </div>
  );
};

export default PageHeader;

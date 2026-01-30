import React, { useEffect } from 'react';
import { Spin, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts';

const { Text } = Typography;

const LogoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    const performLogout = async () => {
      try {
        await logout();
      } finally {
        navigate('/login');
      }
    };

    performLogout();
  }, [logout, navigate]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: '#f0f2f5',
      gap: 16
    }}>
      <Spin size="large" />
      <Text type="secondary">Logging out...</Text>
    </div>
  );
};

export default LogoutPage;

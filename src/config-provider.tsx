import React from 'react';
import { config as baseConfig } from './config/site';

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <>{children}</>;
};

export const useConfig = (): typeof baseConfig => {
  // In a real implementation, this would use React context
  return baseConfig;
};
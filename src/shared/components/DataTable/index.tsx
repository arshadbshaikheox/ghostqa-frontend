/**
 * DataTable Component
 *
 * Advanced table component with pagination, sorting, filtering, row selection,
 * loading states, empty states, and export functionality.
 * Built on Ant Design Table with full TypeScript generics support.
 *
 * @example
 * ```tsx
 * <DataTable
 *   columns={columns}
 *   dataSource={data}
 *   loading={isLoading}
 *   pagination={{ current: 1, pageSize: 10, total: 100 }}
 *   rowSelection={true}
 *   exportable={true}
 * />
 * ```
 */

import React, { useState, useMemo } from 'react';
import { Table, Button, Input, Space, Skeleton } from 'antd';
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons';
import type { DataTableProps, DataTableColumn, TableChangeParams } from './types';

/**
 * DataTable component with advanced features
 */
export function DataTable<T extends Record<string, any>>({
  columns,
  dataSource,
  loading = false,
  pagination,
  rowSelection,
  selectedRowKeys,
  onRowSelectionChange,
  exportable = false,
  exportButtonText = 'Export',
  onExport,
  onChange,
  emptyText,
  skeletonLoading = false,
  skeletonRows = 5,
  toolbarActions,
  title,
  searchable = false,
  searchPlaceholder = 'Search...',
  onSearch,
  ...restProps
}: DataTableProps<T>) {
  const [searchValue, setSearchValue] = useState('');

  /**
   * Handle table changes (pagination, filters, sorter)
   */
  const handleTableChange: DataTableProps<T>['onChange'] = (paginationConfig, filters, sorter) => {
    if (onChange) {
      onChange({
        pagination: paginationConfig,
        filters,
        sorter,
      } as TableChangeParams<T>);
    }
  };

  /**
   * Handle row selection
   */
  const rowSelectionConfig = useMemo(() => {
    if (!rowSelection) return undefined;

    if (typeof rowSelection === 'boolean') {
      return {
        selectedRowKeys,
        onChange: (keys: React.Key[], rows: T[]) => {
          onRowSelectionChange?.(keys, rows);
        },
      };
    }

    return rowSelection;
  }, [rowSelection, selectedRowKeys, onRowSelectionChange]);

  /**
   * Handle export
   */
  const handleExport = () => {
    if (onExport) {
      const exportableColumns = columns
        .filter((col) => col.exportable !== false)
        .map((col) => String(col.dataIndex || col.key || ''));

      onExport(dataSource, {
        filename: 'export',
        format: 'csv',
        columns: exportableColumns,
      });
    }
  };

  /**
   * Handle search
   */
  const handleSearch = (value: string) => {
    setSearchValue(value);
    onSearch?.(value);
  };

  /**
   * Render toolbar
   */
  const renderToolbar = () => {
    if (!searchable && !exportable && !toolbarActions) return null;

    return (
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Space>
          {searchable && (
            <Input
              placeholder={searchPlaceholder}
              prefix={<SearchOutlined />}
              value={searchValue}
              onChange={(e) => handleSearch(e.target.value)}
              style={{ width: 250 }}
              allowClear
            />
          )}
          {toolbarActions}
        </Space>
        {exportable && (
          <Button
            icon={<DownloadOutlined />}
            onClick={handleExport}
            disabled={loading || dataSource.length === 0}
          >
            {exportButtonText}
          </Button>
        )}
      </div>
    );
  };

  /**
   * Render skeleton loading
   */
  if (skeletonLoading && loading && dataSource.length === 0) {
    return (
      <div>
        {renderToolbar()}
        <Skeleton active paragraph={{ rows: skeletonRows }} />
      </div>
    );
  }

  /**
   * Build pagination config
   */
  const paginationConfig = pagination === false ? false : {
    current: pagination?.current || 1,
    pageSize: pagination?.pageSize || 10,
    total: pagination?.total || dataSource.length,
    showSizeChanger: pagination?.showSizeChanger ?? true,
    showQuickJumper: pagination?.showQuickJumper ?? true,
    showTotal: pagination?.showTotal || ((total, range) => `${range[0]}-${range[1]} of ${total} items`),
    pageSizeOptions: pagination?.pageSizeOptions || ['10', '20', '50', '100'],
  };

  return (
    <div>
      {title && <div style={{ marginBottom: 16, fontSize: 16, fontWeight: 600 }}>{title}</div>}
      {renderToolbar()}
      <Table<T>
        columns={columns as any}
        dataSource={dataSource}
        loading={loading}
        pagination={paginationConfig}
        rowSelection={rowSelectionConfig}
        onChange={handleTableChange}
        locale={{
          emptyText: emptyText || 'No data',
        }}
        scroll={{ x: 'max-content' }}
        {...restProps}
      />
    </div>
  );
}

export default DataTable;

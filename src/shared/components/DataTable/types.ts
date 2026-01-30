/**
 * DataTable component types
 */

import type React from 'react';
import type { TableProps, TablePaginationConfig } from 'antd';
import type { FilterValue, SorterResult, ColumnType } from 'antd/es/table/interface';

/**
 * Extended column definition with additional features
 */
export interface DataTableColumn<T = any> extends Omit<ColumnType<T>, 'dataIndex'> {
  dataIndex?: string | string[];
  key?: string;
  exportable?: boolean;
  searchable?: boolean;
}

/**
 * Pagination configuration
 */
export interface PaginationConfig {
  current: number;
  pageSize: number;
  total: number;
  showSizeChanger?: boolean;
  showQuickJumper?: boolean;
  showTotal?: (total: number, range: [number, number]) => React.ReactNode;
  pageSizeOptions?: string[];
}

/**
 * Table change handler parameters
 */
export interface TableChangeParams<T = any> {
  pagination: TablePaginationConfig;
  filters: Record<string, FilterValue | null>;
  sorter: SorterResult<T> | SorterResult<T>[];
}

/**
 * Export options
 */
export interface ExportOptions {
  filename?: string;
  format?: 'csv' | 'excel' | 'json';
  columns?: string[];
}

/**
 * DataTable component props
 */
export interface DataTableProps<T = any> extends Omit<TableProps<T>, 'columns' | 'pagination'> {
  /**
   * Table columns configuration
   */
  columns: DataTableColumn<T>[];

  /**
   * Table data source
   */
  dataSource: T[];

  /**
   * Loading state
   */
  loading?: boolean;

  /**
   * Pagination configuration
   */
  pagination?: false | PaginationConfig;

  /**
   * Enable row selection
   */
  rowSelection?: boolean | TableProps<T>['rowSelection'];

  /**
   * Selected row keys
   */
  selectedRowKeys?: React.Key[];

  /**
   * Row selection change handler
   */
  onRowSelectionChange?: (selectedRowKeys: React.Key[], selectedRows: T[]) => void;

  /**
   * Enable export functionality
   */
  exportable?: boolean;

  /**
   * Export button text
   */
  exportButtonText?: string;

  /**
   * Export handler
   */
  onExport?: (data: T[], options: ExportOptions) => void;

  /**
   * Table change handler (pagination, filters, sorter)
   */
  onChange?: (params: TableChangeParams<T>) => void;

  /**
   * Empty state configuration
   */
  emptyText?: React.ReactNode;

  /**
   * Show skeleton loading
   */
  skeletonLoading?: boolean;

  /**
   * Number of skeleton rows
   */
  skeletonRows?: number;

  /**
   * Additional toolbar actions
   */
  toolbarActions?: React.ReactNode;

  /**
   * Table title
   */
  title?: React.ReactNode;

  /**
   * Enable search/filter
   */
  searchable?: boolean;

  /**
   * Search placeholder
   */
  searchPlaceholder?: string;

  /**
   * Search handler
   */
  onSearch?: (value: string) => void;
}

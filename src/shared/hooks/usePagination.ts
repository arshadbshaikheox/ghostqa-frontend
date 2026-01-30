import { useState, useCallback } from 'react';

/**
 * Pagination configuration options
 */
export interface PaginationConfig {
  /** Initial page number (1-based) */
  initialPage?: number;
  /** Initial page size */
  initialPageSize?: number;
  /** Total number of items */
  total?: number;
  /** Available page size options */
  pageSizeOptions?: number[];
}

/**
 * Return type for usePagination hook
 */
export interface PaginationResult {
  /** Current page number (1-based) */
  page: number;
  /** Current page size */
  pageSize: number;
  /** Total number of items */
  total: number;
  /** Available page size options */
  pageSizeOptions: number[];
  /** Change page handler */
  onChange: (page: number, pageSize?: number) => void;
  /** Change page size handler */
  onShowSizeChange: (current: number, size: number) => void;
  /** Reset pagination to initial state */
  reset: () => void;
  /** Set total items */
  setTotal: (total: number) => void;
}

/**
 * usePagination Hook
 *
 * Manages pagination state with Ant Design Table compatibility.
 * Handles page number, page size, and total items count.
 *
 * @param config - Pagination configuration options
 * @returns Pagination state and handlers compatible with Ant Design Table
 *
 * @example
 * ```tsx
 * const TestCasesTable = () => {
 *   const [testCases, setTestCases] = useState([]);
 *   const [loading, setLoading] = useState(false);
 *
 *   const pagination = usePagination({
 *     initialPage: 1,
 *     initialPageSize: 10,
 *     total: 0,
 *     pageSizeOptions: [10, 20, 50, 100]
 *   });
 *
 *   const fetchTestCases = async () => {
 *     setLoading(true);
 *     const response = await api.getTestCases({
 *       page: pagination.page,
 *       pageSize: pagination.pageSize
 *     });
 *     setTestCases(response.data);
 *     pagination.setTotal(response.total);
 *     setLoading(false);
 *   };
 *
 *   useEffect(() => {
 *     fetchTestCases();
 *   }, [pagination.page, pagination.pageSize]);
 *
 *   return (
 *     <Table
 *       dataSource={testCases}
 *       loading={loading}
 *       pagination={{
 *         current: pagination.page,
 *         pageSize: pagination.pageSize,
 *         total: pagination.total,
 *         showSizeChanger: true,
 *         pageSizeOptions: pagination.pageSizeOptions,
 *         onChange: pagination.onChange,
 *         onShowSizeChange: pagination.onShowSizeChange,
 *       }}
 *     />
 *   );
 * };
 * ```
 */
export const usePagination = (config: PaginationConfig = {}): PaginationResult => {
  const {
    initialPage = 1,
    initialPageSize = 10,
    total: initialTotal = 0,
    pageSizeOptions = [10, 20, 50, 100],
  } = config;

  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [total, setTotal] = useState(initialTotal);

  /**
   * Handle page or page size change
   */
  const onChange = useCallback((newPage: number, newPageSize?: number) => {
    setPage(newPage);
    if (newPageSize && newPageSize !== pageSize) {
      setPageSize(newPageSize);
      // Reset to first page when page size changes
      setPage(1);
    }
  }, [pageSize]);

  /**
   * Handle page size change (Ant Design specific)
   */
  const onShowSizeChange = useCallback((current: number, size: number) => {
    setPageSize(size);
    // Reset to first page when page size changes
    setPage(1);
  }, []);

  /**
   * Reset pagination to initial state
   */
  const reset = useCallback(() => {
    setPage(initialPage);
    setPageSize(initialPageSize);
    setTotal(initialTotal);
  }, [initialPage, initialPageSize, initialTotal]);

  return {
    page,
    pageSize,
    total,
    pageSizeOptions,
    onChange,
    onShowSizeChange,
    reset,
    setTotal,
  };
};

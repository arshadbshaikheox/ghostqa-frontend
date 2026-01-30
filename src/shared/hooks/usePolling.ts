import { useEffect, useRef, useCallback, useState } from 'react';

/**
 * Polling configuration options
 */
export interface PollingConfig {
  /** Callback function to execute on each interval */
  callback: () => void | Promise<void>;
  /** Polling interval in milliseconds */
  interval: number;
  /** Whether polling is enabled */
  enabled?: boolean;
  /** Whether to run callback immediately on mount */
  immediate?: boolean;
}

/**
 * Return type for usePolling hook
 */
export interface PollingControls {
  /** Whether polling is currently active */
  isPolling: boolean;
  /** Start or resume polling */
  start: () => void;
  /** Pause polling */
  pause: () => void;
  /** Toggle polling on/off */
  toggle: () => void;
  /** Manually trigger one polling execution */
  trigger: () => void;
}

/**
 * usePolling Hook
 *
 * Executes a callback function at regular intervals with pause/resume capability.
 * Automatically cleans up on unmount and handles async callbacks safely.
 *
 * @param config - Polling configuration options
 * @returns Controls for managing the polling behavior
 *
 * @example
 * ```tsx
 * const TestRunMonitor = ({ runId }: { runId: string }) => {
 *   const [runStatus, setRunStatus] = useState(null);
 *   const [isRunning, setIsRunning] = useState(true);
 *
 *   const fetchRunStatus = async () => {
 *     const status = await api.getTestRunStatus(runId);
 *     setRunStatus(status);
 *
 *     // Stop polling when run is complete
 *     if (status.state === 'completed' || status.state === 'failed') {
 *       polling.pause();
 *       setIsRunning(false);
 *     }
 *   };
 *
 *   const polling = usePolling({
 *     callback: fetchRunStatus,
 *     interval: 5000, // Poll every 5 seconds
 *     enabled: isRunning,
 *     immediate: true
 *   });
 *
 *   return (
 *     <div>
 *       <p>Status: {runStatus?.state}</p>
 *       <p>Polling: {polling.isPolling ? 'Active' : 'Paused'}</p>
 *       <button onClick={polling.toggle}>
 *         {polling.isPolling ? 'Pause' : 'Resume'} Updates
 *       </button>
 *       <button onClick={polling.trigger}>Refresh Now</button>
 *     </div>
 *   );
 * };
 * ```
 *
 * @example
 * ```tsx
 * // Simple polling with manual control
 * const DashboardStats = () => {
 *   const [stats, setStats] = useState(null);
 *
 *   const polling = usePolling({
 *     callback: async () => {
 *       const data = await api.getStats();
 *       setStats(data);
 *     },
 *     interval: 10000, // Every 10 seconds
 *     enabled: true,
 *     immediate: true
 *   });
 *
 *   return (
 *     <Card
 *       title="Real-time Statistics"
 *       extra={
 *         <Switch
 *           checked={polling.isPolling}
 *           onChange={polling.toggle}
 *           checkedChildren="Auto-refresh ON"
 *           unCheckedChildren="Auto-refresh OFF"
 *         />
 *       }
 *     >
 *       {stats && <StatsDisplay data={stats} />}
 *     </Card>
 *   );
 * };
 * ```
 */
export const usePolling = (config: PollingConfig): PollingControls => {
  const { callback, interval, enabled = true, immediate = false } = config;

  const [isPolling, setIsPolling] = useState(enabled);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const callbackRef = useRef(callback);

  // Keep callback ref up to date
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  /**
   * Clear the current interval
   */
  const clearIntervalTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  /**
   * Start or resume polling
   */
  const start = useCallback(() => {
    setIsPolling(true);
  }, []);

  /**
   * Pause polling
   */
  const pause = useCallback(() => {
    setIsPolling(false);
  }, []);

  /**
   * Toggle polling on/off
   */
  const toggle = useCallback(() => {
    setIsPolling((prev) => !prev);
  }, []);

  /**
   * Manually trigger one polling execution
   */
  const trigger = useCallback(() => {
    const execute = async () => {
      try {
        await callbackRef.current();
      } catch (error) {
        console.error('Error executing polling callback:', error);
      }
    };
    execute();
  }, []);

  /**
   * Set up and manage the polling interval
   */
  useEffect(() => {
    if (!isPolling) {
      clearIntervalTimer();
      return;
    }

    // Execute immediately if requested
    if (immediate) {
      trigger();
    }

    // Set up interval
    intervalRef.current = setInterval(() => {
      const execute = async () => {
        try {
          await callbackRef.current();
        } catch (error) {
          console.error('Error executing polling callback:', error);
        }
      };
      execute();
    }, interval);

    // Cleanup on unmount or when dependencies change
    return () => {
      clearIntervalTimer();
    };
  }, [isPolling, interval, immediate, clearIntervalTimer, trigger]);

  return {
    isPolling,
    start,
    pause,
    toggle,
    trigger,
  };
};

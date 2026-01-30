import { useMemo } from 'react';
import { UserRole, PERMISSIONS, Permission, ROLE_HIERARCHY } from '../constants';

/**
 * Return type for usePermissions hook
 */
export interface PermissionsResult {
  /** Check if current user has a specific permission */
  hasPermission: (permission: Permission) => boolean;
  /** Check if current user has a specific role */
  hasRole: (role: UserRole) => boolean;
  /** Check if current user has any of the specified roles */
  canAccess: (roles: UserRole[]) => boolean;
  /** Check if current user's role is higher than or equal to the specified role */
  hasRoleOrHigher: (role: UserRole) => boolean;
  /** Get the current user's role */
  currentRole: UserRole | null;
}

/**
 * usePermissions Hook
 *
 * Provides role-based permission checking functionality. Integrates with the
 * application's role and permission system to determine user access rights.
 *
 * @param userRole - The current user's role (defaults to VIEWER if not provided)
 * @returns Permission checking functions and current role information
 *
 * @example
 * ```tsx
 * // In a component with user context
 * const ProjectSettings = () => {
 *   const { user } = useAuth();
 *   const permissions = usePermissions(user?.role);
 *
 *   return (
 *     <div>
 *       {permissions.hasPermission('EDIT_PROJECT_SETTINGS') && (
 *         <Button onClick={handleEditProject}>Edit Project</Button>
 *       )}
 *
 *       {permissions.canAccess([UserRole.ADMIN, UserRole.PROJECT_OWNER]) && (
 *         <Button danger onClick={handleDeleteProject}>
 *           Delete Project
 *         </Button>
 *       )}
 *     </div>
 *   );
 * };
 * ```
 *
 * @example
 * ```tsx
 * // Conditional rendering based on permissions
 * const ArtifactUpload = () => {
 *   const { user } = useAuth();
 *   const { hasPermission, currentRole } = usePermissions(user?.role);
 *
 *   if (!hasPermission('UPLOAD_ARTIFACTS')) {
 *     return (
 *       <Alert
 *         type="warning"
 *         message="Insufficient Permissions"
 *         description={`Your role (${currentRole}) does not allow artifact uploads.`}
 *       />
 *     );
 *   }
 *
 *   return <ArtifactUploadForm />;
 * };
 * ```
 *
 * @example
 * ```tsx
 * // Using role hierarchy checks
 * const UserManagement = () => {
 *   const { user } = useAuth();
 *   const { hasRoleOrHigher, hasRole } = usePermissions(user?.role);
 *
 *   return (
 *     <Table
 *       columns={[
 *         {
 *           title: 'Actions',
 *           render: (_, record) => (
 *             <>
 *               {hasRoleOrHigher(UserRole.PROJECT_OWNER) && (
 *                 <Button onClick={() => handleEdit(record)}>Edit</Button>
 *               )}
 *               {hasRole(UserRole.ADMIN) && (
 *                 <Button danger onClick={() => handleDelete(record)}>
 *                   Delete
 *                 </Button>
 *               )}
 *             </>
 *           ),
 *         },
 *       ]}
 *     />
 *   );
 * };
 * ```
 */
export const usePermissions = (userRole?: UserRole | null): PermissionsResult => {
  const currentRole = userRole || null;

  /**
   * Check if the current user has a specific permission
   */
  const hasPermission = useMemo(
    () => (permission: Permission): boolean => {
      if (!currentRole) return false;

      const allowedRoles = PERMISSIONS[permission];
      return allowedRoles.includes(currentRole);
    },
    [currentRole]
  );

  /**
   * Check if the current user has a specific role
   */
  const hasRole = useMemo(
    () => (role: UserRole): boolean => {
      return currentRole === role;
    },
    [currentRole]
  );

  /**
   * Check if the current user has any of the specified roles
   */
  const canAccess = useMemo(
    () => (roles: UserRole[]): boolean => {
      if (!currentRole) return false;
      return roles.includes(currentRole);
    },
    [currentRole]
  );

  /**
   * Check if current user's role is higher than or equal to the specified role
   * based on the role hierarchy
   */
  const hasRoleOrHigher = useMemo(
    () => (role: UserRole): boolean => {
      if (!currentRole) return false;

      const currentRoleLevel = ROLE_HIERARCHY[currentRole];
      const requiredRoleLevel = ROLE_HIERARCHY[role];

      return currentRoleLevel >= requiredRoleLevel;
    },
    [currentRole]
  );

  return {
    hasPermission,
    hasRole,
    canAccess,
    hasRoleOrHigher,
    currentRole,
  };
};

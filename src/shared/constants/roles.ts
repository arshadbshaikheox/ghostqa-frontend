/**
 * User Roles & Permissions
 * Role definitions and permission mappings
 */

export enum UserRole {
  ADMIN = 'admin',
  PROJECT_OWNER = 'project_owner',
  QA_ENGINEER = 'qa_engineer',
  DEVELOPER = 'developer',
  VIEWER = 'viewer',
}

export const ROLE_HIERARCHY = {
  [UserRole.ADMIN]: 5,
  [UserRole.PROJECT_OWNER]: 4,
  [UserRole.QA_ENGINEER]: 3,
  [UserRole.DEVELOPER]: 2,
  [UserRole.VIEWER]: 1,
} as const;

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.ADMIN]: 'Administrator',
  [UserRole.PROJECT_OWNER]: 'Project Owner',
  [UserRole.QA_ENGINEER]: 'QA Engineer',
  [UserRole.DEVELOPER]: 'Developer',
  [UserRole.VIEWER]: 'Viewer',
};

export const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  [UserRole.ADMIN]: 'Full platform control, user management, global settings',
  [UserRole.PROJECT_OWNER]: 'Full control within a project, configurations',
  [UserRole.QA_ENGINEER]: 'Upload artifacts, trigger runs, view deep results',
  [UserRole.DEVELOPER]: 'View failures, bugs, evidence; read-only execution details',
  [UserRole.VIEWER]: 'Read-only dashboards and reports',
};

// Permission checks
export const PERMISSIONS = {
  // Platform-level permissions
  MANAGE_USERS: [UserRole.ADMIN],
  VIEW_AUDIT_LOGS: [UserRole.ADMIN],
  MANAGE_PLATFORM: [UserRole.ADMIN],

  // Project-level permissions
  CREATE_PROJECT: [UserRole.ADMIN],
  DELETE_PROJECT: [UserRole.ADMIN, UserRole.PROJECT_OWNER],
  EDIT_PROJECT_SETTINGS: [UserRole.ADMIN, UserRole.PROJECT_OWNER],

  // Artifact permissions
  UPLOAD_ARTIFACTS: [UserRole.ADMIN, UserRole.PROJECT_OWNER, UserRole.QA_ENGINEER],
  DELETE_ARTIFACTS: [UserRole.ADMIN, UserRole.PROJECT_OWNER, UserRole.QA_ENGINEER],
  VIEW_ARTIFACTS: [
    UserRole.ADMIN,
    UserRole.PROJECT_OWNER,
    UserRole.QA_ENGINEER,
    UserRole.DEVELOPER,
    UserRole.VIEWER,
  ],

  // Execution permissions
  TRIGGER_RUNS: [UserRole.ADMIN, UserRole.PROJECT_OWNER, UserRole.QA_ENGINEER],
  DELETE_RUNS: [UserRole.ADMIN, UserRole.PROJECT_OWNER],
  VIEW_RUN_DETAILS: [
    UserRole.ADMIN,
    UserRole.PROJECT_OWNER,
    UserRole.QA_ENGINEER,
    UserRole.DEVELOPER,
    UserRole.VIEWER,
  ],

  // Generation permissions
  GENERATE_TESTS: [UserRole.ADMIN, UserRole.PROJECT_OWNER, UserRole.QA_ENGINEER],

  // Report permissions
  VIEW_REPORTS: [
    UserRole.ADMIN,
    UserRole.PROJECT_OWNER,
    UserRole.QA_ENGINEER,
    UserRole.DEVELOPER,
    UserRole.VIEWER,
  ],
  DOWNLOAD_REPORTS: [
    UserRole.ADMIN,
    UserRole.PROJECT_OWNER,
    UserRole.QA_ENGINEER,
    UserRole.DEVELOPER,
    UserRole.VIEWER,
  ],
} as const;

export type Permission = keyof typeof PERMISSIONS;

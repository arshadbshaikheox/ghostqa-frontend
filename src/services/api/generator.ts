/**
 * Generator API Service
 * Handles all test case generation API calls
 */

import apiClient from './client';
import { GENERATOR_ENDPOINTS } from './endpoints';
import type { GenerateFeatureFileRequest, GenerateFeatureFileResponse, AIStatusResponse } from './types';

/**
 * Check the status of AI engines (primary and fallback)
 */
export const checkAIStatus = async (): Promise<AIStatusResponse> => {
  try {
    const response = await apiClient.get<AIStatusResponse>(GENERATOR_ENDPOINTS.AI_STATUS);
    return response.data;
  } catch (error) {
    console.error('Failed to check AI status:', error);
    throw error;
  }
};

/**
 * Generate a feature file from a user story
 */
export const generateFeatureFile = async (
  request: GenerateFeatureFileRequest
): Promise<GenerateFeatureFileResponse> => {
  try {
    const response = await apiClient.post<GenerateFeatureFileResponse>(
      GENERATOR_ENDPOINTS.FEATURE_FILE,
      request
    );
    return response.data;
  } catch (error) {
    console.error('Failed to generate feature file:', error);
    throw error;
  }
};

/**
 * Generate test cases from a user story
 */
export const generateTestCases = async (
  request: GenerateFeatureFileRequest
): Promise<GenerateFeatureFileResponse> => {
  try {
    const response = await apiClient.post<GenerateFeatureFileResponse>(
      GENERATOR_ENDPOINTS.TESTCASES,
      request
    );
    return response.data;
  } catch (error) {
    console.error('Failed to generate test cases:', error);
    throw error;
  }
};

/**
 * Generate manual test cases from a user story
 */
export const generateManualTestCases = async (
  request: GenerateFeatureFileRequest
): Promise<GenerateFeatureFileResponse> => {
  try {
    const response = await apiClient.post<GenerateFeatureFileResponse>(
      GENERATOR_ENDPOINTS.MANUAL_TESTCASES,
      request
    );
    return response.data;
  } catch (error) {
    console.error('Failed to generate manual test cases:', error);
    throw error;
  }
};

export default {
  checkAIStatus,
  generateFeatureFile,
  generateTestCases,
  generateManualTestCases,
};

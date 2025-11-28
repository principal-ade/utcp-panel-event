/**
 * @principal-ade/utcp-panel-event
 *
 * UTCP-compatible tool definitions for panel event-based actions.
 * This package is server-safe and has no React dependencies.
 *
 * Use this package to:
 * - Define tools that emit events to panels
 * - Convert tools to AI provider formats (Gemini, OpenAI, Anthropic)
 * - Generate system prompts describing available tools
 *
 * @example
 * ```typescript
 * import {
 *   layoutTools,
 *   toolsToGeminiFormat,
 *   generateToolsSystemPrompt,
 * } from '@principal-ade/utcp-panel-event';
 *
 * // Use in an API route (server-side)
 * const geminiTools = toolsToGeminiFormat(layoutTools);
 * const systemPrompt = generateToolsSystemPrompt(layoutTools);
 * ```
 *
 * @packageDocumentation
 */

// ============================================================================
// Core Types
// ============================================================================

export type {
  JsonSchema,
  PanelEventCallTemplate,
  PanelTool,
  PanelToolsMetadata,
} from './types';

// ============================================================================
// Layout Tools
// ============================================================================

export {
  layoutTools,
  layoutToolsMetadata,
  togglePanelTool,
  collapseAllPanelsTool,
  expandAllPanelsTool,
  switchPanelTool,
  focusPanelTool,
  resetLayoutTool,
} from './layout-tools';

// ============================================================================
// AI Provider Format Converters
// ============================================================================

export {
  // Gemini
  toolToGeminiFunction,
  toolsToGeminiFormat,
  // OpenAI
  toolToOpenAIFunction,
  toolsToOpenAIFormat,
  // Anthropic
  toolToAnthropicFormat,
  toolsToAnthropicFormat,
  // Generic
  toolToAIFunction,
  toolsToAIFunctions,
  // System Prompt
  generateToolsSystemPrompt,
} from './ai-formats';

export type {
  GeminiFunctionDeclaration,
  GeminiPropertySchema,
  GeminiTools,
  OpenAIFunction,
  OpenAITool,
  AnthropicTool,
  AIFunctionDefinition,
} from './ai-formats';

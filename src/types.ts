/**
 * Core types for UTCP Panel Event tools.
 *
 * These types define the structure of tools that can be invoked
 * by AI agents to interact with panels via events.
 */

/**
 * JSON Schema definition for tool inputs/outputs.
 * Subset of JSON Schema Draft 7.
 */
export interface JsonSchema {
  $schema?: string;
  type?: 'string' | 'number' | 'integer' | 'boolean' | 'object' | 'array' | 'null' | string[];
  properties?: { [key: string]: JsonSchema };
  required?: string[];
  items?: JsonSchema | JsonSchema[];
  additionalProperties?: boolean | JsonSchema;
  enum?: unknown[];
  const?: unknown;
  default?: unknown;
  description?: string;
  format?: string;
  minimum?: number;
  maximum?: number;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  minItems?: number;
  maxItems?: number;
  uniqueItems?: boolean;
  oneOf?: JsonSchema[];
  anyOf?: JsonSchema[];
  allOf?: JsonSchema[];
  not?: JsonSchema;
  $ref?: string;
  $defs?: { [key: string]: JsonSchema };
}

/**
 * Panel Event call template.
 * Defines how a tool invocation should emit an event to a panel.
 */
export interface PanelEventCallTemplate {
  /** Must be 'panel_event' */
  call_template_type: 'panel_event';
  /** The event type to emit (e.g., 'panel:toggle', 'file:open') */
  event_type: string;
  /** Optional target panel ID - if set, event is directed to specific panel */
  target_panel?: string;
  /** Optional source identifier for the event */
  source?: string;
  /** Optional name override for the tool */
  name?: string;
}

/**
 * A UTCP-compatible tool definition for panel events.
 */
export interface PanelTool {
  /** Tool name (should be snake_case) */
  name: string;
  /** Human-readable description of what the tool does */
  description: string;
  /** JSON Schema defining the tool's input parameters */
  inputs: JsonSchema;
  /** JSON Schema defining the tool's output (usually just success/error) */
  outputs: JsonSchema;
  /** Tags for categorization and search */
  tags: string[];
  /** The call template defining how to invoke this tool */
  tool_call_template: PanelEventCallTemplate;
}

/**
 * Metadata for registering a group of tools from a panel or module.
 */
export interface PanelToolsMetadata {
  /** Unique identifier for this tool group */
  id: string;
  /** Human-readable name */
  name: string;
  /** Optional description */
  description?: string;
  /** The tools in this group */
  tools: PanelTool[];
}

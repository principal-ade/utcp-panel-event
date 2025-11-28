/**
 * AI Provider Format Converters
 *
 * Converts PanelTool definitions to formats expected by various AI providers:
 * - Google Gemini
 * - OpenAI
 * - Anthropic
 *
 * These are pure functions with no dependencies on React or other UI libraries.
 */

import type { PanelTool, JsonSchema } from './types';

// ============================================================================
// Gemini Format
// ============================================================================

/**
 * Gemini property schema format
 */
export interface GeminiPropertySchema {
  type: string;
  description?: string;
  enum?: string[];
}

/**
 * Gemini function declaration format
 */
export interface GeminiFunctionDeclaration {
  name: string;
  description: string;
  parameters: {
    type: string;
    properties: Record<string, GeminiPropertySchema>;
    required: string[];
  };
}

/**
 * Gemini tools wrapper format
 */
export interface GeminiTools {
  functionDeclarations: GeminiFunctionDeclaration[];
}

/**
 * Convert a single PanelTool to Gemini function declaration format.
 */
export function toolToGeminiFunction(tool: PanelTool): GeminiFunctionDeclaration {
  const properties: Record<string, GeminiPropertySchema> = {};

  if (tool.inputs.properties) {
    for (const [key, schema] of Object.entries(tool.inputs.properties)) {
      const propSchema = schema as JsonSchema;
      properties[key] = {
        type: (propSchema.type as string) || 'string',
        description: propSchema.description,
        enum: propSchema.enum as string[] | undefined,
      };
    }
  }

  return {
    name: tool.name,
    description: tool.description,
    parameters: {
      type: 'object',
      properties,
      required: tool.inputs.required || [],
    },
  };
}

/**
 * Convert an array of PanelTools to Gemini tools format.
 */
export function toolsToGeminiFormat(tools: PanelTool[]): GeminiTools {
  return {
    functionDeclarations: tools.map(toolToGeminiFunction),
  };
}

// ============================================================================
// OpenAI Format
// ============================================================================

/**
 * OpenAI function format
 */
export interface OpenAIFunction {
  name: string;
  description: string;
  parameters: JsonSchema;
}

/**
 * OpenAI tool format (wraps function)
 */
export interface OpenAITool {
  type: 'function';
  function: OpenAIFunction;
}

/**
 * Convert a single PanelTool to OpenAI function format.
 */
export function toolToOpenAIFunction(tool: PanelTool): OpenAITool {
  return {
    type: 'function',
    function: {
      name: tool.name,
      description: tool.description,
      parameters: tool.inputs,
    },
  };
}

/**
 * Convert an array of PanelTools to OpenAI tools format.
 */
export function toolsToOpenAIFormat(tools: PanelTool[]): OpenAITool[] {
  return tools.map(toolToOpenAIFunction);
}

// ============================================================================
// Anthropic Format
// ============================================================================

/**
 * Anthropic tool format
 */
export interface AnthropicTool {
  name: string;
  description: string;
  input_schema: JsonSchema;
}

/**
 * Convert a single PanelTool to Anthropic format.
 */
export function toolToAnthropicFormat(tool: PanelTool): AnthropicTool {
  return {
    name: tool.name,
    description: tool.description,
    input_schema: tool.inputs,
  };
}

/**
 * Convert an array of PanelTools to Anthropic tools format.
 */
export function toolsToAnthropicFormat(tools: PanelTool[]): AnthropicTool[] {
  return tools.map(toolToAnthropicFormat);
}

// ============================================================================
// Generic AI Function Format
// ============================================================================

/**
 * Generic AI function definition format.
 * Compatible with most AI providers.
 */
export interface AIFunctionDefinition {
  name: string;
  description: string;
  parameters: JsonSchema;
}

/**
 * Convert a PanelTool to the generic AIFunctionDefinition format.
 */
export function toolToAIFunction(tool: PanelTool): AIFunctionDefinition {
  return {
    name: tool.name,
    description: tool.description,
    parameters: tool.inputs,
  };
}

/**
 * Convert an array of PanelTools to AIFunctionDefinition format.
 */
export function toolsToAIFunctions(tools: PanelTool[]): AIFunctionDefinition[] {
  return tools.map(toolToAIFunction);
}

// ============================================================================
// System Prompt Generation
// ============================================================================

/**
 * Generate a system prompt section describing available tools.
 *
 * @param tools - Array of tools to describe
 * @param options - Formatting options
 */
export function generateToolsSystemPrompt(
  tools: PanelTool[],
  options: {
    header?: string;
    includeParameters?: boolean;
  } = {}
): string {
  const {
    header = 'You have access to the following tools:',
    includeParameters = true,
  } = options;

  const toolDescriptions = tools.map((tool) => {
    let desc = `- ${tool.name}: ${tool.description}`;

    if (includeParameters && tool.inputs.properties) {
      const params = Object.entries(tool.inputs.properties)
        .map(([name, schema]) => {
          const propSchema = schema as JsonSchema;
          const required = tool.inputs.required?.includes(name) ? ' (required)' : '';
          return `    - ${name}${required}: ${propSchema.description || propSchema.type}`;
        })
        .join('\n');

      if (params) {
        desc += '\n' + params;
      }
    }

    return desc;
  });

  if (header) {
    return `${header}\n\n${toolDescriptions.join('\n\n')}`;
  }

  return toolDescriptions.join('\n\n');
}

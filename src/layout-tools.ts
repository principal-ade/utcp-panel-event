/**
 * Layout Tools
 *
 * UTCP-compatible tools for panel layout operations.
 * These tools emit events that the layout system listens for.
 *
 * These are generic layout operations that any app using panel-layouts can use.
 */

import type { PanelTool, PanelEventCallTemplate, PanelToolsMetadata } from './types';

/**
 * Tool: Toggle Panel
 *
 * Collapse or expand a side panel (left or right).
 */
export const togglePanelTool: PanelTool = {
  name: 'toggle_panel',
  description: 'Collapse or expand a side panel to give more space to the main content area.',
  inputs: {
    type: 'object',
    properties: {
      panel: {
        type: 'string',
        enum: ['left', 'right'],
        description: 'Which panel to toggle: "left" or "right"',
      },
    },
    required: ['panel'],
  },
  outputs: {
    type: 'object',
    properties: {
      success: { type: 'boolean' },
      panel: { type: 'string' },
      action: { type: 'string' },
    },
  },
  tags: ['panel', 'layout', 'toggle', 'collapse', 'expand', 'sidebar'],
  tool_call_template: {
    call_template_type: 'panel_event',
    event_type: 'panel:toggle',
  } as PanelEventCallTemplate,
};

/**
 * Tool: Collapse All Panels
 *
 * Collapse both left and right panels to maximize the main content area.
 */
export const collapseAllPanelsTool: PanelTool = {
  name: 'collapse_all_panels',
  description: 'Collapse both left and right panels to maximize the main content area. Useful for focus mode.',
  inputs: {
    type: 'object',
    properties: {},
    required: [],
  },
  outputs: {
    type: 'object',
    properties: {
      success: { type: 'boolean' },
      action: { type: 'string' },
    },
  },
  tags: ['panel', 'layout', 'collapse', 'focus', 'maximize'],
  tool_call_template: {
    call_template_type: 'panel_event',
    event_type: 'panel:collapse-all',
  } as PanelEventCallTemplate,
};

/**
 * Tool: Expand All Panels
 *
 * Expand both left and right panels to show all content.
 */
export const expandAllPanelsTool: PanelTool = {
  name: 'expand_all_panels',
  description: 'Expand both left and right panels to show all content. Restores the default layout.',
  inputs: {
    type: 'object',
    properties: {},
    required: [],
  },
  outputs: {
    type: 'object',
    properties: {
      success: { type: 'boolean' },
      action: { type: 'string' },
    },
  },
  tags: ['panel', 'layout', 'expand', 'restore', 'show'],
  tool_call_template: {
    call_template_type: 'panel_event',
    event_type: 'panel:expand-all',
  } as PanelEventCallTemplate,
};

/**
 * Tool: Switch Panel
 *
 * Change which content is displayed in a panel slot.
 * The available panels depend on the application.
 */
export const switchPanelTool: PanelTool = {
  name: 'switch_panel',
  description: 'Change which content is displayed in a panel slot (left, middle, or right).',
  inputs: {
    type: 'object',
    properties: {
      slot: {
        type: 'string',
        enum: ['left', 'middle', 'right'],
        description: 'Which slot to change: "left", "middle", or "right"',
      },
      panel: {
        type: 'string',
        description: 'The panel ID to display in the slot',
      },
    },
    required: ['slot', 'panel'],
  },
  outputs: {
    type: 'object',
    properties: {
      success: { type: 'boolean' },
      slot: { type: 'string' },
      panel: { type: 'string' },
    },
  },
  tags: ['panel', 'layout', 'switch', 'navigation', 'view'],
  tool_call_template: {
    call_template_type: 'panel_event',
    event_type: 'panel:switch',
  } as PanelEventCallTemplate,
};

/**
 * Tool: Focus Panel
 *
 * Set keyboard/logical focus to a specific panel slot.
 */
export const focusPanelTool: PanelTool = {
  name: 'focus_panel',
  description: 'Set focus to a specific panel slot for keyboard navigation.',
  inputs: {
    type: 'object',
    properties: {
      slot: {
        type: 'string',
        enum: ['left', 'middle', 'right'],
        description: 'Which slot to focus: "left", "middle", or "right"',
      },
    },
    required: ['slot'],
  },
  outputs: {
    type: 'object',
    properties: {
      success: { type: 'boolean' },
      slot: { type: 'string' },
    },
  },
  tags: ['panel', 'focus', 'navigation', 'keyboard'],
  tool_call_template: {
    call_template_type: 'panel_event',
    event_type: 'panel:focus',
  } as PanelEventCallTemplate,
};

/**
 * Tool: Reset Layout
 *
 * Reset panel sizes to the default layout.
 */
export const resetLayoutTool: PanelTool = {
  name: 'reset_layout',
  description: 'Reset panel sizes to the default layout configuration.',
  inputs: {
    type: 'object',
    properties: {},
    required: [],
  },
  outputs: {
    type: 'object',
    properties: {
      success: { type: 'boolean' },
      action: { type: 'string' },
    },
  },
  tags: ['panel', 'layout', 'reset', 'default', 'restore'],
  tool_call_template: {
    call_template_type: 'panel_event',
    event_type: 'panel:reset-layout',
  } as PanelEventCallTemplate,
};

/**
 * All layout tools exported as an array.
 */
export const layoutTools: PanelTool[] = [
  togglePanelTool,
  collapseAllPanelsTool,
  expandAllPanelsTool,
  switchPanelTool,
  focusPanelTool,
  resetLayoutTool,
];

/**
 * Layout tools metadata for registration.
 */
export const layoutToolsMetadata: PanelToolsMetadata = {
  id: 'panel-layouts',
  name: 'Panel Layouts',
  description: 'Generic panel layout operations',
  tools: layoutTools,
};

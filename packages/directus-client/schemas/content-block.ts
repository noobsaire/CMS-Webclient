/**
 * Content Blocks Collection Schema
 */

import type { Field, Collection } from '@directus/types';

export const contentBlocksCollection: Partial<Collection> = {
  collection: 'content_blocks',
  meta: {
    collection: 'content_blocks',
    icon: 'widgets',
    note: 'Reusable content sections for pages',
    display_template: '{{type}} - {{name}}',
    hidden: false,
    singleton: false,
    translations: null,
    archive_field: null,
    archive_app_filter: true,
    archive_value: null,
    unarchive_value: null,
    sort_field: 'created_at',
    accountability: 'all',
    color: null,
    item_duplication_fields: null,
    sort: 4,
    group: null,
    collapse: 'open',
  },
  schema: {
    name: 'content_blocks',
  },
};

export const contentBlocksFields: Partial<Field>[] = [
  {
    field: 'id',
    type: 'uuid',
    schema: {
      is_primary_key: true,
      has_auto_increment: false,
      is_nullable: false,
    },
    meta: {
      hidden: true,
      interface: 'input',
      readonly: true,
      special: ['uuid'],
    },
  },
  {
    field: 'tenant_id',
    type: 'uuid',
    schema: {
      is_nullable: false,
    },
    meta: {
      interface: 'select-dropdown-m2o',
      display: 'related-values',
      required: true,
      width: 'full',
      special: ['m2o'],
      options: {
        template: '{{name}}',
      },
    },
  },
  {
    field: 'name',
    type: 'string',
    schema: {
      is_nullable: true,
      max_length: 255,
    },
    meta: {
      interface: 'input',
      display: 'raw',
      width: 'half',
      options: {
        placeholder: 'Block name (optional)',
      },
    },
  },
  {
    field: 'type',
    type: 'string',
    schema: {
      is_nullable: false,
    },
    meta: {
      interface: 'select-dropdown',
      display: 'labels',
      required: true,
      width: 'half',
      options: {
        choices: [
          { text: 'Hero', value: 'hero', color: '#2196F3' },
          { text: 'Features', value: 'features', color: '#4CAF50' },
          { text: 'About', value: 'about', color: '#9C27B0' },
          { text: 'Gallery', value: 'gallery', color: '#FF9800' },
          { text: 'Testimonials', value: 'testimonials', color: '#00BCD4' },
          { text: 'Contact', value: 'contact', color: '#F44336' },
          { text: 'FAQ', value: 'faq', color: '#795548' },
          { text: 'CTA', value: 'cta', color: '#E91E63' },
          { text: 'Custom', value: 'custom', color: '#607D8B' },
        ],
      },
    },
  },
  {
    field: 'description',
    type: 'text',
    schema: {
      is_nullable: true,
    },
    meta: {
      interface: 'input-multiline',
      display: 'raw',
      width: 'full',
      options: {
        placeholder: 'Block description (optional)',
      },
    },
  },
  {
    field: 'data',
    type: 'json',
    schema: {
      is_nullable: false,
    },
    meta: {
      interface: 'input-code',
      display: 'raw',
      required: true,
      width: 'full',
      note: 'Block-specific content data',
      options: {
        language: 'json',
        lineNumber: true,
      },
    },
  },
  {
    field: 'ai_generated',
    type: 'boolean',
    schema: {
      is_nullable: false,
      default_value: false,
    },
    meta: {
      interface: 'boolean',
      display: 'boolean',
      width: 'half',
      options: {
        label: 'AI Generated',
      },
    },
  },
  {
    field: 'created_at',
    type: 'timestamp',
    schema: {
      is_nullable: false,
    },
    meta: {
      interface: 'datetime',
      display: 'datetime',
      readonly: true,
      special: ['date-created'],
      width: 'half',
    },
  },
];

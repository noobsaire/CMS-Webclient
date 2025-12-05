/**
 * Sites Collection Schema
 */

import type { Field, Collection } from '@directus/types';

export const sitesCollection: Partial<Collection> = {
  collection: 'sites',
  meta: {
    collection: 'sites',
    icon: 'language',
    note: 'Individual websites belonging to tenants',
    display_template: '{{name}}',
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
    sort: 2,
    group: null,
    collapse: 'open',
  },
  schema: {
    name: 'sites',
  },
};

export const sitesFields: Partial<Field>[] = [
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
      foreign_key_table: 'tenants',
      foreign_key_column: 'id',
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
      is_nullable: false,
      max_length: 255,
    },
    meta: {
      interface: 'input',
      display: 'raw',
      required: true,
      width: 'half',
      options: {
        placeholder: 'Site name',
      },
    },
  },
  {
    field: 'domain',
    type: 'string',
    schema: {
      is_nullable: false,
      max_length: 255,
    },
    meta: {
      interface: 'input',
      display: 'raw',
      required: true,
      width: 'half',
      options: {
        placeholder: 'example.com',
      },
    },
  },
  {
    field: 'deployment_status',
    type: 'string',
    schema: {
      is_nullable: false,
      default_value: 'draft',
    },
    meta: {
      interface: 'select-dropdown',
      display: 'labels',
      required: true,
      width: 'half',
      options: {
        choices: [
          { text: 'Draft', value: 'draft', color: '#9E9E9E' },
          { text: 'Building', value: 'building', color: '#2196F3' },
          { text: 'Deployed', value: 'deployed', color: '#4CAF50' },
          { text: 'Failed', value: 'failed', color: '#F44336' },
        ],
      },
    },
  },
  {
    field: 'nuxt_config',
    type: 'json',
    schema: {
      is_nullable: true,
    },
    meta: {
      interface: 'input-code',
      display: 'raw',
      width: 'full',
      note: 'Custom Nuxt configuration for this site',
      options: {
        language: 'json',
        lineNumber: true,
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
  {
    field: 'updated_at',
    type: 'timestamp',
    schema: {
      is_nullable: false,
    },
    meta: {
      interface: 'datetime',
      display: 'datetime',
      readonly: true,
      special: ['date-updated'],
      width: 'half',
    },
  },
];

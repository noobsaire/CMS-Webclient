/**
 * Pages Collection Schema
 */

import type { Field, Collection } from '@directus/types';

export const pagesCollection: Partial<Collection> = {
  collection: 'pages',
  meta: {
    collection: 'pages',
    icon: 'article',
    note: 'Website pages within sites',
    display_template: '{{title}}',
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
    sort: 3,
    group: null,
    collapse: 'open',
  },
  schema: {
    name: 'pages',
  },
};

export const pagesFields: Partial<Field>[] = [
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
    field: 'site_id',
    type: 'uuid',
    schema: {
      is_nullable: false,
      foreign_key_table: 'sites',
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
    field: 'tenant_id',
    type: 'uuid',
    schema: {
      is_nullable: false,
    },
    meta: {
      interface: 'input',
      display: 'raw',
      required: true,
      readonly: true,
      hidden: true,
      note: 'Denormalized for efficient filtering',
    },
  },
  {
    field: 'title',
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
        placeholder: 'Page title',
      },
    },
  },
  {
    field: 'slug',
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
        placeholder: 'page-slug',
        slug: true,
      },
    },
  },
  {
    field: 'content',
    type: 'json',
    schema: {
      is_nullable: true,
    },
    meta: {
      interface: 'input-code',
      display: 'raw',
      width: 'full',
      note: 'Page content structure (blocks/sections)',
      options: {
        language: 'json',
        lineNumber: true,
      },
    },
  },
  {
    field: 'seo_title',
    type: 'string',
    schema: {
      is_nullable: true,
      max_length: 255,
    },
    meta: {
      interface: 'input',
      display: 'raw',
      width: 'full',
      options: {
        placeholder: 'SEO title (60 chars max recommended)',
      },
    },
  },
  {
    field: 'seo_description',
    type: 'text',
    schema: {
      is_nullable: true,
    },
    meta: {
      interface: 'input-multiline',
      display: 'raw',
      width: 'full',
      options: {
        placeholder: 'SEO description (160 chars max recommended)',
      },
    },
  },
  {
    field: 'status',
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
          { text: 'Published', value: 'published', color: '#4CAF50' },
        ],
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

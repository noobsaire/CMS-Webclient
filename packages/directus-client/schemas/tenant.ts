/**
 * Tenants Collection Schema
 */

import type { Field, Collection } from '@directus/types';

export const tenantsCollection: Partial<Collection> = {
  collection: 'tenants',
  meta: {
    collection: 'tenants',
    icon: 'business',
    note: 'Client organizations that own websites',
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
    sort: 1,
    group: null,
    collapse: 'open',
  },
  schema: {
    name: 'tenants',
  },
};

export const tenantsFields: Partial<Field>[] = [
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
      width: 'full',
      options: {
        placeholder: 'Organization name',
      },
    },
  },
  {
    field: 'slug',
    type: 'string',
    schema: {
      is_nullable: false,
      is_unique: true,
      max_length: 255,
    },
    meta: {
      interface: 'input',
      display: 'raw',
      required: true,
      width: 'half',
      note: 'Unique URL-friendly identifier',
      options: {
        placeholder: 'organization-slug',
        slug: true,
      },
    },
  },
  {
    field: 'domain',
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
        placeholder: 'custom-domain.com',
      },
    },
  },
  {
    field: 'status',
    type: 'string',
    schema: {
      is_nullable: false,
      default_value: 'active',
    },
    meta: {
      interface: 'select-dropdown',
      display: 'labels',
      required: true,
      width: 'half',
      options: {
        choices: [
          { text: 'Active', value: 'active', color: '#00C897' },
          { text: 'Inactive', value: 'inactive', color: '#FFC107' },
          { text: 'Suspended', value: 'suspended', color: '#F44336' },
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

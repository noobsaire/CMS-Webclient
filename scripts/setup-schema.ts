/**
 * Directus Schema Setup Script
 * Creates all required collections for the AI Website Generator platform
 *
 * Usage: pnpm setup:schema
 */

import { createDirectus, rest, createCollection, createField, staticToken } from '@directus/sdk';
import { readFileSync } from 'fs';
import { join } from 'path';

// Read .env from admin-dashboard
function loadEnv() {
  try {
    const envPath = join(process.cwd(), 'apps', 'admin-dashboard', '.env');
    const envContent = readFileSync(envPath, 'utf-8');
    const env: Record<string, string> = {};

    envContent.split('\n').forEach((line) => {
      const match = line.match(/^([^#=]+)=(.*)$/);
      if (match) {
        const key = match[1].trim();
        const value = match[2].trim();
        env[key] = value;
      }
    });

    return env;
  } catch (error) {
    console.error('❌ Error reading .env file:', error);
    return {};
  }
}

const env = loadEnv();
const DIRECTUS_URL = env.DIRECTUS_URL || process.env.DIRECTUS_URL || 'http://localhost:8056';
const DIRECTUS_TOKEN = env.DIRECTUS_ADMIN_TOKEN || process.env.DIRECTUS_ADMIN_TOKEN;

if (!DIRECTUS_TOKEN) {
  console.error('❌ Error: DIRECTUS_ADMIN_TOKEN not found');
  console.error('Please set it in apps/admin-dashboard/.env');
  process.exit(1);
}

console.log(`📡 Connecting to Directus at ${DIRECTUS_URL}...`);
const client = createDirectus(DIRECTUS_URL).with(staticToken(DIRECTUS_TOKEN)).with(rest());


async function setupSchema() {
  console.log('🚀 Starting Directus schema setup...\n');

  try {
    // 1. Create Tenants Collection
    console.log('📦 Creating tenants collection...');
    await client.request(
      createCollection({
        collection: 'tenants',
        meta: {
          icon: 'business',
          note: 'Client organizations that own websites',
        },
        schema: {},
        fields: [
          {
            field: 'id',
            type: 'uuid',
            meta: {
              hidden: true,
              interface: 'input',
              readonly: true,
            },
            schema: {
              is_primary_key: true,
              has_auto_increment: false,
            },
          },
          {
            field: 'name',
            type: 'string',
            meta: {
              interface: 'input',
              required: true,
            },
            schema: {},
          },
          {
            field: 'slug',
            type: 'string',
            meta: {
              interface: 'input',
              required: true,
              note: 'Unique URL-friendly identifier',
            },
            schema: {
              is_unique: true,
            },
          },
          {
            field: 'domain',
            type: 'string',
            meta: {
              interface: 'input',
            },
            schema: {},
          },
          {
            field: 'status',
            type: 'string',
            meta: {
              interface: 'select-dropdown',
              required: true,
              options: {
                choices: [
                  { text: 'Active', value: 'active' },
                  { text: 'Inactive', value: 'inactive' },
                  { text: 'Suspended', value: 'suspended' },
                ],
              },
            },
            schema: {
              default_value: 'active',
            },
          },
        ],
      }),
    );

    // Add timestamps
    await client.request(
      createField('tenants', {
        field: 'created_at',
        type: 'timestamp',
        meta: {
          special: ['date-created'],
          interface: 'datetime',
          readonly: true,
        },
      }),
    );

    await client.request(
      createField('tenants', {
        field: 'updated_at',
        type: 'timestamp',
        meta: {
          special: ['date-updated'],
          interface: 'datetime',
          readonly: true,
        },
      }),
    );

    console.log('✅ Tenants collection created\n');

    // 2. Create Sites Collection
    console.log('📦 Creating sites collection...');
    await client.request(
      createCollection({
        collection: 'sites',
        meta: {
          icon: 'language',
          note: 'Individual websites belonging to tenants',
        },
        schema: {},
        fields: [
          {
            field: 'id',
            type: 'uuid',
            meta: {
              hidden: true,
              interface: 'input',
              readonly: true,
            },
            schema: {
              is_primary_key: true,
            },
          },
          {
            field: 'name',
            type: 'string',
            meta: {
              interface: 'input',
              required: true,
            },
          },
          {
            field: 'domain',
            type: 'string',
            meta: {
              interface: 'input',
              required: true,
            },
          },
          {
            field: 'deployment_status',
            type: 'string',
            meta: {
              interface: 'select-dropdown',
              options: {
                choices: [
                  { text: 'Draft', value: 'draft' },
                  { text: 'Building', value: 'building' },
                  { text: 'Deployed', value: 'deployed' },
                  { text: 'Failed', value: 'failed' },
                ],
              },
            },
            schema: {
              default_value: 'draft',
            },
          },
          {
            field: 'nuxt_config',
            type: 'json',
            meta: {
              interface: 'input-code',
              options: {
                language: 'json',
              },
            },
          },
        ],
      }),
    );

    // Add tenant relationship
    await client.request(
      createField('sites', {
        field: 'tenant_id',
        type: 'uuid',
        meta: {
          interface: 'select-dropdown-m2o',
          special: ['m2o'],
          required: true,
        },
        schema: {
          foreign_key_table: 'tenants',
          foreign_key_column: 'id',
        },
      }),
    );

    // Add timestamps
    await client.request(
      createField('sites', {
        field: 'created_at',
        type: 'timestamp',
        meta: {
          special: ['date-created'],
          interface: 'datetime',
          readonly: true,
        },
      }),
    );

    await client.request(
      createField('sites', {
        field: 'updated_at',
        type: 'timestamp',
        meta: {
          special: ['date-updated'],
          interface: 'datetime',
          readonly: true,
        },
      }),
    );

    console.log('✅ Sites collection created\n');

    // 3. Create Pages Collection
    console.log('📦 Creating pages collection...');
    await client.request(
      createCollection({
        collection: 'pages',
        meta: {
          icon: 'article',
          note: 'Website pages within sites',
        },
        schema: {},
        fields: [
          {
            field: 'id',
            type: 'uuid',
            meta: {
              hidden: true,
              interface: 'input',
              readonly: true,
            },
            schema: {
              is_primary_key: true,
            },
          },
          {
            field: 'tenant_id',
            type: 'uuid',
            meta: {
              interface: 'input',
              hidden: true,
              readonly: true,
              required: true,
              note: 'Denormalized for efficient filtering',
            },
          },
          {
            field: 'title',
            type: 'string',
            meta: {
              interface: 'input',
              required: true,
            },
          },
          {
            field: 'slug',
            type: 'string',
            meta: {
              interface: 'input',
              required: true,
            },
          },
          {
            field: 'content',
            type: 'json',
            meta: {
              interface: 'input-code',
              options: {
                language: 'json',
              },
            },
          },
          {
            field: 'seo_title',
            type: 'string',
            meta: {
              interface: 'input',
            },
          },
          {
            field: 'seo_description',
            type: 'text',
            meta: {
              interface: 'input-multiline',
            },
          },
          {
            field: 'status',
            type: 'string',
            meta: {
              interface: 'select-dropdown',
              options: {
                choices: [
                  { text: 'Draft', value: 'draft' },
                  { text: 'Published', value: 'published' },
                ],
              },
            },
            schema: {
              default_value: 'draft',
            },
          },
        ],
      }),
    );

    // Add site relationship
    await client.request(
      createField('pages', {
        field: 'site_id',
        type: 'uuid',
        meta: {
          interface: 'select-dropdown-m2o',
          special: ['m2o'],
          required: true,
        },
        schema: {
          foreign_key_table: 'sites',
          foreign_key_column: 'id',
        },
      }),
    );

    // Add timestamps
    await client.request(
      createField('pages', {
        field: 'created_at',
        type: 'timestamp',
        meta: {
          special: ['date-created'],
          interface: 'datetime',
          readonly: true,
        },
      }),
    );

    await client.request(
      createField('pages', {
        field: 'updated_at',
        type: 'timestamp',
        meta: {
          special: ['date-updated'],
          interface: 'datetime',
          readonly: true,
        },
      }),
    );

    console.log('✅ Pages collection created\n');

    // 4. Create Content Blocks Collection
    console.log('📦 Creating content_blocks collection...');
    await client.request(
      createCollection({
        collection: 'content_blocks',
        meta: {
          icon: 'widgets',
          note: 'Reusable content sections for pages',
        },
        schema: {},
        fields: [
          {
            field: 'id',
            type: 'uuid',
            meta: {
              hidden: true,
              interface: 'input',
              readonly: true,
            },
            schema: {
              is_primary_key: true,
            },
          },
          {
            field: 'tenant_id',
            type: 'uuid',
            meta: {
              interface: 'select-dropdown-m2o',
              special: ['m2o'],
              required: true,
            },
            schema: {
              foreign_key_table: 'tenants',
              foreign_key_column: 'id',
            },
          },
          {
            field: 'name',
            type: 'string',
            meta: {
              interface: 'input',
            },
          },
          {
            field: 'type',
            type: 'string',
            meta: {
              interface: 'select-dropdown',
              required: true,
              options: {
                choices: [
                  { text: 'Hero', value: 'hero' },
                  { text: 'Features', value: 'features' },
                  { text: 'About', value: 'about' },
                  { text: 'Gallery', value: 'gallery' },
                  { text: 'Testimonials', value: 'testimonials' },
                  { text: 'Contact', value: 'contact' },
                  { text: 'FAQ', value: 'faq' },
                  { text: 'CTA', value: 'cta' },
                  { text: 'Custom', value: 'custom' },
                ],
              },
            },
          },
          {
            field: 'description',
            type: 'text',
            meta: {
              interface: 'input-multiline',
            },
          },
          {
            field: 'data',
            type: 'json',
            meta: {
              interface: 'input-code',
              required: true,
              options: {
                language: 'json',
              },
            },
          },
          {
            field: 'ai_generated',
            type: 'boolean',
            meta: {
              interface: 'boolean',
            },
            schema: {
              default_value: false,
            },
          },
        ],
      }),
    );

    // Add timestamp
    await client.request(
      createField('content_blocks', {
        field: 'created_at',
        type: 'timestamp',
        meta: {
          special: ['date-created'],
          interface: 'datetime',
          readonly: true,
        },
      }),
    );

    console.log('✅ Content blocks collection created\n');

    // 5. Extend directus_files with tenant_id
    console.log('📦 Extending directus_files collection...');
    await client.request(
      createField('directus_files', {
        field: 'tenant_id',
        type: 'uuid',
        meta: {
          interface: 'select-dropdown-m2o',
          special: ['m2o'],
          note: 'For multi-tenant file filtering',
        },
        schema: {
          foreign_key_table: 'tenants',
          foreign_key_column: 'id',
        },
      }),
    );

    console.log('✅ Files collection extended\n');

    console.log('🎉 Schema setup completed successfully!\n');
    console.log('Next steps:');
    console.log('1. Visit http://localhost:8056/admin');
    console.log('2. Check the new collections');
    console.log('3. Configure role permissions');
    console.log('4. Create test tenant and data\n');
  } catch (error: any) {
    console.error('❌ Error setting up schema:', error.message);
    if (error.errors) {
      console.error('Details:', JSON.stringify(error.errors, null, 2));
    }
    process.exit(1);
  }
}

setupSchema();

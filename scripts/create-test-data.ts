/**
 * Create Test Data Script
 * Creates sample tenant, site, pages, and content blocks for testing
 *
 * Usage: pnpm setup:test-data
 */

import { createDirectus, rest, createItem, staticToken, readItems } from '@directus/sdk';
import { readFileSync } from 'fs';
import { join } from 'path';
import { randomUUID } from 'crypto';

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
const DIRECTUS_URL = env.DIRECTUS_URL || 'http://localhost:8056';
const DIRECTUS_TOKEN = env.DIRECTUS_ADMIN_TOKEN;

if (!DIRECTUS_TOKEN) {
  console.error('❌ Error: DIRECTUS_ADMIN_TOKEN not found');
  process.exit(1);
}

console.log(`📡 Connecting to Directus at ${DIRECTUS_URL}...`);
const client = createDirectus(DIRECTUS_URL).with(staticToken(DIRECTUS_TOKEN)).with(rest());

async function createTestData() {
  console.log('🚀 Creating test data...\n');

  try {
    // 1. Create Test Tenant
    console.log('👤 Creating test tenant...');
    const tenant = await client.request(
      createItem('tenants', {
        id: randomUUID(),
        name: 'Acme Corporation',
        slug: 'acme-corp',
        domain: 'acme-corp.example.com',
        status: 'active',
      }),
    );
    console.log(`✅ Tenant created: ${tenant.name} (${tenant.id})\n`);

    // 2. Create Test Site
    console.log('🌐 Creating test site...');
    const site = await client.request(
      createItem('sites', {
        id: randomUUID(),
        tenant_id: tenant.id,
        name: 'Acme Main Website',
        domain: 'www.acme-corp.com',
        deployment_status: 'draft',
        nuxt_config: {
          title: 'Acme Corporation',
          description: 'Leading provider of quality products',
        },
      }),
    );
    console.log(`✅ Site created: ${site.name} (${site.id})\n`);

    // 3. Create Content Blocks
    console.log('📦 Creating content blocks...');

    const heroBlock = await client.request(
      createItem('content_blocks', {
        id: randomUUID(),
        tenant_id: tenant.id,
        name: 'Main Hero Section',
        type: 'hero',
        data: {
          title: 'Welcome to Acme Corporation',
          subtitle: 'Quality products for modern businesses',
          cta_text: 'Get Started',
          cta_link: '/contact',
          background_image: null,
        },
        ai_generated: false,
      }),
    );
    console.log(`  ✓ Hero block created`);

    const featuresBlock = await client.request(
      createItem('content_blocks', {
        id: randomUUID(),
        tenant_id: tenant.id,
        name: 'Product Features',
        type: 'features',
        data: {
          title: 'Our Features',
          features: [
            {
              icon: 'check_circle',
              title: 'High Quality',
              description: 'Premium materials and craftsmanship',
            },
            {
              icon: 'speed',
              title: 'Fast Delivery',
              description: 'Quick shipping worldwide',
            },
            {
              icon: 'support',
              title: '24/7 Support',
              description: 'Always here to help you',
            },
          ],
        },
        ai_generated: false,
      }),
    );
    console.log(`  ✓ Features block created\n`);

    // 4. Create Pages
    console.log('📄 Creating pages...');

    const homePage = await client.request(
      createItem('pages', {
        id: randomUUID(),
        site_id: site.id,
        tenant_id: tenant.id,
        title: 'Home',
        slug: 'home',
        content: {
          blocks: [
            { type: 'hero', block_id: heroBlock.id },
            { type: 'features', block_id: featuresBlock.id },
          ],
          metadata: {
            layout: 'default',
          },
        },
        seo_title: 'Acme Corporation - Home',
        seo_description: 'Welcome to Acme Corporation. Quality products for modern businesses.',
        status: 'published',
      }),
    );
    console.log(`  ✓ Home page created`);

    const aboutPage = await client.request(
      createItem('pages', {
        id: randomUUID(),
        site_id: site.id,
        tenant_id: tenant.id,
        title: 'About Us',
        slug: 'about',
        content: {
          blocks: [
            {
              type: 'about',
              data: {
                title: 'About Acme Corporation',
                content:
                  'We are a leading provider of quality products with over 20 years of experience.',
              },
            },
          ],
        },
        seo_title: 'About Us - Acme Corporation',
        seo_description: 'Learn more about Acme Corporation and our mission.',
        status: 'published',
      }),
    );
    console.log(`  ✓ About page created`);

    const contactPage = await client.request(
      createItem('pages', {
        id: randomUUID(),
        site_id: site.id,
        tenant_id: tenant.id,
        title: 'Contact',
        slug: 'contact',
        content: {
          blocks: [
            {
              type: 'contact',
              data: {
                title: 'Get in Touch',
                email: 'contact@acme-corp.com',
                phone: '+1 (555) 123-4567',
                address: '123 Business St, Suite 100, City, State 12345',
              },
            },
          ],
        },
        seo_title: 'Contact Us - Acme Corporation',
        seo_description: 'Get in touch with Acme Corporation.',
        status: 'draft',
      }),
    );
    console.log(`  ✓ Contact page created (draft)\n`);

    console.log('🎉 Test data created successfully!\n');
    console.log('📊 Summary:');
    console.log(`  • Tenant: ${tenant.name}`);
    console.log(`  • Site: ${site.name}`);
    console.log(`  • Content Blocks: 2`);
    console.log(`  • Pages: 3 (2 published, 1 draft)\n`);
    console.log('🔗 Next steps:');
    console.log('1. Visit http://localhost:8056/admin');
    console.log('2. View the tenants collection');
    console.log('3. Configure role permissions');
    console.log('4. Test multi-tenant data isolation\n');
  } catch (error: any) {
    console.error('❌ Error creating test data:', error.message);
    if (error.errors) {
      console.error('Details:', JSON.stringify(error.errors, null, 2));
    }
    process.exit(1);
  }
}

createTestData();

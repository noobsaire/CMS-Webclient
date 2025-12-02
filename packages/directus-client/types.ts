export interface Tenant {
  id: string;
  name: string;
  slug: string;
  domain?: string;
  status: 'active' | 'inactive' | 'suspended';
  created_at: string;
  updated_at: string;
}

export interface Site {
  id: string;
  tenant_id: string | Tenant;
  name: string;
  domain: string;
  deployment_status: 'draft' | 'building' | 'deployed' | 'failed';
  nuxt_config?: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface Page {
  id: string;
  site_id: string | Site;
  tenant_id: string | Tenant;
  title: string;
  slug: string;
  content?: Record<string, any>;
  seo_title?: string;
  seo_description?: string;
  status: 'draft' | 'published';
  created_at: string;
  updated_at: string;
}

export interface ContentBlock {
  id: string;
  tenant_id: string | Tenant;
  type: string;
  data?: Record<string, any>;
  ai_generated: boolean;
  created_at: string;
}

export interface Schema {
  tenants: Tenant[];
  sites: Site[];
  pages: Page[];
  content_blocks: ContentBlock[];
}

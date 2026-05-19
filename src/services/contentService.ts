import { supabase } from '@/lib/supabase';
import type { 
  SiteSettings, HeroSection, AboutSection, 
  Skill, Project, SocialLink, SEOSettings 
} from '@/types';

export const contentService = {
  async getSiteSettings(): Promise<SiteSettings | null> {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .single();
    if (error) throw error;
    return data as SiteSettings;
  },

  async updateSiteSettings(id: string, settings: Partial<SiteSettings>): Promise<SiteSettings> {
    const { data, error } = await supabase
      .from('site_settings')
      .update(settings as any)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as SiteSettings;
  },

  async getHeroSection(): Promise<HeroSection | null> {
    const { data, error } = await supabase
      .from('hero_section')
      .select('*')
      .single();
    if (error) throw error;
    return data as HeroSection;
  },

  async updateHeroSection(id: string, hero: Partial<HeroSection>): Promise<HeroSection> {
    const { data, error } = await supabase
      .from('hero_section')
      .update(hero as any)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as HeroSection;
  },

  async getAboutSection(): Promise<AboutSection | null> {
    const { data, error } = await supabase
      .from('about_section')
      .select('*')
      .single();
    if (error) throw error;
    return data as AboutSection;
  },

  async updateAboutSection(id: string, about: Partial<AboutSection>): Promise<AboutSection> {
    const { data, error } = await supabase
      .from('about_section')
      .update(about as any)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as AboutSection;
  },

  async getSkills(): Promise<Skill[]> {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('created_at', { ascending: true });
    if (error) throw error;
    return (data || []) as Skill[];
  },

  async createSkill(skill: Omit<Skill, 'id' | 'created_at'>): Promise<Skill> {
    const { data, error } = await supabase
      .from('skills')
      .insert(skill as any)
      .select()
      .single();
    if (error) throw error;
    return data as Skill;
  },

  async updateSkill(id: string, skill: Partial<Skill>): Promise<Skill> {
    const { data, error } = await supabase
      .from('skills')
      .update(skill as any)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as Skill;
  },

  async deleteSkill(id: string): Promise<void> {
    const { error } = await supabase.from('skills').delete().eq('id', id);
    if (error) throw error;
  },

  async getProjects(): Promise<Project[]> {
    const { data, error } = await supabase
      .from('projects')
      .select('*, images:project_images(*)')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data || []) as Project[];
  },

  async getFeaturedProjects(): Promise<Project[]> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .limit(6);
    if (error) throw error;
    return (data || []) as Project[];
  },

  async getProjectBySlug(slug: string): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .select('*, images:project_images(*)')
      .eq('slug', slug)
      .single();
    if (error) throw error;
    return data as Project;
  },

  async createProject(project: Omit<Project, 'id' | 'created_at'>): Promise<Project> {
    const { data, error } = await supabase
      .from('projects')
      .insert(project as any)
      .select()
      .single();
    if (error) throw error;
    return data as Project;
  },

  async updateProject(id: string, project: Partial<Project>): Promise<Project> {
    const { data, error } = await supabase
      .from('projects')
      .update(project as any)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as Project;
  },

  async deleteProject(id: string): Promise<void> {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) throw error;
  },

  async getSocialLinks(): Promise<SocialLink[]> {
    const { data, error } = await supabase
      .from('social_links')
      .select('*')
      .eq('visible', true)
      .order('sort_order', { ascending: true });
    if (error) throw error;
    return (data || []) as SocialLink[];
  },

  async getAllSocialLinks(): Promise<SocialLink[]> {
    const { data, error } = await supabase
      .from('social_links')
      .select('*')
      .order('sort_order', { ascending: true });
    if (error) throw error;
    return (data || []) as SocialLink[];
  },

  async createSocialLink(link: Omit<SocialLink, 'id'>): Promise<SocialLink> {
    const { data, error } = await supabase
      .from('social_links')
      .insert(link as any)
      .select()
      .single();
    if (error) throw error;
    return data as SocialLink;
  },

  async updateSocialLink(id: string, link: Partial<SocialLink>): Promise<SocialLink> {
    const { data, error } = await supabase
      .from('social_links')
      .update(link as any)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as SocialLink;
  },

  async deleteSocialLink(id: string): Promise<void> {
    const { error } = await supabase.from('social_links').delete().eq('id', id);
    if (error) throw error;
  },

  async getSEOSettings(): Promise<SEOSettings | null> {
    const { data, error } = await supabase
      .from('seo_settings')
      .select('*')
      .single();
    if (error) throw error;
    return data as SEOSettings;
  },

  async updateSEOSettings(id: string, seo: Partial<SEOSettings>): Promise<SEOSettings> {
    const { data, error } = await supabase
      .from('seo_settings')
      .update(seo as any)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as SEOSettings;
  },
};

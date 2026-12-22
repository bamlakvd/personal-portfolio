import { stegaClean } from '@sanity/client/stega';
import { sanityClient } from 'sanity:client';
import { profile as starterProfile, projects as starterProjects, skills as starterSkills, experience as starterExperience, achievements as starterAchievements } from '../data/portfolio';
import { loadQuery } from '../sanity/load-query';
import { PROFILE_QUERY, PROJECTS_QUERY, SETTINGS_QUERY } from '../sanity/queries';
function safeHttpUrl(value?: string): string | undefined {
  if (!value) return undefined;
  const cleaned = stegaClean(value);
  try {
    const parsed = new URL(cleaned);
    if (parsed.username || parsed.password) return undefined;
    return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : undefined;
  } catch {
    return undefined;
  }
}

const defaultSettings = {
  theme: 'vintage-navy',
  font: 'times-new-roman',
  seoTitle: `${starterProfile.name} — Portfolio`,
  seoDescription: 'Projects, notes, and work by Beamlak Tesfaye, Computer Engineering student at the University of Dubai.',
  canonicalUrl: '',
};

async function fetchContent<T>(query: string, perspectiveCookie?: string): Promise<T> {
  if (perspectiveCookie) {
    const { data } = await loadQuery<T>({ query, perspectiveCookie });
    return data;
  }
  return sanityClient.fetch<T>(query, {}, { perspective: 'published' });
}

export async function getPortfolioData(perspectiveCookie?: string) {
  const [remoteProfile, remoteSettings, remoteProjects] = await Promise.all([
    fetchContent<any>(PROFILE_QUERY, perspectiveCookie),
    fetchContent<any>(SETTINGS_QUERY, perspectiveCookie),
    fetchContent<any[]>(PROJECTS_QUERY, perspectiveCookie),
  ]);

  const profile = remoteProfile
    ? {
        ...starterProfile,
        ...remoteProfile,
        publications: (remoteProfile.publications ?? [])
          .filter((entry) => entry?.title?.trim())
          .map((entry) => ({ ...entry, url: safeHttpUrl(entry.url) })),
        photo: remoteProfile.photoUrl ? stegaClean(remoteProfile.photoUrl) : undefined,
        photoAlt: remoteProfile.photoAlt ? stegaClean(remoteProfile.photoAlt) : `Portrait of ${starterProfile.name}`,
        email: remoteProfile.email ? stegaClean(remoteProfile.email) : starterProfile.email,
        linkedin: safeHttpUrl(remoteProfile.linkedin),
        github: safeHttpUrl(remoteProfile.github) || 'https://github.com/bamlakvd',
        journal: (remoteProfile.journal ?? []).filter(item => item?.title && item.body && item.date)
          .map(item => ({ ...item, date: stegaClean(item.date), photo: safeHttpUrl(item.photo) }))
          .sort((a, b) => b.date.localeCompare(a.date)),
        photography: (remoteProfile.photography ?? []).filter(item => item?.url)
          .map(item => ({ ...item, url: stegaClean(item.url) })),
        cvUrl: safeHttpUrl(remoteProfile.cvUrl) || '/Beamlak_Tesfaye_CV.pdf',
      }
    : starterProfile;
  const settings = { ...defaultSettings, ...(remoteSettings || {}) };
  const projects = Array.isArray(remoteProjects)
    ? remoteProjects.map((project, index) => ({
        ...project,
        slug: stegaClean(project.slug),
        index: String(project.order ?? index + 1).padStart(2, '0'),
        coverImage: project.coverImage ? stegaClean(project.coverImage) : undefined,
        coverAlt: project.coverAlt ? stegaClean(project.coverAlt) : '',
        demo: safeHttpUrl(project.demo),
        publication: safeHttpUrl(project.publication),
        liveUrl: safeHttpUrl(project.liveUrl),
        repositoryUrl: safeHttpUrl(project.repositoryUrl),
        gallery: (project.gallery || []).map((image) => ({
          url: image.url ? stegaClean(image.url) : '',
          alt: image.alt ? stegaClean(image.alt) : '',
        })),
        details: project.details || [],
        technologies: project.technologies || [],
        featured: project.featured ?? false,
      }))
    : starterProjects;

  return {
    profile,
    settings,
    projects,
    skills: remoteProfile?.skills ?? starterSkills,
    experience: remoteProfile?.experience ?? starterExperience,
    achievements: remoteProfile?.achievements ?? starterAchievements,
  };
}

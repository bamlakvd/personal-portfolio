import 'dotenv/config';
import { createClient } from '@sanity/client';
import { achievements, experience, profile, projects, skills } from '../src/data/portfolio';

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) throw new Error('Set SANITY_API_WRITE_TOKEN in your local .env before running this seed command.');

const client = createClient({
  projectId: 'xor15bts',
  dataset: 'production',
  apiVersion: '2026-03-01',
  token,
  useCdn: false,
});

const projectDocs = projects.map((project) => ({
  _id: `project-${project.slug}`,
  _type: 'project',
  name: project.name,
  title: project.title,
  slug: { _type: 'slug', current: project.slug },
  order: Number(project.index),
  year: project.year,
  category: project.category,
  summary: project.summary,
  details: project.details.map((text, index) => ({ _key: `detail-${index + 1}`, _type: 'projectDetail', text })),
  technologies: project.technologies,
  featured: project.featured,
}));
const settingsDoc = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  theme: 'vintage-navy',
  font: 'times-new-roman',
  seoTitle: `${profile.name} — Portfolio`,
  seoDescription: 'Projects, notes, and work by Beamlak Tesfaye, Computer Engineering student at the University of Dubai.',
};

const ids = ['siteProfile', 'siteSettings', ...projectDocs.map((project) => project._id)];
const existingIds = new Set(await client.fetch<string[]>('*[_id in $ids]._id', { ids }));
const transaction = client.transaction();
let created = 0;

if (!existingIds.has('siteSettings')) {
  transaction.createIfNotExists(settingsDoc);
  created++;
}
if (!existingIds.has('siteProfile')) {
  const { cvUrl, ...profileFields } = profile;
  transaction.createIfNotExists({
    _id: 'siteProfile',
    _type: 'siteProfile',
    ...profileFields,
    skills: skills.map((group, index) => ({
      _key: `skills-${index + 1}`,
      _type: 'skillGroup',
      group: group.group,
      items: group.items,
    })),
    experience: experience.map((item, index) => ({
      _key: `experience-${index + 1}`,
      _type: 'experienceEntry',
      ...item,
    })),
    achievements,
  });
  created++;
}
for (const project of projectDocs) {
  if (!existingIds.has(project._id)) {
    transaction.createIfNotExists(project);
    created++;
  }
}

if (created > 0) await transaction.commit();
console.log(`Seed complete: created ${created} missing documents; existing documents were left unchanged.`);

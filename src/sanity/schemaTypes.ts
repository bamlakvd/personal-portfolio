import { defineField, defineType } from 'sanity';

const photoField = {
  type: 'image',
  options: { hotspot: true },
  fields: [defineField({ name: 'alt', type: 'string', title: 'Alternative text', validation: (rule) => rule.required() })],
};

export const siteProfile = defineType({
  name: 'siteProfile',
  title: 'Profile and sections',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', title: 'Name', validation: (rule) => rule.required() }),
    defineField({ name: 'role', type: 'string', title: 'Role' }),
    defineField({ name: 'location', type: 'string', title: 'Location' }),
    defineField({ name: 'availability', type: 'string', title: 'Current availability' }),
    defineField({ name: 'university', type: 'string', title: 'University' }),
    defineField({ name: 'degree', type: 'string', title: 'Degree' }),
    defineField({ name: 'expectedGraduation', type: 'string', title: 'Expected graduation' }),
    defineField({ name: 'gpa', type: 'string', title: 'GPA' }),
    defineField({ name: 'intro', type: 'text', title: 'Short introduction', rows: 3 }),
    defineField({ name: 'bio', type: 'text', title: 'Biography', rows: 5 }),
    defineField({ name: 'email', type: 'string', title: 'Public email', validation: (rule) => rule.email() }),
    defineField({ name: 'linkedin', type: 'url', title: 'LinkedIn URL', validation: (rule) => rule.uri({ scheme: ['https'] }) }),
    defineField({ name: 'github', type: 'url', title: 'GitHub URL', validation: (rule) => rule.uri({ scheme: ['https'] }) }),
    defineField({ name: 'photo', title: 'Profile photo', ...photoField }),
    defineField({ name: 'cv', type: 'file', title: 'CV / résumé', options: { accept: '.pdf,.doc,.docx' } }),
    defineField({
      name: 'skills', title: 'Skill groups', type: 'array', of: [{
        type: 'object', name: 'skillGroup', fields: [
          defineField({ name: 'group', type: 'string', title: 'Group name', validation: (rule) => rule.required() }),
          defineField({ name: 'items', type: 'array', title: 'Skills', of: [{ type: 'string' }] }),
        ],
      }],
    }),
    defineField({
      name: 'experience', title: 'Experience and leadership', type: 'array', of: [{
        type: 'object', name: 'experienceEntry', fields: [
          defineField({ name: 'role', type: 'string', title: 'Role', validation: (rule) => rule.required() }),
          defineField({ name: 'organization', type: 'string', title: 'Organization' }),
          defineField({ name: 'period', type: 'string', title: 'Dates' }),
          defineField({ name: 'details', type: 'array', title: 'Highlights', of: [{ type: 'string' }] }),
        ],
      }],
    }),
    defineField({
      name: 'publications', title: 'Publications', type: 'array',
      description: 'Drag entries to set their order on the homepage. Leave empty to hide this section.',
      of: [{
        type: 'object', name: 'publication', title: 'Publication',
        fields: [
          defineField({ name: 'title', title: 'Publication title', type: 'string', validation: rule => rule.required() }),
          defineField({ name: 'authors', title: 'Authors in publication order', type: 'string' }),
          defineField({ name: 'venue', title: 'Journal, conference or publisher', type: 'string' }),
          defineField({ name: 'year', title: 'Publication year', type: 'number', validation: rule => rule.integer().min(1000).max(9999) }),
          defineField({ name: 'url', title: 'Publication or DOI link', type: 'url', description: 'Use a full link such as https://doi.org/…', validation: rule => rule.uri({ scheme: ['http', 'https'] }) }),
          defineField({ name: 'abstract', title: 'Abstract', type: 'text', rows: 4 }),
        ],
        preview: { select: { title: 'title', subtitle: 'venue' } },
      }],
    }),
    defineField({
      name: 'journal', title: 'Personal journal', type: 'array',
      description: 'Entries appear newest first. Publish only notes you want everyone to read.',
      of: [{ name: 'journalEntry', type: 'object', title: 'Journal entry', fields: [
        defineField({ name: 'title', title: 'Title', type: 'string', validation: r => r.required() }),
        defineField({ name: 'date', title: 'Date', type: 'date', validation: r => r.required() }),
        defineField({ name: 'body', title: 'Entry', type: 'text', rows: 10, validation: r => r.required() }),
        defineField({ name: 'image', title: 'Optional photo', ...photoField }),
      ], preview: { select: { title: 'title', subtitle: 'date', media: 'image' } } }],
    }),
    defineField({
      name: 'photography', title: 'Photography', type: 'array',
      description: 'Drag photos into display order. Visitors can open the full photo.',
      of: [{ ...photoField, fields: [...photoField.fields,
        defineField({ name: 'caption', type: 'string', title: 'Caption or location' }),
      ] }],
    }),
    defineField({ name: 'achievements', title: 'Achievements and awards', type: 'array', of: [{ type: 'string' }] }),
  ],
  preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
});

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  orderings: [{ title: 'Portfolio order', name: 'portfolioOrder', by: [{ field: 'order', direction: 'asc' }] }],
  fields: [
    defineField({ name: 'name', type: 'string', title: 'Project name', validation: (rule) => rule.required() }),
    defineField({ name: 'title', type: 'string', title: 'Project type / subtitle', validation: (rule) => rule.required() }),
    defineField({ name: 'slug', type: 'slug', title: 'URL slug', options: { source: 'name', maxLength: 80 }, validation: (rule) => rule.required() }),
    defineField({ name: 'order', type: 'number', title: 'Display order', validation: (rule) => rule.integer().min(1).required() }),
    defineField({ name: 'year', type: 'string', title: 'Year' }),
    defineField({ name: 'category', type: 'string', title: 'Category' }),
    defineField({ name: 'summary', type: 'text', title: 'Short description', rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: 'motivation', type: 'text', title: 'Motivation', rows: 3 }),
    defineField({ name: 'demo', type: 'url', title: 'Video demonstration URL', validation: r => r.uri({ scheme: ['https'] }) }),
    defineField({ name: 'architecture', type: 'text', title: 'How it works', rows: 4 }),
    defineField({ name: 'challenges', type: 'text', title: 'Challenges and solutions', rows: 4 }),
    defineField({ name: 'results', type: 'text', title: 'Results and evaluation', rows: 4 }),
    defineField({ name: 'lessons', type: 'text', title: 'Lessons learned', rows: 3 }),
    defineField({ name: 'publication', type: 'url', title: 'Related publication URL', validation: r => r.uri({ scheme: ['https'] }) }),
    defineField({ name: 'details', type: 'array', title: 'Project details', of: [{ type: 'object', name: 'projectDetail', fields: [defineField({ name: 'text', type: 'text', title: 'Detail', rows: 3, validation: (rule) => rule.required() })] }] }),
    defineField({ name: 'technologies', type: 'array', title: 'Technologies', of: [{ type: 'string' }] }),
    defineField({ name: 'featured', type: 'boolean', title: 'Feature on homepage', description: 'Turn off to hide this project from the homepage. Published projects stay in All projects and keep their direct links.', initialValue: false }),
    defineField({ name: 'useCoverOnCard', type: 'boolean', title: 'Use cover on homepage instead of illustration', initialValue: false, description: 'The archive and project page always show the cover. Projects without an illustration use the cover automatically.' }),
    defineField({ name: 'coverImage', title: 'Cover image', description: 'Upload a photo or screenshot for this project. Set the hotspot to keep the important part visible in thumbnails. Leave empty for a folder icon.', ...photoField }),
    defineField({ name: 'gallery', title: 'Additional images', type: 'array', of: [{ ...photoField }] }),
    defineField({ name: 'liveUrl', type: 'url', title: 'Live project URL', validation: (rule) => rule.uri({ scheme: ['http', 'https'] }) }),
    defineField({ name: 'repositoryUrl', type: 'url', title: 'Repository URL', validation: (rule) => rule.uri({ scheme: ['https'] }) }),
    defineField({ name: 'seoTitle', type: 'string', title: 'SEO title' }),
    defineField({ name: 'seoDescription', type: 'text', title: 'SEO description', rows: 2 }),
  ],
  preview: { select: { title: 'name', subtitle: 'title', media: 'coverImage' } },
});

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site appearance and SEO',
  type: 'document',
  fields: [
    defineField({ name: 'theme', type: 'string', title: 'Color theme', initialValue: 'vintage-navy', options: { list: [
      { title: 'Signal teal', value: 'vintage-navy' },
      { title: 'Olive', value: 'olive-paper' },
      { title: 'Ink and cream', value: 'ink-cream' },
    ], layout: 'radio' } }),
    defineField({ name: 'font', type: 'string', title: 'Typography', initialValue: 'notebook', options: { list: [
      { title: 'Space Grotesk and Source Sans', value: 'notebook' },
      { title: 'Times New Roman', value: 'classic-times' },
      { title: 'Georgia', value: 'georgia' },
      { title: 'Palatino', value: 'palatino' },
    ], layout: 'radio' } }),
    defineField({ name: 'seoTitle', type: 'string', title: 'Default SEO title' }),
    defineField({ name: 'seoDescription', type: 'text', title: 'Default SEO description', rows: 3 }),
    defineField({ name: 'canonicalUrl', type: 'url', title: 'Canonical website URL', validation: (rule) => rule.uri({ scheme: ['https'] }) }),
  ],
  preview: { prepare: () => ({ title: 'Site appearance and SEO' }) },
});

export const schemaTypes = [siteProfile, project, siteSettings];

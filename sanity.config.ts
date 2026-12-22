import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { defineDocuments, presentationTool } from 'sanity/presentation';
import { schemaTypes } from './src/sanity/schemaTypes';

const previewBaseUrl = import.meta.env.PUBLIC_STUDIO_PREVIEW_URL || window.location.origin;

export default defineConfig({
  name: 'portfolio',
  title: 'Beamlak Portfolio',
  projectId: 'xor15bts',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S) => S.list().title('Portfolio').items([
        S.listItem().title('Profile and sections').id('siteProfile').child(S.document().schemaType('siteProfile').documentId('siteProfile')),
        S.listItem().title('Appearance and SEO').id('siteSettings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
        S.divider(),
        ...S.documentTypeListItems().filter((item) => !['siteProfile', 'siteSettings'].includes(item.getId() || '')),
      ]),
    }),
    presentationTool({
      previewUrl: {
        initial: new URL('/preview/', previewBaseUrl).href,
        previewMode: { enable: '/api/draft-mode/enable', disable: '/api/draft-mode/disable' },
      },
      resolve: {
        mainDocuments: defineDocuments([
          { route: '/preview/projects/:slug', filter: '_type == "project" && slug.current == $slug' },
          { route: '/preview', type: 'siteProfile' },
          { route: '/preview', type: 'siteSettings' },
        ]),
      },
      allowOrigins: [new URL(previewBaseUrl).origin],
    }),
  ],
  schema: { types: schemaTypes },
});

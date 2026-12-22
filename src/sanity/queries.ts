export const PROFILE_QUERY = `*[_type == "siteProfile"][0]{
  name, role, location, availability, university, degree, expectedGraduation, gpa, intro, bio, email, linkedin, github,
  "photoUrl": photo.asset->url, "photoAlt": photo.alt,
  "cvUrl": cv.asset->url,
  skills[]{group, items},
  experience[]{role, organization, period, details},
  publications[]{_key, title, authors, venue, year, url, abstract},
  journal[]{_key, title, date, body, "photo": image.asset->url, "alt": image.alt},
  photography[]{_key, "url": asset->url, alt, caption},
  achievements
}`;

export const SETTINGS_QUERY = `*[_type == "siteSettings"][0]{theme, font, seoTitle, seoDescription, canonicalUrl}`;

export const PROJECTS_QUERY = `*[_type == "project" && defined(slug.current)] | order(order asc){
  "slug": slug.current,
  name, title, order, year, category, summary, "details": details[].text, technologies, featured,
  liveUrl, repositoryUrl, seoTitle, seoDescription,
  motivation, architecture, challenges, results, lessons, demo, publication,
  useCoverOnCard, "coverImage": coverImage.asset->url,
  "coverAlt": coverImage.alt, "coverHotspot": coverImage.hotspot,
  "gallery": gallery[]{"url": asset->url, alt}
}`;

export const PROJECT_QUERY = `*[_type == "project" && slug.current == $slug][0]{
  "slug": slug.current,
  name, title, order, year, category, summary, "details": details[].text, technologies, featured,
  liveUrl, repositoryUrl, seoTitle, seoDescription,
  motivation, architecture, challenges, results, lessons, demo, publication,
  useCoverOnCard, "coverImage": coverImage.asset->url,
  "coverAlt": coverImage.alt, "coverHotspot": coverImage.hotspot,
  "gallery": gallery[]{"url": asset->url, alt}
}`;

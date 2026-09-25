export const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[\s\W-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const getJobSlug = (job: { id: string; title: string; company?: string }): string => {
  const base = slugify(`${job.title} ${job.company || ''}`);
  return base ? `${base}-${job.id.toLowerCase()}` : job.id.toLowerCase();
};

export const getCompanySlug = (company: { id: string; name: string }): string => {
  const base = slugify(company.name);
  return base ? `${base}-${company.id.toLowerCase()}` : company.id.toLowerCase();
};

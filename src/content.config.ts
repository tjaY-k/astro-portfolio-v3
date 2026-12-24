import { file } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const socials = defineCollection({
  loader: file('src/data/socials.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    url: z.string().url(),
    icon: z.string(),
    ariaLabel: z.string(),
  }),
});

const books = defineCollection({
  loader: file('src/data/books.json'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    author: z.string(),
    image: z.string(),
    description: z.string(),
    link: z.string(),
  }),
});

const techStack = defineCollection({
  loader: file('src/data/tech-stack.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    image: z.string(),
    description: z.string(),
    link: z.string().url(),
  }),
});

const desktopSetup = defineCollection({
  loader: file('src/data/desktop-setup.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    image: z.string(),
    description: z.string(),
    link: z.string(),
  }),
});

const about = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
  }),
});

const experience = defineCollection({
  type: 'content',
  schema: z.object({
    company: z.string(),
    website: z.string().url(),
    role: z.string(),
    period: z.string(),
    order: z.number(),
  }),
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tech: z.array(z.string()),
    external_link: z.string().url().optional(),
    github_link: z.string().url().optional(),
    app_store: z.string().url().optional(),
    google_play: z.string().url().optional(),
    cover_image: z.string().optional(),
    // Optional replacement for the home page card, where the title sits on top
    // of the image: use it when the cover itself contains text.
    card_image: z.string().optional(),
    // Where the cover image came from. Attribution only — it records the source,
    // it does not by itself grant a licence to publish the image.
    image_credit: z.string().optional(),
    featured: z.boolean().optional(),
    // Убирает проект из обеих витрин, не удаляя файл. Отдельных страниц
    // у проектов нет, поэтому фильтра в двух списках достаточно.
    draft: z.boolean().optional(),
    order: z.number().optional(),
    year: z.number(),
    made_at: z.string().optional(),
    video_url: z.string().optional(),
    location: z.string().optional(),
  }),
});

export const collections = {
  socials,
  books,
  techStack,
  desktopSetup,
  about,
  experience,
  projects,
};

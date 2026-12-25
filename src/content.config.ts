import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const buttonSchema = z.object({
  enable: z.boolean(),
  label: z.string(),
  link: z.string(),
});

const serviceItemSchema = z.object({
  logo: z.string(),
  title: z.string(),
  description: z.string(),
  link: z.string(),
  list: z.array(z.string()),
});

const pages = defineCollection({
  loader: glob({
    base: "./src/content/pages",
    pattern: "**/*.md",
  }),
  schema: z.object({
    title: z.string(),
    meta_title: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
    draft: z.boolean().optional(),

    // Added for services.md
    enable: z.boolean().optional(),
    badge: z.string().optional(),
    content: z.string().optional(),
    items: z.array(serviceItemSchema).optional(),

    banner: z
      .object({
        title: z.string(),
        content: z.string(),
        button_primary: buttonSchema,
        button_secondary: buttonSchema,
      })
      .optional(),

    value_props: z
      .object({
        enable: z.boolean(),
        title: z.string(),
        content: z.string(),
        items: z.array(
          z.object({
            logo: z.string(),
            title: z.string(),
            description: z.string(),
            link: z.string(),
            list: z.array(z.string()),
          })
        ),
      })
      .optional(),

    testimonial_quote: z
      .object({
        enable: z.boolean(),
        title: z.string(),
        quote: z.string(),
      })
      .optional(),

    single_testimonial: z
      .object({
        enable: z.boolean(),
        stats: z.array(
          z.object({
            value: z.string(),
            label: z.string(),
          })
        ),
        testimonial: z.object({
          quote: z.string(),
          avatar: z.string(),
          name: z.string(),
          company: z.string(),
        }),
      })
      .optional(),

    growth_process: z
      .object({
        enable: z.boolean(),
        title: z.string(),
        items: z.array(
          z.object({
            logo: z.string(),
            title: z.string(),
            content: z.string(),
          })
        ),
        button: buttonSchema,
      })
      .optional(),

    sections: z
      .record(
        z.string(),
        z.object({
          enable: z.boolean(),
          source: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { pages };
import { defineArrayMember, defineField, defineType } from 'sanity'

export const blogPost = defineType({
  name: 'blogPost',
  title: 'Blog Posts',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'The page address: /blog/your-slug. Avoid changing it after the post is live.',
      options: { source: 'title' },
      validation: (rule) => rule.required()
    }),
    defineField({ name: 'excerpt', title: 'Excerpt', type: 'text', rows: 3, description: 'One or two sentences shown on the articles page and in search results.' }),
    defineField({ name: 'publishedAt', title: 'Published At', type: 'datetime', validation: (rule) => rule.required() }),
    defineField({ name: 'authorName', title: 'Author', type: 'string', description: 'Shown on the post. Leave blank to show Zomak Medical.' }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string', description: 'Describe the image for screen readers.' })]
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading', value: 'h2' },
            { title: 'Subheading', value: 'h3' }
          ],
          marks: {
            decorators: [{ title: 'Bold', value: 'strong' }, { title: 'Italic', value: 'em' }],
            annotations: [
              defineArrayMember({
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [defineField({ name: 'href', title: 'URL', type: 'string', validation: (rule) => rule.required() })]
              })
            ]
          }
        })
      ]
    }),
    defineField({ name: 'relatedServices', title: 'Related Services', type: 'array', of: [{ type: 'reference', to: [{ type: 'service' }] }] }),
    defineField({ name: 'seoTitle', title: 'SEO Title', type: 'string' }),
    defineField({ name: 'seoDescription', title: 'SEO Description', type: 'text', rows: 3 }),
    defineField({
      name: 'originalUrl',
      title: 'Original address',
      type: 'url',
      readOnly: true,
      description: 'Where this post lived on the old clinic website. Kept for redirects.'
    })
  ],
  orderings: [{ title: 'Newest first', name: 'publishedAtDesc', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'authorName', media: 'mainImage' } }
})

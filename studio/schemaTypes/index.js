import {defineType, defineField, defineArrayMember} from "sanity"

const CATS = [
  {title: "Technology", value: "technology"},
  {title: "Business", value: "business"},
  {title: "Fashion", value: "fashion"},
  {title: "Culture", value: "culture"},
  {title: "Politics", value: "politics"},
]
const slug = defineField({name: "slug", type: "slug", options: {source: "title", maxLength: 96}, validation: (r) => r.required()})
const category = defineField({name: "category", type: "string", options: {list: CATS, layout: "radio"}, validation: (r) => r.required()})

export const author = defineType({
  name: "author", title: "Author", type: "document",
  fields: [
    defineField({name: "name", type: "string", validation: (r) => r.required()}),
    defineField({name: "bio", title: "Short bio (builds trust with Google)", type: "text", rows: 3}),
    defineField({name: "image", type: "image", options: {hotspot: true}}),
  ],
  preview: {select: {title: "name", media: "image"}},
})

export const post = defineType({
  name: "post", title: "Story", type: "document",
  fields: [
    defineField({name: "title", type: "string", validation: (r) => r.required().max(110)}),
    slug,
    defineField({name: "excerpt", title: "Summary (shown in Google results, max 160 characters)", type: "text", rows: 3, validation: (r) => r.required().max(160)}),
    category,
    defineField({name: "author", type: "reference", to: [{type: "author"}], validation: (r) => r.required()}),
    defineField({name: "publishedAt", type: "datetime", initialValue: () => new Date().toISOString(), validation: (r) => r.required()}),
    defineField({name: "externalImageUrl", title: "Or external main image URL (if hosted elsewhere)", type: "url", validation: (r) => r.uri({scheme: ["http", "https"]})}), defineField({name: "externalImageAlt", title: "External main image alt text", type: "string"}), defineField({name: "mainImage", title: "Main image (at least 1200px wide)", type: "image", options: {hotspot: true},
      fields: [defineField({name: "alt", title: "Alt text", type: "string"})]}),
    defineField({name: "affiliate", title: "This story contains affiliate links", type: "boolean", initialValue: false}),
    defineField({name: "body", type: "array", of: [
      defineArrayMember({type: "block",
        styles: [{title: "Normal", value: "normal"}, {title: "Heading 2", value: "h2"}, {title: "Heading 3", value: "h3"}, {title: "Quote", value: "blockquote"}],
        lists: [{title: "Bullet", value: "bullet"}, {title: "Numbered", value: "number"}],
        marks: {annotations: [{name: "link", type: "object", title: "Link", fields: [
          defineField({name: "href", type: "url", validation: (r) => r.uri({scheme: ["http", "https", "mailto"]})}),
          defineField({name: "affiliate", title: "Affiliate or sponsored link", type: "boolean", initialValue: false}),
        ]}]}}),
      defineArrayMember({type: "image", options: {hotspot: true}, fields: [
        defineField({name: "alt", type: "string", title: "Alt text"}),
        defineField({name: "caption", type: "string"}),
      ]}),
      defineArrayMember({type: "object", name: "externalImage", title: "External image (URL)", fields: [defineField({name: "url", title: "Image URL", type: "url", validation: (r) => r.required().uri({scheme: ["http", "https"]})}), defineField({name: "alt", title: "Alt text", type: "string"}), defineField({name: "caption", type: "string"})], preview: {select: {title: "caption", subtitle: "url"}, prepare: ({title, subtitle}) => ({title: title || "External image", subtitle})}}),
    ]}),
    defineField({name: "faq", title: "Questions and answers (helps Google and AI assistants quote you)", type: "array", of: [
      defineArrayMember({type: "object", name: "qa", fields: [
        defineField({name: "q", title: "Question", type: "string"}),
        defineField({name: "a", title: "Answer", type: "text", rows: 3}),
      ], preview: {select: {title: "q"}}}),
    ]}),
  ],
  orderings: [{title: "Newest first", name: "new", by: [{field: "publishedAt", direction: "desc"}]}],
  preview: {select: {title: "title", subtitle: "category", media: "mainImage"}},
})

export const video = defineType({
  name: "video", title: "Video (Watch)", type: "document",
  fields: [
    defineField({name: "title", type: "string", validation: (r) => r.required()}),
    slug,
    defineField({name: "youtubeId", title: "YouTube video ID (the part after v= in the link)", type: "string"}),
    defineField({name: "videoUrl", title: "Or a direct video file link (.mp4)", type: "url"}),
    category,
    defineField({name: "description", type: "text", rows: 3}),
    defineField({name: "duration", title: "Length (for example 12:40)", type: "string"}),
    defineField({name: "publishedAt", type: "datetime", initialValue: () => new Date().toISOString()}),
  ],
  preview: {select: {title: "title", subtitle: "category"}},
})

export const job = defineType({
  name: "job", title: "Job", type: "document",
  fields: [
    defineField({name: "title", type: "string", validation: (r) => r.required()}),
    slug,
    defineField({name: "department", type: "string"}),
    defineField({name: "location", type: "string"}),
    defineField({name: "type", type: "string", options: {list: ["Full-time", "Part-time", "Contract"]}}),
    defineField({name: "salary", type: "string"}),
    defineField({name: "summary", type: "text", rows: 3}),
    defineField({name: "responsibilities", type: "array", of: [{type: "string"}]}),
    defineField({name: "requirements", type: "array", of: [{type: "string"}]}),
    defineField({name: "closesAt", title: "Applications close (needed for Google Jobs; the job disappears after this date)", type: "datetime"}),
    defineField({name: "applyUrl", title: "Apply link (leave empty to use your email)", type: "url"}),
  ],
  preview: {select: {title: "title", subtitle: "location"}},
})

// Created by the website (Cloudflare function), not by hand. Only "status" and "notes" can be edited.
export const subscriber = defineType({
  name: "subscriber", title: "Subscriber", type: "document",
  fields: [
    defineField({name: "email", type: "string", readOnly: true}),
    defineField({name: "status", type: "string", options: {list: [{title: "Subscribed", value: "subscribed"}, {title: "Unsubscribed", value: "unsubscribed"}], layout: "radio"}, initialValue: "subscribed"}),
    defineField({name: "subscribedAt", title: "Subscribed on", type: "datetime", readOnly: true}),
    defineField({name: "source", title: "Signed up on page", type: "string", readOnly: true}),
    defineField({name: "notes", type: "text", rows: 2}),
  ],
  orderings: [{title: "Newest first", name: "new", by: [{field: "subscribedAt", direction: "desc"}]}],
  preview: {
    select: {title: "email", date: "subscribedAt", status: "status"},
    prepare: ({title, date, status}) => ({title, subtitle: `${status === "unsubscribed" ? "Unsubscribed · " : ""}${date ? new Date(date).toLocaleString() : ""}`}),
  },
})

export const message = defineType({
  name: "message", title: "Contact message", type: "document",
  fields: [
    defineField({name: "name", type: "string", readOnly: true}),
    defineField({name: "email", type: "string", readOnly: true}),
    defineField({name: "topic", type: "string", readOnly: true}),
    defineField({name: "message", type: "text", rows: 6, readOnly: true}),
    defineField({name: "receivedAt", type: "datetime", readOnly: true}),
    defineField({name: "status", type: "string", options: {list: ["new", "read", "replied"], layout: "radio"}, initialValue: "new"}),
  ],
  orderings: [{title: "Newest first", name: "new", by: [{field: "receivedAt", direction: "desc"}]}],
  preview: {
    select: {title: "name", topic: "topic", date: "receivedAt", status: "status"},
    prepare: ({title, topic, date, status}) => ({title: title || "Message", subtitle: `${status === "new" ? "NEW · " : ""}${topic || ""} ${date ? new Date(date).toLocaleDateString() : ""}`}),
  },
})

export const schemaTypes = [post, author, video, job, subscriber, message]

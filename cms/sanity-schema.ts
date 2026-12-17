// Import into an owner-created Sanity Studio. No Studio account or paid plan is
// created by this file. Use a PRIVATE dataset and server-only read credentials.
const section = { name: "section", type: "object", fields: [{ name: "heading", type: "string" }, { name: "paragraphs", type: "array", of: [{ type: "text" }] }] };
const translation = (name: string, title: string) => ({ name, title, type: "object", fields: [{ name: "title", type: "string" }, { name: "description", type: "text" }, { name: "sections", type: "array", of: [section] }] });
export const articleSchema = {
  name: "article", title: "Bilingual article", type: "document",
  fields: [
    { name: "slug", type: "string", description: "Lowercase URL slug. Do not rename a published article without a redirect." },
    { name: "category", type: "string" }, { name: "author", type: "string" },
    { name: "image", type: "string", description: "Approved local /images/ path; remote images are not enabled." },
    translation("en", "English"), translation("ko", "Korean"),
    { name: "services", type: "array", of: [{ type: "string" }] },
    { name: "engineers", type: "array", of: [{ type: "string" }] },
    { name: "sources", type: "array", of: [{ type: "object", fields: [{ name: "title", type: "string" }, { name: "url", type: "url" }] }] },
    { name: "status", type: "string", options: { list: ["draft", "approved"] }, initialValue: "draft" },
    { name: "publishAt", type: "datetime" }, { name: "updatedAt", type: "datetime" },
    { name: "approvedAt", type: "datetime", readOnly: true },
    { name: "approvedBy", type: "string", readOnly: true },
    { name: "approvalDigest", type: "string", readOnly: true },
  ],
};

import {defineConfig} from "sanity"
import {structureTool} from "sanity/structure"
import {visionTool} from "@sanity/vision"
import {projectId, dataset} from "./project.js"
import {schemaTypes} from "./schemaTypes/index.js"
import {structure} from "./structure.js"

export default defineConfig({
  name: "default",
  title: "The Meridian",
  projectId,
  dataset,
  plugins: [structureTool({structure}), visionTool()],
  schema: {types: schemaTypes},
  document: {
    // Subscribers and messages come from the website, so hide them from the "Create" menu.
    newDocumentOptions: (prev, {creationContext}) =>
      creationContext.type === "global" ? prev.filter((t) => !["subscriber", "message"].includes(t.templateId)) : prev,
  },
})

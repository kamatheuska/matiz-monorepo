import { CollectionConfig } from "payload/types";

const Pages: CollectionConfig = {
  slug: "page",
  auth: {
    useAPIKey: true,
  },
  fields: [
    {
      name: "banner_text",
      type: "text",
    },
  ],
};

export default Pages;

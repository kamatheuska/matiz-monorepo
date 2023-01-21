import { CollectionConfig } from "payload/types";

const Artists: CollectionConfig = {
  slug: "artists",
  fields: [
    {
      name: "name",
      type: "text",
    },
  ],
};

export default Artists;

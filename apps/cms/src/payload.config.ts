import { buildConfig } from "payload/config";
import path from "path";
// import Examples from './collections/Examples';
import Users from "./collections/Users";
import Artists from "./artists/artist.config";
import Pages from "./collections/pages/page.config";

export default buildConfig({
  serverURL: "http://localhost:5001",
  admin: {
    user: Users.slug,
  },
  collections: [Users, Artists, Pages],
  globals: [],
  typescript: {
    outputFile: path.resolve(__dirname, "payload-types.ts"),
  },
  graphQL: {
    schemaOutputFile: path.resolve(__dirname, "generated-schema.graphql"),
  },
});

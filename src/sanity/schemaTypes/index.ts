import type { SchemaTypeDefinition } from "sanity";

import { collaboration } from "./collaboration";
import { project } from "./project";
import { service } from "./service";
import { siteSettings } from "./siteSettings";
import { teamMember } from "./teamMember";

export const schemaTypes: SchemaTypeDefinition[] = [
  project,
  service,
  teamMember,
  collaboration,
  siteSettings,
];

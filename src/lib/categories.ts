import { PROJECT_CATEGORIES, PROJECT_ROLES } from "@/sanity/schemaTypes/constants";
import type { ProjectCategory, ProjectRole } from "@/types/content";

export const categoryLabel = (value: ProjectCategory) =>
  PROJECT_CATEGORIES.find((c) => c.value === value)?.title ?? value;

export const roleLabel = (value: ProjectRole) =>
  PROJECT_ROLES.find((r) => r.value === value)?.title ?? value;

export { PROJECT_CATEGORIES };

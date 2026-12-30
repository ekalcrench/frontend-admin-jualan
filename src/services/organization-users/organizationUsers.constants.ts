import { OrganizationUserFilterPayload } from "@/types/organizationUser";

export const organizationUserKeys = {
  all: ["organization-users"] as const,

  lists: ["organization-users", "list"] as const,
  list: (params: OrganizationUserFilterPayload) =>
    ["organization-users", "list", params] as const,
};

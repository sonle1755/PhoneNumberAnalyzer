export const routePaths = {
  // PUBLIC ROUTE PATHS
  home: "/",
  login: "/auth/login",
  register: "/auth/register",

  // PRIVATE ROUTE PATHS
  admin: "/admin",

  // PATTERN TEMPLATE
  patternTemplates: "/admin/pattern-templates",
  patternTemplateCreate: "/admin/pattern-templates/new",
  patternTemplateEdit: "/admin/pattern-templates/:patternTemplateId",

  // GROUPS
  groupRoot: "/admin/pattern-templates/:patternTemplateId/groups",
  groupEdit: "/admin/pattern-templates/:patternTemplateId/groups/:groupId?",
  groupCreate:
    "/admin/pattern-templates/:patternTemplateId/groups/:parentId/new",

  // RULES
  ruleCreate:
    "/admin/pattern-templates/:patternTemplateId/groups/:groupId/rules/new",
  ruleEdit:
    "/admin/pattern-templates/:patternTemplateId/groups/:groupId/rules/:ruleId",
} as const;

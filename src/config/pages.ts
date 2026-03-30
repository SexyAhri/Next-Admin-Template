import { uiConfig } from "./ui";

export const pageContentConfig = {
  dashboard: {
    title: "Dashboard starter",
    subtitle:
      "Use this page as your first handoff zone: it already contains summary cards, setup guidance, and placeholder activity sections you can replace with real business data.",
    metricCards: [
      {
        title: "Open tasks",
        value: 18,
        suffix: "items",
        percent: 72,
        color: uiConfig.color.primary,
        icon: "tasks",
      },
      {
        title: "Sprint progress",
        value: 84,
        suffix: "%",
        percent: 84,
        color: uiConfig.color.info,
        icon: "progress",
      },
      {
        title: "Team capacity",
        value: 9,
        suffix: "people",
        percent: 66,
        color: uiConfig.color.success,
        icon: "team",
      },
      {
        title: "Automation score",
        value: 61,
        suffix: "%",
        percent: 61,
        color: uiConfig.color.accent,
        icon: "automation",
      },
    ],
    checklist: {
      title: "Template checklist",
      actionLabel: "Start customizing",
      actionMessage: "Replace this action with your project onboarding flow.",
      items: [
        "Rename the app and replace the brand copy.",
        "Swap demo metrics for real backend data.",
        "Add your route modules and permission rules.",
        "Wire forms and profile flows to your API.",
      ],
    },
    notes: {
      title: "Starter notes",
      items: [
        { label: "Routing", value: "Dashboard / Profile / Settings / CRUD Demo" },
        { label: "Auth mode", value: "Local demo service" },
        { label: "Theme", value: "Light and dark ready" },
        { label: "Scope", value: "Product-agnostic admin shell" },
      ],
    },
    quickActions: {
      title: "Common actions",
      subtitle:
        "These shortcuts show how to wire project setup tasks into reusable dashboard actions.",
      items: [
        {
          key: "brand",
          title: "Update branding",
          description: "Rename the app, tagline, and login copy from one config entry.",
          actionLabel: "Open site config",
          message: "Start in src/config/site.ts and adjust name, tagline, and auth copy.",
        },
        {
          key: "routes",
          title: "Adjust navigation",
          description: "Add routes, hide menu items, or attach role metadata for RBAC.",
          actionLabel: "Open navigation config",
          message:
            "Start in src/config/navigation.ts and update route titles, icons, and allowedRoles.",
        },
        {
          key: "pages",
          title: "Replace demo content",
          description: "Swap placeholder metrics and business text without touching page structure.",
          actionLabel: "Open page content config",
          message:
            "Start in src/config/pages.ts and replace the starter copy with your domain content.",
        },
        {
          key: "api",
          title: "Switch API mode",
          description: "Flip the template from local mock mode to your real backend endpoints.",
          actionLabel: "Check env setup",
          message:
            "Use .env.example to set NEXT_PUBLIC_TEMPLATE_API_MODE=remote and point the endpoint paths at your API.",
        },
      ],
    },
    activity: {
      title: "Recent template activity",
      items: [
        {
          title: "Navigation cleaned",
          description:
            "The project-specific monitor, database, and system modules were removed.",
          tag: "Done",
          time: "Today",
          color: "green",
        },
        {
          title: "Auth simplified",
          description:
            "Login is now local demo auth so the template runs without backend setup.",
          tag: "Ready",
          time: "Today",
          color: "blue",
        },
        {
          title: "Preferences persisted",
          description:
            "Theme and workspace settings are stored locally for realistic UX.",
          tag: "Live",
          time: "Yesterday",
          color: "gold",
        },
      ],
    },
    auditLog: {
      title: "Audit log",
      items: [
        {
          actor: "Avery Morgan",
          action: "published",
          target: "template configuration",
          time: "10 min ago",
          type: "Config",
        },
        {
          actor: "Jordan Lee",
          action: "updated",
          target: "workspace permissions",
          time: "32 min ago",
          type: "Access",
        },
        {
          actor: "Taylor Brooks",
          action: "reviewed",
          target: "starter CRUD flow",
          time: "1 hour ago",
          type: "Review",
        },
      ],
    },
    rollout: {
      title: "Rollout health",
      items: [
        { label: "Brand cleanup", value: 100 },
        { label: "Generic routing", value: 100 },
        { label: "Backend integration", value: 35 },
        { label: "Business page migration", value: 20 },
      ],
    },
  },
  profile: {
    title: "Profile",
    subtitle:
      "Update your personal information and keep the account area ready for your real identity APIs.",
    summaryTitle: "Account summary",
    tabs: {
      profile: "Profile",
      security: "Security",
    },
    detailHeader: {
      meta: {
        id: "User ID",
        email: "Email",
        created: "Created",
      },
    },
    recordMeta: {
      title: "Account profile",
      tags: ["Reusable template", "Ready for API"],
      items: [
        { label: "Area", value: "Workspace identity" },
        { label: "Storage", value: "Local persisted store" },
        { label: "Auth source", value: "Demo account or remote API" },
      ],
    },
    comments: {
      title: "Internal notes",
      items: [
        {
          author: "System",
          role: "Template helper",
          content:
            "This profile page is wired to shared services, so you can replace the mock handlers without rewriting the UI.",
          time: "Today",
          accent: "#1677ff",
        },
        {
          author: "Operations",
          role: "Starter note",
          content:
            "Avatar upload, profile update, and password change are now separated from the page into the profile service layer.",
          time: "Today",
          accent: "#13c2c2",
        },
      ],
    },
    labels: {
      userId: "User ID",
      email: "Email",
      created: "Created",
      displayName: "Display name",
      emailField: "Email",
      jobTitle: "Job title",
      currentPassword: "Current password",
      newPassword: "New password",
      confirmPassword: "Confirm password",
    },
    placeholders: {
      displayName: "Enter a display name.",
      email: "Enter an email address.",
      validEmail: "Enter a valid email address.",
      jobTitle: "Enter a job title.",
      currentPassword: "Enter the current password.",
      newPassword: "Enter a new password.",
      confirmPassword: "Confirm the new password.",
      passwordLength: "Use at least 6 characters.",
      passwordMismatch: "Passwords do not match.",
    },
    actions: {
      saveProfile: "Save profile",
      updatePassword: "Update password",
    },
    messages: {
      profileSaved: "Profile saved locally.",
      passwordFailed: "Password update failed.",
      passwordMocked: "Password flow is mocked. Replace it with your API.",
      passwordUpdated: "Password updated.",
      avatarTypeError: "Upload an image file.",
      avatarUpdated: "Avatar updated.",
    },
  },
  settings: {
    title: "Workspace preferences",
    subtitle:
      "These settings are stored locally so the template behaves like a real product before you connect your backend.",
    sections: {
      appearance: "Appearance",
      layout: "Layout",
      experience: "Experience",
    },
    labels: {
      themeMode: "Theme mode",
      language: "Language",
      density: "Component density",
      breadcrumb: "Show breadcrumb",
      footer: "Show footer",
      animations: "Page animations",
    },
    options: {
      themeMode: [
        { value: "light", label: "Light" },
        { value: "dark", label: "Dark" },
      ],
      language: [
        { value: "en-US", label: "English" },
        { value: "zh-CN", label: "Simplified Chinese" },
      ],
      density: [
        { value: "comfortable", label: "Comfortable" },
        { value: "compact", label: "Compact" },
      ],
    },
    actions: {
      saveChanges: "Save changes",
      resetDefaults: "Reset defaults",
    },
    messages: {
      saved: "Preferences saved.",
      reset: "Preferences reset.",
    },
  },
  crudDemo: {
    title: "CRUD demo",
    subtitle:
      "A concrete example of how to combine search, table state handling, and drawer forms with the shared template components.",
    createButtonText: "New member",
    search: {
      keywordLabel: "Keyword",
      keywordPlaceholder: "Search by name or email",
      statusLabel: "Status",
      statusPlaceholder: "All statuses",
      searchText: "Apply filters",
      resetText: "Reset",
    },
    toolbar: {
      viewLabel: "Preview state",
      refreshText: "Refresh",
      recordCountSuffix: "records",
      localOnlyLabel: "Local mock data only",
      remoteLabel: "Remote API mode",
    },
    filterSummary: {
      title: "Active filters",
      clearText: "Clear all",
      emptyTitle: "No members match the current filters",
      emptyDescription:
        "Broaden the keyword or clear the status filter to see the existing mock records again.",
    },
    selection: {
      title: "Selected members",
      singular: "member selected",
      plural: "members selected",
      clearText: "Clear selection",
      enableText: "Enable",
      disableText: "Disable",
      exportText: "Export ids",
    },
    states: {
      ready: { label: "Ready" },
      loading: {
        label: "Loading",
        title: "Loading members",
        description: "Pretend this list is waiting for an API response.",
      },
      empty: {
        label: "Empty",
        title: "No members yet",
        description: "Create a first record or reconnect the page to data.",
      },
      error: {
        label: "Error",
        title: "Failed to load members",
        description: "Use the retry action to recover from a temporary failure.",
      },
      retryText: "Retry",
    },
    columns: {
      name: "Name",
      role: "Role",
      team: "Team",
      status: "Status",
      lastActive: "Last active",
      enabled: "Enabled",
      actions: "Actions",
    },
    drawer: {
      createTitle: "Create member",
      editTitle: "Edit member",
      submitCreate: "Create member",
      submitEdit: "Save changes",
      fields: {
        name: "Name",
        email: "Email",
        role: "Role",
        team: "Team",
        status: "Status",
        enabled: "Enabled",
      },
      placeholders: {
        name: "Enter a name.",
        email: "Enter an email address.",
        validEmail: "Enter a valid email address.",
        role: "Select a role.",
        team: "Enter a team name.",
        status: "Select a status.",
      },
    },
    actions: {
      edit: "Edit",
      remove: "Remove",
      cancel: "Cancel",
    },
    messages: {
      created: "Member created.",
      updated: "Member updated.",
      removed: "Member removed.",
      refreshed: "Simulated refresh complete.",
      requestFailed: "Request failed. Check your API configuration.",
      bulkEnabled: "Selected members enabled.",
      bulkDisabled: "Selected members disabled.",
      exported: "Selected member ids copied to a message preview.",
      removeDescription: "This demo only updates local mock data inside the template.",
      lastActiveCreated: "Just now",
      lastActiveUpdated: "Just updated",
    },
  },
} as const;

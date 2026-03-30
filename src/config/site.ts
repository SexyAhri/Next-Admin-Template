export const siteConfig = {
  name: "Admin Template",
  description: "Reusable Next.js and Ant Design admin dashboard starter.",
  tagline: "Clean reusable dashboard starter",
  workspaceLabel: "Workspace",
  defaultRoute: "/dashboard",
  footerLabel: "Ready for your next project.",
  auth: {
    signInTitle: "Sign in",
    helperText:
      "Demo auth is local-only in template mode. Replace it with your real backend when you wire the project up.",
    mobileIntro:
      "Start from a focused admin shell with demo auth, a reusable dashboard, and persisted workspace preferences.",
    hero: {
      eyebrow: "Reusable dashboard starter for internal tools",
      headline: "Ship the shell first, customize the product second.",
      description:
        "This cleaned template keeps the login flow, dashboard frame, profile page, and settings page, so you can start from a focused admin foundation instead of a product-specific demo.",
    },
    featureTags: [
      "Next.js App Router",
      "Ant Design 6",
      "Persisted preferences",
    ],
    featureCards: [
      {
        title: "Quick start",
        description:
          "Rename the brand, replace demo data, and connect your APIs.",
      },
      {
        title: "Theme ready",
        description: "Light and dark themes are included out of the box.",
      },
      {
        title: "Focused scope",
        description:
          "No leftover server monitoring or database management modules.",
      },
    ],
    form: {
      usernameLabel: "Username",
      usernamePlaceholder: "admin",
      usernameRequired: "Enter a username.",
      passwordLabel: "Password",
      passwordPlaceholder: "admin123",
      passwordRequired: "Enter a password.",
      rememberLabel: "Remember this browser",
      forgotPasswordLabel: "Forgot password?",
      submitText: "Enter workspace",
      submittingText: "Signing in...",
      demoAccountsTitle: "Demo accounts",
    },
    messages: {
      invalidCredentials: "Use one of the demo accounts listed below.",
      requestFailed: "Sign in failed. Check your API configuration.",
      welcomeBack: "Welcome back.",
      signOutTitle: "Sign out",
      signOutDescription: "Leave the current workspace session?",
      signOutConfirmText: "Sign out",
      signOutCancelText: "Cancel",
      signedOut: "Signed out",
    },
  },
} as const;

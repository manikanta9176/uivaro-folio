export const pages = [
  {path:"/components", title:"Component reference", description:"Explore the editable components in this edition.", group:"public"},
  {
    path: "/auth/sign-in",
    title: "Welcome back",
    description: "Sign in to your account.",
    group: "auth",
  },
  {
    path: "/auth/sign-up",
    title: "Make yourself at home",
    description: "Create an account and choose your starting point.",
    group: "auth",
  },
  {
    path: "/auth/forgot-password",
    title: "Find your way back",
    description: "Request a secure password reset link.",
    group: "auth",
  },
  {
    path: "/auth/reset-password",
    title: "A fresh start",
    description: "Choose a new password for your account.",
    group: "auth",
  },
  {
    path: "/auth/verify-email",
    title: "Verify your email",
    description: "Confirm the email address for your account.",
    group: "auth",
  },
  {
    path: "/auth/two-factor",
    title: "One more check",
    description:
      "Complete your sign-in with an authenticator or recovery code.",
    group: "auth",
  },
  {
    path: "/account/profile",
    title: "Your profile",
    description: "The details that make this account yours.",
    group: "account",
  },
  {
    path: "/account/security",
    title: "Sign-in & security",
    description: "Manage your password and two-factor authentication.",
    group: "account",
  },
  {
    path: "/account/sessions",
    title: "Your sessions",
    description: "Review where you are signed in.",
    group: "account",
  },
  {
    path: "/account/notifications",
    title: "Notifications",
    description: "Choose the updates you want to receive.",
    group: "account",
  },
  {
    path: "/account/billing",
    title: "Plan & billing",
    description: "Review your plan, invoices and billing details.",
    group: "account",
  },
  {
    path: "/account/data",
    title: "Your data",
    description: "Export your profile or manage your account data.",
    group: "account",
  },
  {
    path: "/legal/privacy",
    title: "Privacy",
    description: "How this public template demo handles information.",
    group: "legal",
  },
  {
    path: "/legal/terms",
    title: "Terms of use",
    description: "Terms for exploring and using this template.",
    group: "legal",
  },
  {
    path: "/legal/cookies",
    title: "Cookies & storage",
    description: "Understand and manage browser storage.",
    group: "legal",
  },
  {
    path: "/legal/acceptable-use",
    title: "Acceptable use",
    description: "Keep this shared demo useful for everyone.",
    group: "legal",
  },
  {
    path: "/security",
    title: "Built with care",
    description:
      "Security boundaries, responsible reporting and account controls.",
    group: "public",
  },
  {
    path: "/help",
    title: "A little guidance",
    description: "Find answers, shortcuts and a way to get help.",
    group: "public",
  },
  {
    path: "/docs",
    title: "Make it yours",
    description: "Set up the template, connect your services and launch.",
    group: "public",
  },
  {
    path: "/status",
    title: "Service status",
    description: "Availability information and where to check for incidents.",
    group: "public",
  },
  {
    path: "/404",
    title: "A little off the path",
    description: "This page could not be found.",
    group: "error",
  },
  {
    path: "/about",
    title: "About",
    description: "Somewhere worth slowing down. Explore this about view.",
    group: "business",
  },
  {
    path: "/contact",
    title: "Contact",
    description: "Somewhere worth slowing down. Explore this contact view.",
    group: "business",
  },
  {
    path: "/journal",
    title: "Journal",
    description: "Somewhere worth slowing down. Explore this journal view.",
    group: "business",
  },
  {
    path: "/work",
    title: "Work",
    description: "Somewhere worth slowing down. Explore this work view.",
    group: "business",
  },
  {
    path: "/work/stillwater",
    title: "Stillwater",
    description: "Somewhere worth slowing down. Explore this work view.",
    group: "business",
  },
  {
    path: "/work/higher",
    title: "Higher",
    description: "Somewhere worth slowing down. Explore this work view.",
    group: "business",
  },
  {
    path: "/work/quiet",
    title: "Quiet",
    description: "Somewhere worth slowing down. Explore this work view.",
    group: "business",
  },
  {
    path: "/work/elsewhere",
    title: "Elsewhere",
    description: "Somewhere worth slowing down. Explore this work view.",
    group: "business",
  },
] as const;
export function pageInfo(path: string) {
  return pages.find((p) => p.path === path);
}
export const publicPages = pages.filter((p) =>
  ["legal", "public"].includes(p.group),
);

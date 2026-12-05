export const appNames = ["saucedemo", "todomvc", "restful-booker"];

export const sauceDemoRoles = [
  "standard_user",
  "locked_out_user",
  "problem_user",
  "performance_glitch_user",
];

const sauceDemoUsernames = {
  standard_user: "standard_user",
  locked_out_user: "locked_out_user",
  problem_user: "problem_user",
  performance_glitch_user: "performance_glitch_user",
};

export const apps = {
  saucedemo: {
    baseURL:
      process.env.SAUCEDEMO_BASE_URL ??
      process.env.BASE_URL ??
      "https://www.saucedemo.com",
    roles: sauceDemoRoles,
    tags: ["@smoke", "@regression"],
  },
  todomvc: {
    baseURL:
      process.env.TODOMVC_BASE_URL ?? "https://demo.playwright.dev/todomvc/",
    roles: [],
    tags: ["@smoke", "@regression"],
  },
  "restful-booker": {
    baseURL:
      process.env.RESTFUL_BOOKER_BASE_URL ??
      "https://restful-booker.herokuapp.com",
    roles: ["api-admin"],
    tags: ["@regression"],
  },
};

export function getSauceDemoCredentials(role) {
  const usernameEnvironmentVariables = {
    standard_user: "SAUCEDEMO_STANDARD_USER",
    locked_out_user: "SAUCEDEMO_LOCKED_OUT_USER",
    problem_user: "SAUCEDEMO_PROBLEM_USER",
    performance_glitch_user: "SAUCEDEMO_PERFORMANCE_GLITCH_USER",
  };
  const usernameEnvironmentVariable = usernameEnvironmentVariables[role];
  const defaultUsername = sauceDemoUsernames[role];

  if (!usernameEnvironmentVariable || !defaultUsername) {
    throw new Error(`Unknown Sauce Demo role "${role}".`);
  }

  return {
    username: process.env[usernameEnvironmentVariable] || defaultUsername,
    password: process.env.SAUCEDEMO_PASSWORD || "secret_sauce",
  };
}

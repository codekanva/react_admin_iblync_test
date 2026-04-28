const routes = [
  {
    layout: "AuthLayout",
    path: "/auth",
    isSecure: false,
    childrens: [
      {
        screen: "Login",
        childPath: "/login",
        title: "Login",
      },
      {
        screen: "ForgotPassword",
        childPath: "/forgot-password",
        title: "Forgot Password",
        description:
          "Please share the registered email ID to share the reset password link",
      },
      {
        screen: "VerifyOtp",
        childPath: "/verify-otp",
        title: "Verify Otp",
        description:
          "",
      },
      {
        screen: "PasswordReset",
        childPath: "/password-reset",
        title: "Password Reset",
        description: "Provide your new password to login seamlessly  ",
      },
    ],
  },
  {
    layout: "MainLayout",
    path: "/main",
    isSecure: false,
    childrens: [
      {
        screen: "Dashboard",
        childPath: "/dashboard",
        permissionKey: "Dashboard",
      },
      {
        screen: "UserManagement",
        childPath: "/user-management",
        permissionKey: "UserManagement",
      },
      {
        screen: "DataSource",
        childPath: "/data-source",
        permissionKey: "DataSource",
      },
      {
        screen: "Replications",
        childPath: "/replication",
        permissionKey: "Replications",
      },
      {
        screen: "Reports",
        childPath: "/reports",
        permissionKey: "Reports",
      },
      {
        screen: "Settings",
        childPath: "/settings",
        permissionKey: "Settings",
      },
      {
        screen: "HelpAndSupport",
        childPath: "/help-support",
        permissionKey: "HelpAndSupport",
      },
      {
        screen: "HelpAndSupportView",
        childPath: "/help-support-view",
        permissionKey: "HelpAndSupportView",
      },
      {
        screen: "Notifications",
        childPath: "/notifications",
        permissionKey: "Notifications",
      },
      {
        screen: "Profile",
        childPath: "/profile",
        permissionKey: "Profile",
      },
      {
        screen: "CreateReplication",
        childPath: "/create-replication",
        permissionKey: "CreateReplication",
      },
      {
        screen: "MapTablesForReplication",
        childPath: "/map-tables-replication",
        permissionKey: "MapTablesForReplication",
      },
      {
        screen: "ErrorReplications",
        childPath: "/error-replication",
        permissionKey: "ErrorReplications",
      },
    ],
  },
  {
    init: "/auth/login",
    path: "/",
  },
  {
    init: "/",
    path: "/auth",
  },
  {
    init: "/main/dashboard",
    path: "/main",
  },
  {
    component: "Page404",
    path: "*",
  },
  {
    component: "NoPermission",
    path: "/no-permission",
  },
];

export default routes;

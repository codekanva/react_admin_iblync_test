const Endpoints = {
    LOGIN: '/auth/login',
    FORGOT_PASSWORD: '/auth/forgot-password',
    VERIFY_OTP: '/auth/verify-otp',
    PASSWORD_RESET: '/auth/reset-password',
    HELP_AND_SUPPORT_BY_MODULE: '/support/getAll?module=',
    UPDATE_NOTIFICATION: '/profile/update-notification?status=',
    VIEW_PROFILE: '/profile/view-profile',
    DELETE_ACCOUNT: '/profile/delete-account',
    GET_ALL_USER: '/user/getAll',
    USER: '/user/',
    GET_ALL_DATASOURCE: '/datasource/getAll',
    DATASOURCE: '/datasource/',
    CREATE: 'create',
    CHANGE_PASSWORD: '/profile/change-password',

    GET_DATASOURCE_REPLICATION: "get-datasource-replication",

    REPLICATION: '/replication/',

    MAPPING_TABLE: "mapping-table",
    DATASOURCE_WITH_SCHEMA: '/datasource/get-dt-schema/',
    GET_SCHEME_FROM_DETAILS: '/datasource/get-schemas',

    GET_ALL: 'getAll',

    SOURCE_DATA: "/replication/source-data",
    DESTINATION_DATA: "/replication/destination-data",

    DASHBOARD_REPLICATION: "/dashboard/getAllReplications",
    DASHBOARD_INCOMING_OUTGOING: "/dashboard/getIncomingOutgoing",
    DASHBOARD_OS_METRICS: "/dashboard/getOSMetrics"
}


const APIMethods = {
    POST: 'POST',
    GET: 'GET',
    PUT: 'PUT',
    DELETE: 'DELETE',
    PATCH: 'PATCH',
}

const Services = {
    Endpoints,
    APIMethods
}

export default Services;
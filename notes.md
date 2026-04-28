Roles:

1. Admin
2. User

Module:

1. Dashboard
2. User Management
3. Data Source
4. Replications
5. Reports

Role Permission:

{
"roleId": 2,
"modulePermissions": [
{
"moduleId": 1,
"canCreate": true,
"canRead": true,
"canUpdate": false,
"canDelete": false
},
{
"moduleId": 2,
"canCreate": true,
"canRead": true,
"canUpdate": false,
"canDelete": false
},
{
"moduleId": 3,
"canCreate": true,
"canRead": true,
"canUpdate": false,
"canDelete": false
},
{
"moduleId": 4,
"canCreate": true,
"canRead": true,
"canUpdate": false,
"canDelete": false
},
{
"moduleId": 5,
"canCreate": true,
"canRead": true,
"canUpdate": false,
"canDelete": false
}
]
}

Admin user creation User:

Use Token as Bearer Admin

{
"blyncReplication": {
"replicationName": "Assadasd",
"destDtId": { "id": 2 },
"srcDtId": {
"id": 1,
"datasourceName": "TestMysql",
"databaseType": "mySql",
"databaseName": "test_db",
"hostName": "98.85.150.57",
"userName": "mysql_user",
"password": "admin123",
"port": 3306,
"bucketName": null,
"url": null,
"clientId": null,
"clientSecret": null,
"maxRetries": null,
"headers": null,
"accessId": null,
"accessKey": null,
"bucket": null,
"region": null,
"description": "",
"hasSSL": false,
"status": true,
"isDeleted": false,
"createdAt": "2025-12-28T10:29:06.16",
"updatedAt": "2025-12-29T07:52:01.586"
},
"topicToCollections": "Assadasd_TestMysql.usersjhbgvkh=test,",
"sourceSchema": "",
"droppedTable": ["usersjhbgvkh"],
"sqlToSqlMode": true,
"tableIncludeList": "usersjhbgvkh"
},
"topicToCollections": "Assadasd_TestMysql.usersjhbgvkh=test,",
"documentType": "DOCUMENT",
"replicationName": "Assadasd",
"destDtId": { "id": 2 },
"srcDtId": {
"id": 1,
"datasourceName": "TestMysql",
"databaseType": "mySql",
"databaseName": "test_db",
"hostName": "98.85.150.57",
"userName": "mysql_user",
"password": "admin123",
"port": 3306,
"bucketName": null,
"url": null,
"clientId": null,
"clientSecret": null,
"maxRetries": null,
"headers": null,
"accessId": null,
"accessKey": null,
"bucket": null,
"region": null,
"description": "",
"hasSSL": false,
"status": true,
"isDeleted": false,
"createdAt": "2025-12-28T10:29:06.16",
"updatedAt": "2025-12-29T07:52:01.586"
},
"sourceSchema": "",
"droppedTable": ["usersjhbgvkh"],
"sqlToSqlMode": true,
"tableIncludeList": "usersjhbgvkh"
}

{
"blyncReplication": {
"replicationName": "asdasd",
"destDtId": { "id": 2 },
"srcDtId": {
"id": 1,
"datasourceName": "TestMysql",
"databaseType": "mySql",
"databaseName": "test_db",
"hostName": "98.85.150.57",
"userName": "mysql_user",
"password": "admin123",
"port": 3306,
"bucketName": null,
"url": null,
"clientId": null,
"clientSecret": null,
"maxRetries": null,
"headers": null,
"accessId": null,
"accessKey": null,
"bucket": null,
"region": null,
"description": "",
"hasSSL": false,
"status": true,
"isDeleted": false,
"createdAt": "2025-12-28T10:29:06.16",
"updatedAt": "2025-12-29T07:52:01.586"
},
"topicToCollections": "asdasd_TestMysql.users=test,",
"sourceSchema": "",
"droppedTable": ["users"],
"sqlToSqlMode": true,
"tableIncludeList": "users"
},
"topicToCollections": "asdasd_TestMysql.users=test,",
"documentType": "DOCUMENT",
"replicationName": "asdasd",
"destDtId": { "id": 2 },
"srcDtId": {
"id": 1,
"datasourceName": "TestMysql",
"databaseType": "mySql",
"databaseName": "test_db",
"hostName": "98.85.150.57",
"userName": "mysql_user",
"password": "admin123",
"port": 3306,
"bucketName": null,
"url": null,
"clientId": null,
"clientSecret": null,
"maxRetries": null,
"headers": null,
"accessId": null,
"accessKey": null,
"bucket": null,
"region": null,
"description": "",
"hasSSL": false,
"status": true,
"isDeleted": false,
"createdAt": "2025-12-28T10:29:06.16",
"updatedAt": "2025-12-29T07:52:01.586"
},
"sourceSchema": "",
"droppedTable": ["users"],
"sqlToSqlMode": true,
"tableIncludeList": "users",

//new queues:
"bigQueryProject": "iblync-bigquery",
"bigQueryDataset": "iblync"
}

{
"name": "asdasd",
"config": {
"name": "asdasd",
"connector.class": "com.iblync.kafka.connect.bigquery.BigQuerySinkConnector",
"topics": "asdasd_TestMysql.users",
"bigquery.project": "iblync-bigquery",
"bigquery.dataset": "iblync",
"bigquery.topic.to.dataset":"users=iblync,orders=iblync",
"bigquery.topic.to.table": "users=users,orders=orders",
// "bigquery.topic.to.pk":"users=id,orders=order_id",
"bigquery.keyfile": {Bigquery KEY IN STRING FORMAT},
"schema.enable": false
}
}

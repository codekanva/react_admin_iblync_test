import { Checkbox } from "antd";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from 'uuid';
import Assets from "../../assets";
import CustomController from "../../components/customController";
import FormInput from "../../components/formInput";
import HeaderInput from "../../components/headerInput";
import JsonUpload from "../../components/jsonUpload";
import PrimaryButton from "../../components/primaryButton";
import SecondaryButton from "../../components/secondaryButton";
import Select from "../../components/select";
import { createDataSourceData, getDataSourceByIdWithSchema, getSchemaFromDetails } from "../../redux/reducers/dataSourceSlice";
import { fetchMappingTables, getAllDataSourceDropDown, saveTabs } from "../../redux/reducers/replicationSlice";
import { showToast } from "../../utils";
import Strings from "../../utils/strings";
import "./styles.scss";

const CreateReplication = () => {

  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    setValue,
    clearErrors,
    getValues,
    reset
  } = useForm({ mode: "onBlur" });

  const dispatch = useDispatch()

  const [selectedSourceDataSource, setSelectedSourceDataSource] = useState(null);

  const [selectedSrcDbType, setSelectedSrcDbType] = useState(null);

  const [selectedDestDataSource, setSelectedDestDataSource] = useState(null);

  const [selectedDestDbType, setSelectedDestDbType] = useState(null);

  const sourceDbTypes = [
    {
      label: 'Sql Server',
      value: 'sqlServer',
      icon: Strings.DATABASE_TYPE.sqlServer
    },
    {
      label: 'Oracle',
      value: 'oracle',
      icon: Strings.DATABASE_TYPE.oracle
    },
    {
      label: 'Postgres',
      value: 'postgres',
      icon: Strings.DATABASE_TYPE.postgres
    },
    {
      label: 'MySql',
      value: 'mySql',
      icon: Strings.DATABASE_TYPE.mySql
    },
    {
      label: 'Couchbase',
      value: 'couchbase',
      icon: Strings.DATABASE_TYPE.couchbase
    },
    {
      label: 'IBM DB2',
      value: 'db2',
      icon: Strings.DATABASE_TYPE.db2
    },
    {
      label: 'Hadoop (HDFS)',
      value: 'hadoop',
      icon: Strings.DATABASE_TYPE.hadoop
    },
    {
      label: 'Google Big Query',
      value: 'bigQuery',
      icon: Strings.DATABASE_TYPE.bigQuery
    },
    {
      label: 'Mongo DB',
      value: 'mongoDb',
      icon: Strings.DATABASE_TYPE.mongoDb
    },
  ];

  const destinationDbTypes = [
    {
      label: 'Sql Server',
      value: 'sqlServer',
      icon: Strings.DATABASE_TYPE.sqlServer
    },
    {
      label: 'Oracle',
      value: 'oracle',
      icon: Strings.DATABASE_TYPE.oracle
    },
    {
      label: 'Postgres',
      value: 'postgres',
      icon: Strings.DATABASE_TYPE.postgres
    },
    {
      label: 'MySql',
      value: 'mySql',
      icon: Strings.DATABASE_TYPE.mySql
    },
    {
      label: 'Couchbase',
      value: 'couchbase',
      icon: Strings.DATABASE_TYPE.couchbase
    },
    {
      label: 'Amazon S3',
      value: 'amazonS3',
      icon: Strings.DATABASE_TYPE.amazonS3
    },
    {
      label: 'Rest Api',
      value: 'restApi',
      icon: Strings.DATABASE_TYPE.restApi
    },
    {
      label: 'IBM DB2',
      value: 'db2',
      icon: Strings.DATABASE_TYPE.db2
    },
    {
      label: 'Hadoop (HDFS)',
      value: 'hadoop',
      icon: Strings.DATABASE_TYPE.hadoop
    },
    {
      label: 'Google Big Query',
      value: 'bigQuery',
      icon: Strings.DATABASE_TYPE.bigQuery
    },
    {
      label: 'Mongo DB',
      value: 'mongoDb',
      icon: Strings.DATABASE_TYPE.mongoDb
    },
  ];

  const amazonS3Option = [
    {
      label: 'JSON',
      value: 'json'
    },
    {
      label: 'CSV',
      value: 'csv'
    }
  ]

  const enableDestFields = selectedDestDataSource?.value === 'addNew';

  const enableSrcFields = selectedSourceDataSource?.value === 'addNew';

  const [sourceDataSource, setSourceDataSource] = useState([]);
  const [destinationDataSource, setDestinationDataSource] = useState([]);

  const [srcSchemaList, setSrcSchemaList] = useState([]);
  const [srcSelectedSchema, setSrcSelectedSchema] = useState(null);
  const [destSchemaList, setDestSchemaList] = useState([]);
  const [destSelectedSchema, setDestSelectedSchema] = useState(null);
  const [fileCompressionType1, setFileCompressionType1] = useState(null);

  const [srcHasSSL, setSrcHasSSL] = useState(false);
  const [destHasSSL, setDestHasSSL] = useState(false);

  const [srcServiceAccount, setSrcServiceAccount] = useState(null);
  const [destServiceAccount, setDestServiceAccount] = useState(null);

  const [srcSelectedExtension, setSrcSelectedExtension] = useState(null);
  const [destSelectedExtension, setDestSelectedExtension] = useState(null);

  const location = useLocation();

  useEffect(() => {
    fetchDatasourceDropDown();

    console.log(location?.state, 'location?.state?.formData');


    if (location?.state?.formData) {
      reset(location?.state?.formData)
    }
  }, []);

  const fetchDatasourceDropDown = () => {
    getAllDataSourceDropDown().then(res => {
      let array = res && Array.isArray(res) ? [...res] : [];

      let sourceDatasources = array.filter(it => it.icon !== "restApi" && it.icon !== "amazonS3");

      sourceDatasources = sourceDatasources.map(it => {
        return {
          ...it,
          icon: Strings.DATABASE_TYPE[it?.icon]
        }
      });

      let items = array.map(it => {
        return {
          ...it,
          icon: Strings.DATABASE_TYPE[it?.icon]
        }
      });


      items.push({
        label: 'Add New',
        value: 'addNew',
      });
      sourceDatasources.push({
        label: 'Add New',
        value: 'addNew',
      });


      console.log(sourceDatasources, 'sourceDatasources');


      setSourceDataSource(sourceDatasources);
      setDestinationDataSource(items);

    }).catch(_err => { })
  }

  const fetchDatasourceById = (id, type) => {
    getDataSourceByIdWithSchema(id).then(res => {

      const {
        bucketName,
        databaseName,
        databaseType,
        dbSchema,
        hostName,
        password,
        userName,
        datasourceName,
        port,
        url,
        clientId,
        clientSecret,
        maxRetries,
        accessId,
        accessKey,
        region,
        bucket,
        hasSSL,
      } = res?.dataSources;

      if (type === "source") {
        const item = sourceDbTypes.filter(it => it.value === databaseType)[0] ?? null;
        setSelectedSrcDbType(item);
        setValue("srcDbType", databaseType);
        setValue("srcDatabaseName", databaseName);
        setValue("srcSchema", dbSchema);
        setValue("srcBucketName", bucketName);
        setValue("srcHostName", hostName);
        setValue("srcPortNumber", port);
        setValue("srcUserName", userName);
        setValue("srcPassword", password);
        setValue("srcDatasourceId", id);
        setValue("srcDataSourceName", datasourceName);
        setValue("srcUrl", url);
        setValue("srcExtension", null);
        setSrcSelectedExtension(null)

        if (res?.dataSources?.serviceAccount) {
          setValue("srcServiceAccount", res?.dataSources?.serviceAccount)
          setSrcServiceAccount(JSON.parse(res?.dataSources?.serviceAccount))
        }


        setSrcSchemaList(res?.schema ?? []);
        setSrcHasSSL(hasSSL)


      } else {
        const item = destinationDbTypes.filter(it => it.value === databaseType)[0] ?? null
        setSelectedDestDbType(item);
        setValue("destDbType", item?.value);
        setValue("destDatabaseName", databaseName);
        setValue("destSchema", dbSchema);
        setValue("destBucketName", bucketName);
        setValue("destHostName", hostName);
        setValue("destPortNumber", port);
        setValue("destUserName", userName);
        setValue("destPassword", password);
        setValue("destDatasourceId", id);
        setValue("destDataSourceName", datasourceName);
        setValue("destMaxRetries", maxRetries);
        setValue("destClientId", clientId);
        setValue("destClientSecret", clientSecret);
        setValue("destUrl", url);
        setValue("destAccessId", accessId);
        setValue("destAccessKey", accessKey);
        setValue("destBucket", bucket);
        setValue("destRegion", region);
        setValue("destExtension", null);
        setDestSelectedExtension(null)
        setDestSchemaList(res?.schema ?? [])
        setDestHasSSL(hasSSL)

        if (res?.dataSources?.serviceAccount) {
          setValue("destServiceAccount", res?.dataSources?.serviceAccount)
          setDestServiceAccount(JSON.parse(res?.dataSources?.serviceAccount))
        }

      }

    }).catch(_err => { })
  }

  const clearFields = (type) => {
    clearErrors()
    if (type === 'source') {
      setSelectedSrcDbType(null);
      setValue("srcDataSource", null);
      setValue("srcDbType", null);
      setValue("srcDatabaseName", null);
      setValue("srcSchema", null);
      setValue("srcBucketName", null);
      setValue("srcHostName", null);
      setValue("srcPortNumber", null);
      setValue("srcUserName", null);
      setValue("srcPassword", null);
      setValue("srcDatasourceId", null);
      setValue("srcDataSourceName", null);
      setValue("srcServiceAccount", null)
      setValue("srcUrl", null)
      setValue("srcExtension", null);
      setSrcSelectedExtension(null)
      setSrcServiceAccount(null)
      setSrcHasSSL(false)
      setSrcSchemaList([])
    } else {
      setSelectedDestDbType(null)
      setValue("destDbType", null);
      setValue("destDatabaseName", null);
      setValue("destSchema", null);
      setValue("destBucketName", null);
      setValue("destHostName", null);
      setValue("destPortNumber", null);
      setValue("destUserName", null);
      setValue("destPassword", null);
      setValue("destDatasourceId", null);
      setValue("destDataSourceName", null);
      setValue("destMaxRetries", null);
      setValue("destClientId", null);
      setValue("destClientSecret", null);
      setValue("destAccessId", null);
      setValue("destAccessKey", null);
      setValue("destBucket", null);
      setValue("destRegion", null);
      setValue("destUrl", null);
      setDestHasSSL(false)
      setValue("destServiceAccount", null)
      setValue("destUrl", null)
      setDestServiceAccount(null)
      setValue("destExtension", null);
      setDestSelectedExtension(null)
      setDestSchemaList([])
    }
  }

  const getSchemaListByDetails = (type) => {

    let data = getDataSourceRequestData(type);

    if (data != null) {
      getSchemaFromDetails(data).then(res => {
        clearErrors()
        if (type === "source") {
          setSrcSchemaList(res)
        } else {
          setDestSchemaList(res)
        }
      }).catch(_err => { })
    }

  }


  const getDataSourceRequestData = (type) => {
    let data = null;

    const {
      srcDbType, srcHostName, srcPortNumber,
      srcUserName, srcPassword, destDbType, destHostName,
      destPortNumber, destUserName, destPassword, srcDatabaseName,
      srcBucketName, srcDataSourceName, destDataSourceName, destBucketName, destDatabaseName,
      destUrl, destClientId, destClientSecret, destMaxRetries, destHeaders,
      destBucket, destAccessId, destAccessKey, destRegion, srcUrl, destExtension, srcExtension
    } = getValues();

    if (type === "source") {
      const isRestOrS3 = srcDbType === "restApi" || srcDbType === "amazonS3";
      const isBigQuery = srcDbType === "bigQuery";
      const isCouchbase = srcDbType === "couchbase";
      const isHadoop = srcDbType === "hadoop";

      if (isBigQuery && !srcServiceAccount) {
        showToast("Service Account is required", "error");
        return null;
      }

      if ((isCouchbase || srcDbType === "amazonS3") && !srcBucketName) {
        showToast("Bucket name is required", "error");
        return null;
      }

      if (!isRestOrS3 && !isBigQuery && !isHadoop && !srcDatabaseName) {
        showToast("Database name is required", "error");
        return null;
      }

      if (!isBigQuery && !isHadoop && !srcPortNumber) {
        showToast("Port number is required", "error");
        return null
      }

      data = {
        datasourceName: srcDataSourceName,
        databaseType: srcDbType,
        databaseName: srcDatabaseName,
        hostName: srcHostName,
        userName: srcUserName,
        password: srcPassword,
        port: srcPortNumber,
        bucketName: srcBucketName,
        hasSSL: srcHasSSL,
        serviceAccount: srcServiceAccount ? typeof srcServiceAccount === 'string' ? srcServiceAccount : JSON.stringify(srcServiceAccount ?? "") : "",
        url: srcUrl,
        extension: srcExtension
      }
    } else {
      const isRestOrS3 = destDbType === "restApi" || destDbType === "amazonS3";
      const isBigQuery = destDbType === "bigQuery";
      const isCouchbase = destDbType === "couchbase";
      const isHadoop = destDbType === "hadoop";

      if (isBigQuery && !destServiceAccount) {
        showToast("Service Account is required", "error");
        return null;
      }

      if ((isCouchbase || destDbType === "amazonS3") && !destBucketName) {
        showToast("Bucket name is required", "error");
        return null;
      }

      if (!isRestOrS3 && !isBigQuery && !isHadoop && !destDatabaseName) {
        showToast("Database name is required", "error");
        return null;
      }
      data = {
        datasourceName: destDataSourceName,
        databaseType: destDbType,
        databaseName: destDatabaseName,
        hostName: destHostName,
        userName: destUserName,
        password: destPassword,
        port: destPortNumber,
        bucketName: destBucketName,
        url: destUrl,
        clientId: destClientId,
        clientSecret: destClientSecret,
        maxRetries: destMaxRetries,
        headers: destHeaders,
        bucket: destBucket,
        accessId: destAccessId,
        accessKey: destAccessKey,
        region: destRegion,
        hasSSL: destHasSSL,
        serviceAccount: destServiceAccount ? typeof destServiceAccount === 'string' ? destServiceAccount : JSON.stringify(destServiceAccount) : "",
        extension: destExtension
      }
    }

    return data;
  }

  const onSubmit = async (data) => {
    let srcDTId = null;

    let destDTId = null;

    const {
      srcDatasourceId,
      destDataSourceId
    } = getValues();

    if (enableSrcFields && (srcDatasourceId === null || srcDatasourceId === undefined)) {
      let request = getDataSourceRequestData("source");
      if (request != null) {
        srcDTId = await createDataSource(request);

        if (srcDTId === null) {
          return
        } else {
          setValue("srcDatasourceId", srcDTId);
          data = {
            ...data,
            srcDatasourceId: srcDTId
          }
        }
      } else {
        return;
      }
    }


    if (enableDestFields && (destDataSourceId === null || destDataSourceId === undefined)) {
      let request = getDataSourceRequestData("destination");

      if (request != null) {
        destDTId = await createDataSource(request);

        if (destDTId == null) {
          return
        } else {
          setValue("destDatasourceId", destDTId);
          data = {
            ...data,
            destDatasourceId: destDTId
          }
        }
      } else {
        return
      }
    }


    const sqlToSqlMode = /^(bigQuery)/.test(selectedDestDbType?.value) || /^(mysql|oracle|postgres|sqlServer|db2)$/i.test(selectedSrcDbType?.value) &&
      /^(mysql|oracle|postgres|sqlServer|db2)$/i.test(selectedDestDbType?.value);


    let finalRequest = {
      ...data,
      srcHasSSL: srcHasSSL,
      destHasSSL: destHasSSL,
      sqlToSqlMode
    }


    fetchMappingTables(finalRequest).then(res => {

      const newTab = {
        title: "New Tab",
        json: {},
        destinationTable: null,
        droppedTable: [],
        actualJson: {},
        droppedJson: {},
        status: ''
      };
      let items = []
      items.push(newTab)
      dispatch(saveTabs(items))


      let response = null
      let destinationSqlToSqlTables = null
      if (sqlToSqlMode) {
        response = generateSqlToSqlModeData(res?.tables)
        destinationSqlToSqlTables = generateSqlToSqlModeData(res?.destinationTables)
      }

      navigate('/main/map-tables-replication',
        {
          state:
          {
            mapTable: res?.tables,
            sqlToSqlModeTables: response,
            destinationTables: res?.destinationTables,
            destinationSqlToSqlTables: destinationSqlToSqlTables,
            destDt: {
              ...res?.destDataSource,
              schema: destSelectedSchema?.value
            },
            srcDt: {
              ...res?.srcDataSource,
              schema: srcSelectedSchema?.value
            },
            replication: data?.replicationName,
            destinationCollections: res?.destinationCollections,
            selectedDestDbType: selectedDestDbType?.value,
            selectedSrcDbType: selectedSrcDbType?.value,
            hideTabs: /^(restApi|amazonS3|db2|bigQuery)$/i.test(selectedDestDbType?.value),
            amazonDestination: /^(amazonS3)$/i.test(selectedDestDbType?.value),
            fileCompressionType1: fileCompressionType1?.value,
            destFolderPath: data?.destFolderPath,
            destMaximumRecordPerFile: data?.destMaximumRecordPerFile,
            formData: getValues()
          }
        }
      )
    }).catch(_err => { })
  };

  const checkIsForeignKey = (column, foreignKeyArray) => {
    return Array.isArray(foreignKeyArray) && foreignKeyArray.some(fk => fk?.columnName === column);
  };

  const generateSqlToSqlModeData = (tables) => {
    let values = tables.map(({ columns, primaryKey, tableName, foreignKeys }) => ({
      id: uuidv4(),
      label: tableName,
      children: columns.map(it => ({
        label: it,
        isPrimaryKey: it?.columnName === primaryKey,
        isForeignKey: checkIsForeignKey(it?.columnName, foreignKeys)
      }))
    }));

    return values;
  };

  const createDataSource = (data) => {
    return new Promise((resolve, reject) => {
      createDataSourceData(data).then(res => {
        resolve(res?.id)
      }).catch(_err => {
        resolve(null)
      })
    })
  }

  return (
    <div className="create-replication-container mb-5">


      <div className="create-replication-header-container">
        <div className="create-replication-header">
          <img
            src={Assets.Icons.back_arrow}
            alt="back-arrow"
            className="back-arrow"
            onClick={() => navigate(-1)} />
          <label className="create-replication-title">{Strings.createReplication}</label>
        </div>



      </div>

      <div className="create-replication-form-container">


        <div className="mb-3">
          <label className="create-replication-name">{Strings.replicationName}</label>
          <FormInput
            className="replication-name mt-2"
            register={register("replicationName", {
              required: "Replication Name is required",
            })}
            error={errors.replicationName}
            messages={errors}
            name={"replicationName"}
          />
        </div>


        <div className="row">
          <div className="col-6">
            <label className="create-replication-source">{Strings.source}</label>
            <CustomController
              name="srcDataSource"
              control={control}
              error={errors.srcDataSource}
              register={register("srcDataSource", {
                required: "Select Data Source",
              })}
              render={({ field: { onChange } }) => {
                return (
                  <Select
                    error={errors.srcDataSource}
                    value={selectedSourceDataSource}
                    onChange={(e) => {
                      setSelectedSourceDataSource(e);
                      clearFields("source");
                      setSrcSelectedSchema(null)
                      if (e !== null && e?.value !== 'addNew') {
                        fetchDatasourceById(e?.value, "source")
                      }
                      onChange(e?.value);
                    }}
                    hasImage={true}
                    options={sourceDataSource}
                    label={Strings.dataSource}
                    name={"srcDataSource"}
                  />
                );
              }}
            />

            {enableSrcFields &&
              <FormInput
                className="mt-3"
                label={Strings.datasourceName}
                disabled={!enableSrcFields}
                register={register("srcDataSourceName", {
                  required: {
                    value: enableSrcFields,
                    message: "Datasource name is required"
                  },
                })}
                error={errors.srcDataSourceName}
                messages={errors}
                name={"srcDataSourceName"}
              />
            }

            <div className="mt-3">
              <CustomController
                name="srcDbType"
                control={control}
                error={errors.srcDbType}
                register={register("srcDbType", {
                  required: {
                    value: enableSrcFields,
                    message: "Select Database Type",
                  },
                })}
                render={({ field: { onChange } }) => {
                  return (
                    <Select
                      error={errors.srcDbType}
                      value={selectedSrcDbType}
                      disabled={!enableSrcFields}
                      onChange={(e) => {
                        setSrcServiceAccount(null)
                        setSelectedSrcDbType(e);
                        onChange(e?.value);
                      }}
                      hasImage={enableSrcFields}
                      options={sourceDbTypes}
                      label={Strings.databaseType}
                      name={"srcDbType"}
                    />
                  );
                }}
              />
            </div>



            {/^(mysql|oracle|postgres|sqlServer|db2)$/i.test(selectedSrcDbType?.value) &&
              <FormInput
                className="mt-3"
                label={Strings.databaseName}
                disabled={!enableSrcFields}
                register={register("srcDatabaseName", {
                  required: {
                    value: enableSrcFields,
                    message: "Database name is required"
                  },
                })}
                error={errors.srcDatabaseName}
                messages={errors}
                name={"srcDatabaseName"}
              />
            }

            {selectedSrcDbType?.value === 'couchbase' &&
              <FormInput
                className="mt-3"
                label={Strings.bucketName}
                disabled={!enableSrcFields}
                register={register("srcBucketName", {
                  required: {
                    value: enableSrcFields,
                    message: "Bucket Name is required",
                  },
                })}
                error={errors.srcBucketName}
                messages={errors}
                name={"srcBucketName"}
              />}

            {
              !/^(bigQuery|hadoop)$/i.test(selectedSrcDbType?.value) &&
              <FormInput
                className="mt-3"
                label={Strings.hostName}
                disabled={!enableSrcFields}
                register={register("srcHostName", {
                  required: {
                    value: enableSrcFields,
                    message: "Host Name is required",
                  },
                  pattern: {
                    value: /^(localhost|((25[0-5]|2[0-4][0-9]|1?\d{1,2})\.){3}(25[0-5]|2[0-4][0-9]|1?\d{1,2})|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})$/,
                    message: "Please provide a valid host (IP, localhost, or domain)",
                  },
                })}
                error={errors.srcHostName}
                messages={errors}
                name={"srcHostName"}
              />}

            {
              !/^(bigQuery|hadoop)$/i.test(selectedSrcDbType?.value) &&
              <FormInput
                className="mt-3"
                label={Strings.portNumber}
                disabled={!enableSrcFields}
                register={register("srcPortNumber", {
                  required: {
                    value: enableSrcFields,
                    message: "Port number is required",
                  },
                  pattern: {
                    value: /^(6553[0-5]|655[0-2][0-9]|65[0-4][0-9]{2}|6[0-4][0-9]{3}|[1-5][0-9]{4}|[0-9]{1,4})$/,
                    message: "Invalid port number (must be 0-65535)",
                  },
                })}
                error={errors.srcPortNumber}
                messages={errors}
                name={"srcPortNumber"}
              />
            }

            {
              /^(db2)$/i.test(selectedSrcDbType?.value) &&
              <div>
                <label className="form-label mt-4">Has SSL?</label>
                <Checkbox
                  className="ms-2"
                  checked={srcHasSSL}
                  disabled={!enableSrcFields}
                  onChange={(e) => {
                    setSrcHasSSL(e.target.checked)
                  }} />
              </div>
            }

            {
              !/^(bigQuery|hadoop)$/i.test(selectedSrcDbType?.value) &&
              <FormInput
                className="mt-3"
                label={Strings.userName}
                disabled={!enableSrcFields}
                register={register("srcUserName", {
                  required: {
                    value: enableSrcFields,
                    message: "UserName is required",
                  },
                })}
                error={errors.srcUserName}
                messages={errors}
                name={"srcUserName"}
              />
            }

            {
              !/^(bigQuery|hadoop)$/i.test(selectedSrcDbType?.value) &&
              <FormInput
                className="mt-3"
                label={Strings.password}
                disabled={!enableSrcFields}
                register={register("srcPassword", {
                  required: {
                    value: enableSrcFields,
                    message: "Password is required",
                  },
                })}
                type={"password"}
                error={errors.srcPassword}
                messages={errors}
                name={"srcPassword"}
              />

            }

            {
              (selectedSrcDbType?.value === 'bigQuery') &&
              <CustomController
                className='mt-3'
                name="srcServiceAccount"
                control={control}
                error={errors.srcServiceAccount}
                register={register("srcServiceAccount", {
                  required: "Service Account is required",
                })}
                render={({ field: { onChange } }) => {
                  return (
                    <JsonUpload
                      formError={errors.srcServiceAccount}
                      name={"srcServiceAccount"}
                      messages={errors}
                      disabled={!enableSrcFields}
                      setJsonData={() => { }}
                      jsonData={typeof srcServiceAccount === 'string' ? JSON.parse(srcServiceAccount) : srcServiceAccount}
                      onChange={(e) => {
                        setSrcServiceAccount(e);
                        onChange(e);
                      }} />
                  );
                }}
              />
            }

            {/^(hadoop)$/i.test(selectedSrcDbType?.value) &&
              <FormInput
                className="mt-3"
                label={Strings.url}
                disabled={!enableSrcFields}
                register={register("srcUrl", {
                  required: "URL is required",
                  pattern: {
                    value: /^hdfs:\/\/([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+:\d{1,5}$/,
                    message: "Please enter a valid HDFS URL (e.g., hdfs://namenode.example.com:8020)",
                  },
                })}
                error={errors.srcUrl}
                messages={errors}
                name={"srcUrl"}
              />
            }

            {(selectedSrcDbType?.value === 'couchbase' || selectedSrcDbType?.value === 'postgres' ||
              selectedSrcDbType?.value === 'sqlServer' || selectedSrcDbType?.value === 'db2' ||
              selectedSrcDbType?.value === 'mongoDb' ||
              selectedSrcDbType?.value === 'bigQuery') &&
              <div className="schema-container">
                <div className={(enableSrcFields && srcSchemaList.length === 0) ? "w-90" : "w-100"}>
                  <CustomController
                    name="srcSchema"
                    control={control}
                    error={errors.srcSchema}
                    register={register("srcSchema", {
                      required: {
                        value: true,
                        message: selectedSrcDbType?.value === 'couchbase' ?
                          "Select scope for the db." : selectedSrcDbType?.value === 'mongoDb' ? "Select database to proceed" : "Select schema for the db"
                      },
                    })}
                    render={({ field: { onChange } }) => {
                      return (
                        <Select
                          error={errors.srcSchema}
                          value={srcSelectedSchema}
                          className="mt-2"
                          onChange={(e) => {
                            setSrcSelectedSchema(e);
                            onChange(e?.value);
                          }}
                          options={srcSchemaList}
                          label={
                            selectedSrcDbType?.value === 'couchbase' ? Strings.scopeName
                              : selectedSrcDbType?.value === 'mongoDb' ? Strings.databaseName : Strings.schema}
                          name={"srcSchema"}
                        />
                      );
                    }}
                  />
                </div>
                {(enableSrcFields && srcSchemaList.length === 0) && <div className={`col-1 reload-container ${errors.srcSchema && 'mt-2'}`} onClick={() => getSchemaListByDetails("source")}>
                  <img src={Assets.Icons.reload} alt="reload" className="reload-icon" />
                </div>}
              </div>
            }

            {(selectedSrcDbType?.value === 'hadoop') &&
              <div >
                <CustomController
                  name="srcExtension"
                  control={control}
                  error={errors.srcExtension}
                  register={register("srcExtension", {
                    required: {
                      value: true,
                      message: "Select extension for the hadoop."
                    },
                  })}
                  render={({ field: { onChange } }) => {
                    return (
                      <Select
                        error={errors.srcExtension}
                        value={srcSelectedExtension}
                        className="mt-2"
                        onChange={(e) => {
                          setSrcSelectedExtension(e);
                          onChange(e?.value);
                        }}
                        options={[
                          {
                            value: 'csv',
                            label: 'CSV'
                          },
                          {
                            value: 'json',
                            label: 'Json'
                          }
                        ]}
                        label={"Extension"}
                        name={"srcExtension"}
                      />
                    );
                  }}
                />
              </div>

            }

          </div>
          <div className="col-6">
            <label className="create-replication-source">{Strings.destination}</label>
            <CustomController
              name="destDataSource"
              control={control}
              error={errors.destDataSource}
              register={register("destDataSource", {
                required: "Select Datasource",
              })}
              render={({ field: { onChange } }) => {
                return (
                  <Select
                    error={errors.destDataSource}
                    value={selectedDestDataSource}
                    onChange={(e) => {
                      setSelectedDestDataSource(e);
                      setDestSelectedSchema(null)
                      clearFields("destination")
                      if (e !== null && e?.value !== 'addNew') {
                        fetchDatasourceById(e?.value, "destination")
                      }
                      onChange(e?.value);
                    }}
                    hasImage={true}
                    options={destinationDataSource}
                    label={Strings.dataSource}
                    name={"destDataSource"}
                  />
                );
              }}
            />


            {enableDestFields &&
              <FormInput
                className="mt-3"
                label={Strings.datasourceName}
                disabled={!enableDestFields}
                register={register("destDataSourceName", {
                  required: {
                    value: enableDestFields,
                    message: "Datasource name is required"
                  },
                })}
                error={errors.destDataSourceName}
                messages={errors}
                name={"destDataSourceName"}
              />
            }



            <div className="mt-3">
              <CustomController
                name="destDbType"
                control={control}
                error={errors.destDbType}
                register={register("destDbType", {
                  required: {
                    value: enableDestFields,
                    message: "Select Database Type",
                  },
                })}
                render={({ field: { onChange } }) => {
                  return (
                    <Select
                      error={errors.destDbType}
                      value={selectedDestDbType}
                      disabled={!enableDestFields}
                      onChange={(e) => {
                        setDestServiceAccount(null)
                        setSelectedDestDbType(e);
                        onChange(e?.value);
                      }}
                      hasImage={enableDestFields}
                      options={destinationDbTypes}
                      label={Strings.databaseType}
                      name={"destDbType"}
                    />
                  );
                }}
              />
            </div>


            {/^(mysql|oracle|postgres|sqlServer|db2)$/i.test(selectedDestDbType?.value) &&
              <FormInput
                className="mt-3"
                label={Strings.databaseName}
                disabled={!enableDestFields}
                register={register("destDatabaseName", {
                  required: {
                    value: enableDestFields,
                    message: "Database name is required",
                  },
                })}
                error={errors.destDatabaseName}
                messages={errors}
                name={"destDatabaseName"}
              />
            }

            {/* {(selectedDestDbType?.value == 'postgres' || selectedDestDbType?.value == 'sqlServer') &&
              <FormInput
                className="mt-3"
                label={Strings.schema}
                disabled={!enableDestFields}
                register={register("destSchema", {
                  required: {
                    value: enableDestFields,
                    message: "Schema is required",
                  },
                })}
                error={errors.destSchema}
                messages={errors}
                name={"destSchema"}
              />} */}

            {selectedDestDbType?.value === 'couchbase' &&
              <FormInput
                className="mt-3"
                label={Strings.bucketName}
                disabled={!enableDestFields}
                register={register("destBucketName", {
                  required: {
                    value: enableDestFields,
                    message: "Bucket Name is required",
                  },
                })}
                error={errors.destBucketName}
                messages={errors}
                name={"destBucketName"}
              />}
            {
              /^(mysql|oracle|postgres|sqlServer|db2|couchbase|mongoDb)$/i.test(selectedDestDbType?.value) &&
              <div>
                <FormInput
                  className="mt-3"
                  label={Strings.hostName}
                  disabled={!enableDestFields}
                  register={register("destHostName", {
                    required: {
                      value: enableDestFields,
                      message: "Host Name is required",
                    },
                    pattern: {
                      value: /^(localhost|((25[0-5]|2[0-4][0-9]|1?\d{1,2})\.){3}(25[0-5]|2[0-4][0-9]|1?\d{1,2})|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})$/,
                      message: "Please provide a valid host (IP, localhost, or domain)",
                    },
                  })}
                  error={errors.destHostName}
                  messages={errors}
                  name={"destHostName"}
                />

                <FormInput
                  className="mt-3"
                  label={Strings.portNumber}
                  disabled={!enableDestFields}
                  register={register("destPortNumber", {
                    required: {
                      value: enableDestFields,
                      message: "Port number is required",
                    },
                    pattern: {
                      value: /^(6553[0-5]|655[0-2][0-9]|65[0-4][0-9]{2}|6[0-4][0-9]{3}|[1-5][0-9]{4}|[0-9]{1,4})$/,
                      message: "Invalid port number (must be 0-65535)",
                    },
                  })}
                  error={errors.destPortNumber}
                  messages={errors}
                  name={"destPortNumber"}
                />

                {
                  /^(db2)$/i.test(selectedDestDbType?.value) &&
                  <div>
                    <label className="form-label mt-4">Has SSL?</label>
                    <Checkbox
                      className="ms-2"
                      checked={destHasSSL}
                      disabled={!enableDestFields}
                      onChange={(e) => {
                        setDestHasSSL(e.target.checked)
                      }} />
                  </div>
                }

                <FormInput
                  className="mt-3"
                  label={Strings.userName}
                  disabled={!enableDestFields}
                  register={register("destUserName", {
                    required: {
                      value: enableDestFields,
                      message: "UserName is required",
                    },
                  })}
                  error={errors.destUserName}
                  messages={errors}
                  name={"destUserName"}
                />

                <FormInput
                  className="mt-3"
                  label={Strings.password}
                  disabled={!enableDestFields}
                  register={register("destPassword", {
                    required: {
                      value: enableDestFields,
                      message: "Password is required",
                    },
                  })}
                  type={"password"}
                  error={errors.destPassword}
                  messages={errors}
                  name={"destPassword"}
                />
              </div>
            }

            {
              /^(restApi)$/i.test(selectedDestDbType?.value) &&
              <div>
                <FormInput
                  className="mt-3"
                  label={Strings.url}
                  disabled={!enableDestFields}
                  register={register("destUrl", {
                    required: {
                      value: enableDestFields,
                      message: "URL is required",
                    },
                    pattern: {
                      value: /^(https?:\/\/)(localhost|(\d{1,3}\.){3}\d{1,3}|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})(:\d+)?(\/.*)?$/,
                      message: "Please enter a valid URL (http/https, IP, domain, or localhost)",
                    },
                  })}
                  error={errors.destUrl}
                  messages={errors}
                  name={"destUrl"}
                />

                <HeaderInput
                  onChangeHeaders={(_headers) => { }} />


                <FormInput
                  className="mt-3"
                  label={Strings.clientId}
                  disabled={!enableDestFields}
                  register={register("destClientId", {
                    required: {
                      value: enableDestFields,
                      message: "Client Id is required",
                    },
                  })}
                  error={errors.destClientId}
                  messages={errors}
                  name={"destClientId"}
                />

                <FormInput
                  className="mt-3"
                  label={Strings.clientSecret}
                  disabled={!enableDestFields}
                  register={register("destClientSecret", {
                    required: {
                      value: enableDestFields,
                      message: "Client Secret is required",
                    },
                  })}
                  error={errors.destClientSecret}
                  messages={errors}
                  name={"destClientSecret"}
                />

                <FormInput
                  className="mt-3"
                  label={Strings.maxRetries}
                  disabled={!enableDestFields}
                  register={register("destMaxRetries", {
                    required: {
                      value: enableDestFields,
                      message: "Max Retries is required",
                    },
                  })}
                  error={errors.destMaxRetries}
                  messages={errors}
                  name={"destMaxRetries"}
                />

              </div>
            }

            {
              /^(amazonS3)$/i.test(selectedDestDbType?.value) &&
              <div>
                <FormInput
                  className="mt-3"
                  label={Strings.url}
                  disabled={!enableDestFields}
                  register={register("destUrl", {
                    required: {
                      value: enableDestFields,
                      message: "URL is required",
                    },
                    pattern: {
                      value: /^(https?:\/\/)(localhost|(\d{1,3}\.){3}\d{1,3}|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})(:\d+)?(\/.*)?$/,
                      message: "Please enter a valid URL (http/https, IP, domain, or localhost)",
                    },
                  })}
                  error={errors.destUrl}
                  messages={errors}
                  name={"destUrl"}
                />

                <FormInput
                  className="mt-3"
                  label={Strings.accessId}
                  disabled={!enableDestFields}
                  register={register("destAccessId", {
                    required: {
                      value: enableDestFields,
                      message: "Access Id is required",
                    },
                  })}
                  error={errors.destAccessId}
                  messages={errors}
                  name={"destAccessId"}
                />

                <FormInput
                  className="mt-3"
                  label={Strings.accessKey}
                  disabled={!enableDestFields}
                  register={register("destAccessKey", {
                    required: {
                      value: enableDestFields,
                      message: "Access Key is required",
                    },
                  })}
                  error={errors.destAccessKey}
                  messages={errors}
                  name={"destAccessKey"}
                />

                <FormInput
                  className="mt-3"
                  label={Strings.bucket}
                  disabled={!enableDestFields}
                  register={register("destBucket", {
                    required: {
                      value: enableDestFields,
                      message: "Bucket is required",
                    },
                  })}
                  error={errors.destBucket}
                  messages={errors}
                  name={"destBucket"}
                />

                <FormInput
                  className="mt-3"
                  label={Strings.region}
                  disabled={!enableDestFields}
                  register={register("destRegion", {
                    required: {
                      value: enableDestFields,
                      message: "Region is required",
                    },
                  })}
                  error={errors.destRegion}
                  messages={errors}
                  name={"destRegion"}
                />


                <FormInput
                  className="mt-3"
                  label={Strings.folderPath}
                  register={register("destFolderPath", {
                    required: {
                      value: true,
                      message: "Folder path is required",
                    },
                  })}
                  placeholder={'dir/subdir'}
                  error={errors.destFolderPath}
                  messages={errors}
                  name={"destFolderPath"}
                />

                <FormInput
                  className="mt-3"
                  label={Strings.maximumRecordPerFile}
                  register={register("destMaximumRecordPerFile", {
                    required: {
                      value: true,
                      message: "Maximum Record Per File is required",
                    },
                    pattern: {
                      value: /^\d+$/, // only allows one or more digits (integers)
                      message: "Only integer values are allowed",
                    },
                  })}
                  error={errors.destMaximumRecordPerFile}
                  messages={errors}
                  name={"destMaximumRecordPerFile"}
                />

                <CustomController
                  name="destFileCompressionType1"
                  control={control}
                  error={errors.destFileCompressionType1}
                  register={register("destFileCompressionType1", {
                    required: {
                      value: true,
                      message: "Select file compression type1."
                    },
                  })}
                  render={({ field: { onChange } }) => {
                    return (
                      <Select
                        error={errors.destFileCompressionType1}
                        value={fileCompressionType1}
                        className="mt-2"
                        onChange={(e) => {
                          setFileCompressionType1(e);
                          onChange(e?.value);
                        }}
                        options={amazonS3Option}
                        label={Strings.fileCompressionType1}
                        name={"destFileCompressionType1"}
                      />
                    );
                  }}
                />

              </div>
            }

            {
              /^(bigQuery)$/i.test(selectedDestDbType?.value) &&
              <CustomController
                className='mt-3'
                name="destServiceAccount"
                control={control}
                error={errors.destServiceAccount}
                register={register("destServiceAccount", {
                  required: "Service Account is required",
                })}
                render={({ field: { onChange } }) => {
                  return (
                    <JsonUpload
                      formError={errors.destServiceAccount}
                      name={"destServiceAccount"}
                      messages={errors}
                      disabled={!enableDestFields}
                      setJsonData={() => { }}
                      jsonData={typeof destServiceAccount === 'string' ? JSON.parse(destServiceAccount) : destServiceAccount}
                      onChange={(e) => {
                        setDestServiceAccount(e);
                        onChange(e);
                      }} />
                  );
                }}
              />
            }

            {/^(hadoop)$/i.test(selectedDestDbType?.value) &&
              <FormInput
                className="mt-3"
                label={Strings.url}
                disabled={!enableDestFields}
                register={register("destUrl", {
                  required: "URL is required",
                  pattern: {
                    value: /^hdfs:\/\/([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+:\d{1,5}$/,
                    message: "Please enter a valid HDFS URL (e.g., hdfs://namenode.example.com:8020)",
                  },
                })}
                error={errors.destUrl}
                messages={errors}
                name={"destUrl"}
              />
            }

            {(selectedDestDbType?.value === 'couchbase' || selectedDestDbType?.value === 'postgres' ||
              selectedDestDbType?.value === 'sqlServer' || selectedDestDbType?.value === 'db2' ||
              selectedDestDbType?.value === 'mongoDb' ||
              selectedDestDbType?.value === 'bigQuery') &&
              <div className="schema-container">
                <div className={(enableDestFields && destSchemaList.length === 0) ? "w-90" : "w-100"}>
                  <CustomController
                    name="destSchema"
                    control={control}
                    error={errors.destSchema}
                    register={register("destSchema", {
                      required: {
                        value: true,
                        message: selectedDestDbType?.value === 'couchbase' ?
                          "Select scope for the db." : selectedDestDbType?.value === 'couchbase' ? "Select Database to proceed" : "Select schema for the db"
                      },
                    })}
                    render={({ field: { onChange } }) => {
                      return (
                        <Select
                          error={errors.destSchema}
                          value={destSelectedSchema}
                          className="mt-2"
                          onChange={(e) => {
                            setDestSelectedSchema(e);
                            onChange(e?.value);
                          }}
                          options={destSchemaList}
                          label={selectedDestDbType?.value === 'couchbase' ? Strings.scopeName : selectedDestDbType?.value === 'mongoDb' ? Strings.databaseName : Strings.schema}
                          name={"destScopeName"}
                        />
                      );
                    }}
                  />
                </div>
                {(enableDestFields && destSchemaList.length === 0) && <div className={`col-1 reload-container ${errors.destSchema && 'mt-2'}`} onClick={() => getSchemaListByDetails("destination")}>
                  <img src={Assets.Icons.reload} alt="reload" className="reload-icon" />
                </div>}
              </div>
            }

            {(selectedDestDbType?.value === 'hadoop') &&
              <div >
                <CustomController
                  name="destExtension"
                  control={control}
                  error={errors.destExtension}
                  register={register("destExtension", {
                    required: {
                      value: true,
                      message: "Select extension for the hadoop."
                    },
                  })}
                  render={({ field: { onChange } }) => {
                    return (
                      <Select
                        error={errors.destExtension}
                        value={destSelectedExtension}
                        className="mt-2"
                        onChange={(e) => {
                          setDestSelectedExtension(e);
                          onChange(e?.value);
                        }}
                        options={[
                          {
                            value: 'csv',
                            label: 'CSV'
                          },
                          {
                            value: 'json',
                            label: 'Json'
                          }
                        ]}
                        label={"Extension"}
                        name={"destExtension"}
                      />
                    );
                  }}
                />
              </div>

            }


          </div>
        </div>

        <div className="manage-buttons">
          <div>
            <SecondaryButton
              title={Strings.discard}
              onPress={() => {

              }}
              className="datasource-item-button"
            />
          </div>
          <div>
            <PrimaryButton
              title={Strings.mapTables}
              className="datasource-item-button"
              onPress={handleSubmit(onSubmit)}
            />
          </div>
        </div>
      </div>

    </div>
  );
};

export default CreateReplication;

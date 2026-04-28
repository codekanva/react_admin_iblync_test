import { Checkbox } from "antd";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { dismissRightDrawer } from "../../utils";
import Strings from "../../utils/strings";
import CustomController from "../customController";
import FormInput from "../formInput";
import HeaderInput from "../headerInput";
import JsonUpload from "../jsonUpload";
import PrimaryButton from "../primaryButton";
import SecondaryButton from "../secondaryButton";
import Select from "../select";
import TextArea from "../textArea";
import "./styles.scss";

const AddNewDataSource = ({ isEdit = false, onClickDelete, onClickSave, data }) => {
  const {
    handleSubmit,
    register,
    formState: { errors, defaultValues },
    control,
    setValue
  } = useForm({ mode: "onBlur" });

  const [selectedDbType, setSelectedDbType] = useState(null);
  const [serviceAccount, setServiceAccount] = useState(null);
  const [hasSSL, setHasSSL] = useState(false);

  const [description, setDescription] = useState('');


  const databaseTypes = [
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
  ]


  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      const {
        datasourceName,
        databaseType,
        databaseName,
        hostName,
        port,
        userName,
        password,
        description,
        bucketName,
        url
      } = data;
      setValue("datasourceName", datasourceName)
      setValue("databaseName", databaseName)
      setValue("hostName", hostName)
      setValue("port", port)
      setValue("userName", userName)
      setValue("password", password)
      setValue("bucketName", bucketName)
      setValue("url", url)
      setDescription(description)
      setHasSSL(data?.hasSSL)

      if (data?.serviceAccount) {
        setValue("serviceAccount", data?.serviceAccount)
        setServiceAccount(JSON.parse(data?.serviceAccount))
      }

      const value = databaseTypes.filter(it => it.value === databaseType)[0];

      if (value) {
        setSelectedDbType(value)
        setValue("databaseType", value?.value)
      }
    }
  }, [])


  const onSubmit = (value) => {
    if (data && Object.keys(data).length > 0) {
      onClickSave(data?.id, {
        ...value,
        hasSSL,
        description: description,
        status: data?.status
      });
    } else {
      onClickSave({
        ...value,
        hasSSL,
        description: description,
      });
    }
  };
  return (
    <div className="add-datasource-container mb-5">

      <FormInput
        className="mt-3"
        label={Strings.datasourceName}
        register={register("datasourceName", {
          required: "Datasource Name is required",
        })}
        error={errors.datasourceName}
        messages={errors}
        name={"datasourceName"}
      />

      <CustomController
        className='mt-3'
        name="databaseType"
        control={control}
        error={errors.databaseType}
        register={register("databaseType", {
          required: "Database type is required",
        })}
        render={({ field: { onChange } }) => {
          return (
            <Select
              error={errors.databaseType}
              value={selectedDbType}
              hasImage={true}
              onChange={(e) => {
                setSelectedDbType(e);
                onChange(e?.value);
              }}
              options={databaseTypes}
              label={Strings.databaseType}
              name={"databaseType"}
            />
          );
        }}
      />

      {/^(mysql|oracle|postgres|sqlServer|db2)$/i.test(selectedDbType?.value) &&
        <FormInput
          className="mt-3"
          label={Strings.databaseName}
          register={register("databaseName", {
            required: "Database name is required",
          })}
          error={errors.databaseName}
          messages={errors}
          name={"databaseName"}
        />
      }

      {/* {(selectedDbType?.value == 'postgres' || selectedDbType?.value == 'sqlServer') &&
        <FormInput
          className="mt-3"
          label={Strings.schema}
          register={register("dbSchema", {
            required: "Schema is required",
          })}
          error={errors.dbSchema}
          messages={errors}
          name={"dbSchema"}
        />} */}

      {selectedDbType?.value == 'couchbase' &&
        <FormInput
          className="mt-3"
          label={Strings.bucketName}
          register={register("bucketName", {
            required: "Bucket Name is required",
          })}
          error={errors.bucketName}
          messages={errors}
          name={"bucketName"}
        />}
      {
        /^(mysql|oracle|postgres|sqlServer|couchbase|db2|mongoDb)$/i.test(selectedDbType?.value) &&
        <div>
          <FormInput
            className="mt-3"
            label={Strings.hostName}
            register={register("hostName", {
              required: "Host Name is required",
              pattern: {
                value: /^(localhost|((25[0-5]|2[0-4][0-9]|1?\d{1,2})\.){3}(25[0-5]|2[0-4][0-9]|1?\d{1,2})|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})$/,
                message: "Please provide a valid host (IP, localhost, or domain)",
              },
            })}
            error={errors.hostName}
            messages={errors}
            name={"hostName"}
          />

          <FormInput
            className="mt-3"
            label={Strings.portNumber}
            register={register("port", {
              required: "Port number is required",
              pattern: {
                value: /^(6553[0-5]|655[0-2][0-9]|65[0-4][0-9]{2}|6[0-4][0-9]{3}|[1-5][0-9]{4}|[0-9]{1,4})$/,
                message: "Invalid port number (must be 0-65535)",
              },
            })}
            error={errors.port}
            messages={errors}
            name={"port"}
          />

          <FormInput
            className="mt-3"
            label={Strings.userName}
            register={register("userName", {
              required: "UserName is required",
            })}
            error={errors.userName}
            messages={errors}
            name={"userName"}
          />

          <FormInput
            className="mt-3"
            label={Strings.password}
            register={register("password", {
              required: "Password is required",
            })}
            type={"password"}
            error={errors.password}
            messages={errors}
            name={"password"}
          />
        </div>
      }


      {
        /^(db2)$/i.test(selectedDbType?.value) &&
        <div>
          {console.log(hasSSL)}

          <label className="form-label mt-4">Has SSL?</label>
          <Checkbox
            className="ms-2"
            checked={hasSSL}
            onChange={(e) => {
              setHasSSL(e.target.checked)
            }} />
        </div>
      }

      {
        /^(restApi)$/i.test(selectedDbType?.value) &&
        <div>
          <FormInput
            className="mt-3"
            label={Strings.url}
            register={register("url", {
              required: "URL is required",
              pattern: {
                value: /^(https?:\/\/)(localhost|(\d{1,3}\.){3}\d{1,3}|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})(:\d+)?(\/.*)?$/,
                message: "Please enter a valid URL (http/https, IP, domain, or localhost)",
              },
            })}
            error={errors.url}
            messages={errors}
            name={"url"}
          />

          <HeaderInput
            onChangeHeaders={(headers) => { }} />


          <FormInput
            className="mt-3"
            label={Strings.clientId}
            register={register("clientId", {
              required: "Client Id is required",
            })}
            error={errors.clientId}
            messages={errors}
            name={"clientId"}
          />

          <FormInput
            className="mt-3"
            label={Strings.clientSecret}
            register={register("clientSecret", {
              required: "Client Secret is required",
            })}
            error={errors.clientSecret}
            messages={errors}
            name={"clientSecret"}
          />

          <FormInput
            className="mt-3"
            label={Strings.maxRetries}
            register={register("maxRetries", {
              required: "Max Retries is required",
            })}
            error={errors.maxRetries}
            messages={errors}
            name={"maxRetries"}
          />

        </div>
      }

      {
        /^(amazonS3)$/i.test(selectedDbType?.value) &&
        <div>
          <FormInput
            className="mt-3"
            label={Strings.url}
            register={register("url", {
              required: "URL is required",
              pattern: {
                value: /^(https?:\/\/)(localhost|(\d{1,3}\.){3}\d{1,3}|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})(:\d+)?(\/.*)?$/,
                message: "Please enter a valid URL (http/https, IP, domain, or localhost)",
              },
            })}
            error={errors.url}
            messages={errors}
            name={"url"}
          />

          <FormInput
            className="mt-3"
            label={Strings.accessId}
            register={register("accessId", {
              required: "Access Id is required",
            })}
            error={errors.accessId}
            messages={errors}
            name={"accessId"}
          />

          <FormInput
            className="mt-3"
            label={Strings.accessKey}
            register={register("accessKey", {
              required: "Access Key is required",
            })}
            error={errors.accessKey}
            messages={errors}
            name={"accessKey"}
          />

          <FormInput
            className="mt-3"
            label={Strings.bucket}
            register={register("bucket", {
              required: "Bucket is required",
            })}
            error={errors.bucket}
            messages={errors}
            name={"bucket"}
          />

          <FormInput
            className="mt-3"
            label={Strings.region}
            register={register("region", {
              required: "Region is required",
            })}
            error={errors.region}
            messages={errors}
            name={"region"}
          />

        </div>
      }

      {
        /^(hadoop)$/i.test(selectedDbType?.value) &&
        <div>
          <FormInput
            className="mt-3"
            label={Strings.url}
            register={register("url", {
              required: "URL is required",
              pattern: {
                value: /^hdfs:\/\/([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+:\d{1,5}$/,
                message: "Please enter a valid HDFS URL (e.g., hdfs://namenode.example.com:8020)",
              },
            })}
            error={errors.url}
            messages={errors}
            name={"url"}
          />
        </div>
      }

      {
        /^(bigQuery)$/i.test(selectedDbType?.value) &&
        <div>
          <CustomController
            className='mt-3'
            name="serviceAccount"
            control={control}
            error={errors.serviceAccount}
            register={register("serviceAccount", {
              required: "Service Account is required",
            })}
            render={({ field: { onChange } }) => {
              return (
                <JsonUpload
                  formError={errors.serviceAccount}
                  name={"serviceAccount"}
                  messages={errors}
                  setJsonData={() => { }}
                  jsonData={typeof serviceAccount === 'string' ? JSON.parse(serviceAccount) : serviceAccount}
                  onChange={(e) => {
                    setServiceAccount(e);
                    onChange(e);
                  }} />
              );
            }}
          />


        </div>
      }

      <TextArea
        className='mt-3'
        label={Strings.description}
        value={description}
        onChange={(e) => setDescription(e)}
        name={[Strings.description]}
      />

      <div className="datasource-buttons">
        <SecondaryButton
          title={isEdit ? Strings.duplicate : Strings.discard}
          onPress={() => {
            if (isEdit) {
              onClickDelete();
            } else {
              dismissRightDrawer();
            }
          }}
          className="datasource-item-button"
        />
        {isEdit && (
          <SecondaryButton
            title={Strings.delete}
            onPress={onClickDelete}
            className="user-item-button"
          />
        )}
        <PrimaryButton
          title={Strings.save}
          className="datasource-item-button"
          onPress={handleSubmit(onSubmit)}
        />
      </div>
    </div>
  );
};

export default AddNewDataSource;

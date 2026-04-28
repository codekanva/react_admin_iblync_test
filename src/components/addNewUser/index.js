import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { dismissRightDrawer } from "../../utils";
import Strings from "../../utils/strings";
import CustomController from "../customController";
import FormInput from "../formInput";
import PrimaryButton from "../primaryButton";
import SecondaryButton from "../secondaryButton";
import Select from "../select";
import TextArea from "../textArea";
import "./styles.scss";

const AddNewUser = ({ isEdit = false, onClickDelete, onClickSave, data }) => {
  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    setValue
  } = useForm({ mode: "onBlur" });

  const [comments, setComments] = useState('')


  const accessData = [
    {
      label: "Admin",
      value: 1,
    },
    {
      label: "User",
      value: 2,
    },
  ];


  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      const {
        firstName,
        lastName,
        emailId,
        accessRolePermission,
        adminComments
      } = data;
      setValue("firstName", firstName)
      setValue("lastName", lastName)
      setValue("emailId", emailId)
      setComments(adminComments)

      const role = accessRolePermission?.role?.id;

      const value = accessData.filter(it => it.value === role)[0];

      if (value) {
        setSelectedAccessLevel(value)
        setValue("accessId", value?.value)
      }
    }
  }, [])

  const [selectedAccessLevel, setSelectedAccessLevel] = useState(null);

  const onSubmit = (value) => {
    if (data && Object.keys(data).length > 0) {
      onClickSave(data?.id, {
        ...value,
        adminComments: comments,
        status: data?.status
      });
    } else {
      onClickSave({
        ...value,
        adminComments: comments
      });
    }

  };
  return (
    <div className="add-user-container">
      <div className="row">
        <FormInput
          className="col-6"
          label={Strings.firstName}
          register={register("firstName", {
            required: "First Name is required",
            minLength: {
              value: 3,
              message: "First Name must be at least 3 characters long.",
            },
          })}
          error={errors.firstName}
          messages={errors}
          name={"firstName"}
        />
        <FormInput
          className="col-6"
          label={Strings.lastName}
          register={register("lastName", {
            required: "Last Name is required",
          })}
          error={errors.lastName}
          messages={errors}
          name={"lastName"}
        />
      </div>
      <div className="row mt-3">

        <FormInput
          className="col-6"
          label={Strings.emailAddress}
          register={register("emailId", {
            required: "Email Id is required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
              message: "Enter a valid email address",
            },
          })}
          error={errors.emailId}
          messages={errors}
          name={"emailId"}
        />

        <CustomController
          name="staffRole"
          control={control}
          error={errors.accessId}
          className="col-6"
          register={register("accessId", {
            required: "Access Level is required",
          })}
          render={({ field: { onChange } }) => {
            return (
              <Select
                error={errors.accessId}
                value={selectedAccessLevel}
                onChange={(e) => {
                  setSelectedAccessLevel(e);
                  onChange(e.value);
                }}
                options={accessData}
                label={Strings.accessLevel}
                name={[Strings.accessLevel]}
              />
            );
          }}
        />

      </div>
      {/* <div className="row mt-3">
        <CustomController
          name="staffRole"
          control={control}
          error={errors.accessLevel}
          register={register("accessLevel", {
            required: "Access Level is required",
          })}
          render={({ field: { onChange } }) => {
            return (
              <Select
                className="col-6"
                error={errors.accessLevel}
                value={selectedAccessLevel}
                onChange={(e) => {
                  setSelectedAccessLevel(e);
                  onChange(e.value);
                }}
                options={accessData}
                label={Strings.accessLevel}
                name={[Strings.accessLevel]}
              />
            );
          }}
        />
      </div> */}
      <div className="row mt-3">
        <TextArea
          className="col-12"
          label={Strings.comments}
          value={comments}
          onChange={(e) => setComments(e)}
        />
      </div>

      <div className="user-buttons">
        <SecondaryButton
          title={Strings.discard}
          onPress={dismissRightDrawer}
          className="user-item-button"
        />
        {isEdit && (
          <SecondaryButton
            title={Strings.delete}
            onPress={onClickDelete}
            className="user-item-button"
          />
        )}
        <PrimaryButton
          title={isEdit ? Strings.update : Strings.save}
          className="user-item-button"
          onPress={handleSubmit(onSubmit)}
        />
      </div>
    </div>
  );
};

export default AddNewUser;

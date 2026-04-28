import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import FormInput from '../../components/formInput';
import ModalComponent from "../../components/modal";
import Radio from "../../components/radio";
import { deleteAccount, updateNotificationSettings, viewProfile } from "../../redux/reducers/authSlice";
import Strings from '../../utils/strings';
import "./styles.scss";

const Settings = () => {

  const navigate = useNavigate();

  const radioOptions = [
    {
      label: 'On',
      value: true
    },
    {
      label: 'Off',
      value: false
    }
  ]

  const [emailStatus, setEmailStatus] = useState(null);
  const [replicationCount, setReplicationCount] = useState(12);
  const [showDelete, setShowDelete] = useState(false);

  const user = useSelector((state) => state.auth?.userData ?? {});

  const [userName, setUserName] = useState(`@${user?.firstName} ${user?.lastName}`);

  const dispatch = useDispatch();

  const onChangeNotification = (e) => {
    updateNotificationSettings(e).then(res => {
      setEmailStatus(e)
      dispatch(viewProfile())
    }).catch(_err => { })
  }

  useEffect(() => {
    dispatch(viewProfile())
  }, [])


  const onClickDelete = () => {
    deleteAccount().then(res => {
      setShowDelete(!showDelete)
      navigate('/auth/login')
    }).catch(_err => { })
    // setShowDelete(!showDelete)
  }



  return (
    <>
      <label className="settings-title">
        {Strings.settings}
      </label>


      <div className="col-8 settings-banner">

        <label className="settings-banner-title">{Strings.accountInformation}</label>

        <div className="email-container">
          <label className="settings-email-id">{Strings.emailId}</label>
          {/* <label className="settings-divider">|</label> */}
          {/* <label className="edit-email">{Strings.editThisEmail}</label> */}
        </div>

        <FormInput disabled={true} className="col-7 mt-3 mb-3" value={user?.emailId} />

      </div>

      <div className="col-8 settings-banner">

        <label className="settings-banner-title">{Strings.emailNotification}</label>

        <div className="col-11 settings-notification-container">
          <label className="settings-notification-summary mt-2">{Strings.notificationSummary}</label><br />
          <label className="settings-notification-description mb-3">{Strings.notificationSummaryDescription}</label>

          <Radio
            options={radioOptions}
            defaultValue={user?.notificationStatus}
            onChange={(e) => onChangeNotification(e)} />
        </div>

      </div>

      <div className="col-8 settings-banner mb-5">

        <label className="settings-banner-title">{Strings.deleteAccount}</label><br />

        <label className="mt-3 settings-want-to-delete">{Strings.wantToDelete}</label>
        <label className="mt-3 settings-username">{userName}?</label>
        <br />
        <label className="settings-replication-count">This account contains <b><u>{replicationCount} replications and drafts.</u></b> Deleting your account will remove all of your content and data associated with it.</label>

        <br />
        <label className="want-to-delete" onClick={() => setShowDelete(true)}>{Strings.deleteMyAccountDescription}</label>

      </div>

      <ModalComponent
        show={showDelete}
        label={Strings.delete_question_mark}
        onClickPrimary={() => onClickDelete()}
        onClickSecondary={() => setShowDelete(!showDelete)}
      >
        {Strings.confirmAccountDeletion}
      </ModalComponent>
    </>
  );
};

export default Settings;

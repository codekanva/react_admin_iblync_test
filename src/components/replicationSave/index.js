import Lottie from "lottie-react";
import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Assets from "../../assets";
import Colors from "../../theme/colors";
import DottedLabel from "../dottedLabel";
import "./styles.scss";

const initialSteps = [
    {
        text: "Initializing Replication",
        status: "idle",
        completedText: 'Replication Initialized'
    },
    {
        text: "Connecting to Source...",
        status: "idle",
        completedText: 'Connected to Source Successfully.'
    },
    {
        text: "Connecting to Destination...",
        status: "idle",
        completedText: 'Connected to Destination Successfully'
    },
    {
        text: "Saving Replication...",
        status: "idle",
        completedText: 'Replication Saved.'
    },
];

const ReplicationSave = ({
    steps,
    success,
    onDismiss,
    failed,
    replicationFailed,
    onPressContinue,
    currentTableName,
    sqlToSqlMode,
    onDiscard
}) => {

    const navigate = useNavigate()

    const tabs = useSelector((state) => state?.replications?.tabs ?? []) ?? [];

    const successReplications = tabs.filter(it => it.status === 'success');
    const failedReplications = tabs.filter(it => it.status === 'failed');

    const getStatusIcon = (status) => {
        switch (status) {
            case "loading":
                return <div className="loader" />;
            case "success":
                return <div className="icon-rep success">
                    <Lottie
                        animationData={Assets.Lottie.item_save}
                        loop={false}
                        className="lottie-rep" />
                </div>
            case "failed":
                return <div className="icon-rep failed">
                    <Lottie
                        animationData={Assets.Lottie.item_error}
                        loop={false}
                        className="lottie-rep-error" />
                </div>
            default:
                return <span className="icon-rep idle"></span>
        }
    };

    const getLineClass = (prevStatus) => {
        if (prevStatus === "success") return "line green";
        if (prevStatus === "loading") return "line yellow";
        return "line grey";
    };

    return (
        <div>
            {!sqlToSqlMode && <div>
                {
                    tabs.length === (failedReplications.length + successReplications.length)
                        ? <label className="executing-replication">Summary</label> : <DottedLabel baseText="Executing Replications" />
                }
            </div>}

            {/* <p className="executing-replication">...</p> */}
            {!sqlToSqlMode && <div>

                <div style={{
                    marginBottom: 20
                }}>

                    {/* <Table
                    headers={Strings.RUNNING_REPLICATION_HEADER}>
                    <td>{tabs.length}</td>
                    <td>{tabs.length}</td>
                    <td>{tabs.length}</td>
                </Table> */}
                    <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                        <table cellPadding={10} style={{
                            borderRadius: 300,
                            borderSpacing: 0,
                            textAlign: 'center',
                            width: '100%',
                        }}>
                            <thead>
                                <tr style={{ backgroundColor: Colors.PRIMARY_COLOR }}>
                                    <th style={{ border: '1px solid #999', color: 'white', fontFamily: 'Gilroy' }}>Total Replications</th>
                                    <th style={{ border: '1px solid #999', color: 'white', fontFamily: 'Gilroy' }}>Success Replications</th>
                                    <th style={{ border: '1px solid #999', color: 'white', fontFamily: 'Gilroy' }}>Failed Replications</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style={{ border: '1px solid #999', fontFamily: 'Gilroy', fontFamily: 'Gilroy' }}>{tabs.length}</td>
                                    <td style={{ border: '1px solid #999', fontFamily: 'Gilroy' }}>{successReplications.length}</td>
                                    <td style={{ border: '1px solid #999', fontFamily: 'Gilroy' }}>{failedReplications.length}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <hr />
            </div>
            }
            {tabs.length !== (successReplications.length + failedReplications.length) && <div className="current-replication-container">
                <label className="current-replication">Current Replication:&nbsp;</label>
                <label>{currentTableName}</label>
            </div>}
            {/* {failed && <div>
                <img src={Assets.Icons.close_black} alt="close" className="close-icon-rep"
                    onClick={() => {
                        if (onDismiss) {
                            onDismiss()
                        }
                    }} />
            </div>} */}
            {
                tabs.length === (successReplications.length + failedReplications.length) ? <div className="success-container">
                    {/* <Lottie
                        animationData={Assets.Lottie.success}
                        loop={true}
                        className="lottie-rep-success" />
                    <label className="label-saved">Replication Saved Successfully.</label> */}
                    <label className="label-back-to" onClick={() => {
                        if (onDismiss) {
                            onDismiss()
                            navigate(-2);
                        }
                    }}>Back to Replications.</label>
                </div> :
                    <div className="step-loader-container">
                        {
                            steps.map((step, index) => (
                                <React.Fragment key={index}>
                                    <div className="step-wrapper">
                                        <div className="circle">{getStatusIcon(step.status)}</div>
                                        <span className="label">{
                                            step?.status === "success" ? step.completedText : step?.status === "failed"
                                                ? step.errorText : step.text
                                        }</span>
                                    </div>

                                    {index < steps.length - 1 && (
                                        <div className={getLineClass(step.status)} />
                                    )}
                                </React.Fragment>
                            ))
                        }
                    </div>


            }
            {(replicationFailed && tabs.length !== failedReplications.length) && <div style={{
                marginTop: 20
            }}>
                <div className="modal-button-container">
                    <div className="modal-no-container" onClick={() => onDiscard()}>
                        <label className="modal-button-text">Discard</label>
                    </div>
                    {!sqlToSqlMode && <div className={`modal-yes-container modal-yes-primary-button `} onClick={() => onPressContinue()}>
                        <label className="modal-button-text">Continue Replication</label>
                    </div>}

                </div>

            </div>}
        </div >
    );
};


export default ReplicationSave;

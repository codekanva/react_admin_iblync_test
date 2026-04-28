import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Assets from "../../assets";
import Card from "../../components/card";
import DashboardCard from "../../components/dashboardCard";
import CPUChart from "../../components/dashboardCharts/cpuChart";
import IncomingMessageChart from "../../components/dashboardCharts/incomingMessageChart";
import OutgoingAndMemoryChart from "../../components/dashboardCharts/outgoingAndMemoryChart";
import DashboardLiveActivity from "../../components/dashboardLiveActivity";
import Select from "../../components/select";
import { getAllReplication, getIncomingOutgoingMutations, getOSMetrics, saveCurrentDuration, saveCurrentReplication } from "../../redux/reducers/dashboardSlice";
import Colors from "../../theme/colors";
import Strings from "../../utils/strings";
import "./styles.scss";

const Dashboard = () => {
  const [liveActivity, setLiveActivity] = useState([
    {
      activity: "Activity 1",
      description: "Check for datasource to replication",
      link: "/main/replication",
      status: "error",
    },
    {
      activity: "Activity 1",
      description: "Check for datasource to replication",
      link: "/main/replication",
      status: "error",
    },
    {
      activity: "Activity 1",
      description: "Check for datasource to replication",
      link: "/main/replication",
      status: "inprogress",
    },
    {
      activity: "Activity 1",
      description: "Check for datasource to replication",
      link: "/main/replication",
      status: "inprogress",
    },
    {
      activity: "Activity 1",
      description: "Check for datasource to replication",
      link: "/main/replication",
      status: "inprogress",
    }
  ]);

  const data = [
    { name: "Monday", product1: 12 },
    { name: "Tuesday", product1: 9 },
    { name: "Wednesday", product1: 7 },
    { name: "Thursday", product1: 8 },
    { name: "Friday", product1: 5 },
  ];

  const outgoing = [
    { name: "1", product1: 4, product2: 5, product3: 1 },
    { name: "2", product1: 6, product2: 4, product3: 3 },
    { name: "3", product1: 8, product2: 3, product3: 7 },
    { name: "4", product1: 4, product2: 6, product3: 2 },
    { name: "5", product1: 3, product2: 8, product3: 5 },
    { name: "6", product1: 5, product2: 3, product3: 6 },
    { name: "7", product1: 2, product2: 7, product3: 4 },
    { name: "8", product1: 7, product2: 2, product3: 6 },
    { name: "9", product1: 9, product2: 1, product3: 5 },
  ];

  const replicationsDropDown = useSelector((state) => state?.dashboard?.replications ?? []) ?? [];

  const durationOptions = [
    {
      label: "30 mins",
      value: 30,
    },
    {
      label: "1 hr",
      value: 60,
    },
    {
      label: "6 hrs",
      value: 360,
    },
    {
      label: "24 hrs",
      value: 1440,
    },
    {
      label: "7 days",
      value: 10080,
    },
  ];

  const incomingMutation = useSelector((state) => state?.dashboard?.incomingMutation ?? []) ?? [];

  const incomingTopics = useSelector((state) => state?.dashboard?.incomingTopics ?? []) ?? [];

  const outgoingMutation = useSelector((state) => state?.dashboard?.outgoingMutation ?? []) ?? [];

  const outgoingTopics = useSelector((state) => state?.dashboard?.outgoingTopics ?? []) ?? [];

  const currentReplication = useSelector((state) => state?.dashboard?.currentReplication ?? '') ?? '';

  const currentDuration = useSelector((state) => state?.dashboard?.currentDuration ?? -1) ?? -1;

  const cpuMetrics = useSelector((state) => state?.dashboard?.cpuMetrics ?? []) ?? [];

  const memoryMetrics = useSelector((state) => state?.dashboard?.memoryMetrics ?? []) ?? [];

  const currentDurationRef = useRef(currentDuration);

  const currentReplicationRef = useRef(currentReplication);

  const dispatch = useDispatch();

  const navigate = useNavigate()

  useEffect(() => {
    currentDurationRef.current = currentDuration;
    currentReplicationRef.current = currentReplication;
  }, [currentDuration, currentReplication]);

  useEffect(() => {
    initMethods();

    const intervalId = setInterval(() => {
      const duration = currentDurationRef.current;
      const replication = currentReplicationRef.current;

      if (replication && duration > 0) {
        dispatch(getIncomingOutgoingMutations(replication, duration, false));
        dispatch(getOSMetrics(duration, false));
      }
    }, 30 * 1000);

    return () => clearInterval(intervalId);
  }, []);

  const initMethods = () => {
    dispatch(getAllReplication())
  }

  const onClickLoadMore = () => {
    let item = [...liveActivity]

    let item2 = [
      {
        activity: "Activity 1",
        description: "Check for datasource to replication",
        link: "/main/replication",
        status: "error",
      },
      {
        activity: "Activity 1",
        description: "Check for datasource to replication",
        link: "/main/replication",
        status: "error",
      },
      {
        activity: "Activity 1",
        description: "Check for datasource to replication",
        link: "/main/replication",
        status: "inprogress",
      },
      {
        activity: "Activity 1",
        description: "Check for datasource to replication",
        link: "/main/replication",
        status: "inprogress",
      },
      {
        activity: "Activity 1",
        description: "Check for datasource to replication",
        link: "/main/replication",
        status: "inprogress",
      }
    ]

    item = [...item, ...item2];

    setLiveActivity(item)
  }

  useEffect(() => {
    if (currentReplication && currentDuration > 0) {
      dispatch(getIncomingOutgoingMutations(currentReplication, currentDuration, true));
      dispatch(getOSMetrics(currentDuration, true));
    }
  }, [currentReplication, currentDuration]);

  const metricsInterval = () => {
    setInterval(() => {
      if (currentReplication && currentDuration > 0) {
        dispatch(getIncomingOutgoingMutations(currentReplication, currentDuration, false));
        dispatch(getOSMetrics(currentDuration, false));
      }

    }, 30 * 1000)
  }

  return (
    <div>
      <div className="dashboard-top-container">
        <DashboardCard
          color={Colors.GREEN}
          count={
            incomingMutation && Array.isArray(incomingMutation) && incomingMutation.length > 0
              ? incomingMutation[incomingMutation.length - 1][incomingTopics[0]] / 30 : "-"}
          description={Strings.mutationPerSecond}
          icon={'mutations'}
        />
        <DashboardCard
          color={Colors.PRIMARY_COLOR}
          count={`-`}
          description={Strings.bytesPerSecond}
          icon={Assets.Icons.bytes_second}
        />
        <DashboardCard
          color={Colors.YELLOW}
          count={replicationsDropDown.length}
          description={Strings.activeReplication}
          icon={Assets.Icons.active_replication}
        />
        <DashboardCard
          color={Colors.RED}
          count={`1`}
          description={Strings.failuresReplication}
          icon={Assets.Icons.failure_replication}
          className={'cursor-pointer'}
          onClick={() => navigate('/main/error-replication')}
        />
      </div>

      <div className="row mt-4 ms-1 w-100">
        <div className="col-8">
          <label className="dashboard-title">{Strings.replication}</label>
          <div className="row">
            <Select
              className="col-6"
              placeholder={Strings.replication}
              options={replicationsDropDown}
              value={replicationsDropDown.find(it => it.value === currentReplication)}
              onChange={(e) => dispatch(saveCurrentReplication(e?.value))} />

            <Select
              className="col-6"
              placeholder={Strings.duration}
              options={durationOptions}
              value={durationOptions.find(it => it.value === currentDuration)}
              onChange={(e) => dispatch(saveCurrentDuration(e?.value ?? -1))} />
          </div>

          <div className="cart-container">
            <Card>
              <div className="chart-text-container">
                <label className="chart-title">Incoming Mutations</label>
                {/* <label className="chart-description">Secondary Text</label> */}
              </div>
              <hr />
              <div className="chart-ui-container">
                <IncomingMessageChart
                  data={incomingMutation}
                  topics={incomingTopics}
                  hasDays={currentDuration > 1440} />
              </div>
            </Card>
            <Card>
              <div className="chart-text-container">
                <label className="chart-title">Outgoing Mutations</label>
                {/* <label className="chart-description">Secondary Text</label> */}
              </div>
              <hr />
              <div className="chart-ui-container">
                <OutgoingAndMemoryChart
                  data={outgoingMutation}
                  topics={outgoingTopics}
                  hasDays={currentDuration > 1440} />
              </div>
            </Card>
          </div>

          <label className="dashboard-title mt-3">{Strings.osMetrics}</label>
          <div className="cart-container">
            <Card>
              <div className="chart-text-container">
                <label className="chart-title">CPU</label>
                {/* <label className="chart-description">Secondary Text</label> */}
              </div>
              <hr />
              <div className="chart-ui-container">
                <CPUChart data={cpuMetrics}
                  hasDays={currentDuration > 1440} />
              </div>
            </Card>
            <Card>
              <div className="chart-text-container">
                <label className="chart-title">Memory</label>
                {/* <label className="chart-description">Secondary Text</label> */}
              </div>
              <hr />
              <div className="chart-ui-container">
                <OutgoingAndMemoryChart
                  data={memoryMetrics}
                  topics={['memory']}
                  hasDays={currentDuration > 1440} />
              </div>
            </Card>
          </div>
        </div>
        <div className="col-4">
          <label className="dashboard-title">{Strings.replicationsActivity}</label>
          <div className="mt-2">
            {liveActivity.map((it, index) => {
              return (
                <div key={`${index + 1}`}>
                  <DashboardLiveActivity item={it} index={index} />
                </div>
              )
            })}
          </div>
          <div className="load-more-container">
            <label className="load-more" onClick={() => onClickLoadMore()}>Load More</label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

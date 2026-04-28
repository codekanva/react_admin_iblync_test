import { ChakraProvider } from "@chakra-ui/react";
import React from "react";
import "react-datepicker/dist/react-datepicker.css";
import ReactDOM from "react-dom/client";
import "react-notifications/lib/notifications.css";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import "./index.css";
import { persistor, store } from "./redux/store";
import reportWebVitals from "./reportWebVitals";
import "./root.scss";
import AppRoutes from "./routes";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <ChakraProvider>
        <AppRoutes />
      </ChakraProvider>
    </PersistGate>
  </Provider>
);

reportWebVitals();

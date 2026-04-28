import React, { useRef } from "react";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import Loader from "../components/loader";
import RightDrawer from "../components/rightSideDrawer";
import Toast from "../components/toast";
import "../index.css";
import { toCamelCase } from "../utils";
import PrivateRoute from "./privateRoute";
import routes from "./routes";
const AppRoutes = () => {
  const loaderRef = useRef(null);

  const getReactElement = (route) => {
    let screen = toCamelCase(route);
    return React.createElement(require(`../screens/${screen}`).default);
  };

  const getLayout = (route, screen, title, description) => {
    let layout = toCamelCase(route);
    const LayoutComponent = require(`../layouts/${layout}`).default;
    return (
      <LayoutComponent title={title} description={description}>
        {getReactElement(screen)}
      </LayoutComponent>
    );
  };

  return (
    <div>
      <Router>
        <Routes>
          {routes.map(
            (
              { layout = "", path, childrens, component = "", init = "" },
              index
            ) => {
              if (childrens) {
                return childrens.map(
                  ({ screen, childPath, title = "", description = "" }, i) => {
                    return (
                      <Route
                        key={`${index}_${i}`}
                        path={`${path}${childPath}`}
                        element={
                          <PrivateRoute
                            element={getLayout(
                              layout,
                              screen,
                              title,
                              description
                            )}
                          />
                        }
                      />
                    );
                  }
                );
              } else {
                return path === "*" ? (
                  <Route
                    key={"page_404"}
                    path={path}
                    element={getReactElement(component)}
                  />
                ) : path === "/no-permission" ? (
                  <Route
                    key={"page_no_permission"}
                    path={path}
                    element={getReactElement(component)}
                  />
                ) : (
                  <Route
                    key={`init_${path}`}
                    path={path}
                    element={<Navigate to={init} />}
                  />
                );
              }
            }
          )}
        </Routes>
      </Router>
      <Loader ref={loaderRef} />
      <RightDrawer />
      <Toast />
    </div>
  );
};

export default AppRoutes;

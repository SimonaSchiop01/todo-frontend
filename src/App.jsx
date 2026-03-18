import React from "react";
import store from "./store"
// import { TodoWrapper } from "./components/TodoWrapper";

import { Provider } from "react-redux";
import "./index.css";
import { Home } from "./pages/Home";

const App= () => {
  return(
        <Provider store={store}>
            {/* <TodoWrapper /> */}
            <Home/>
        </Provider>
  )
};

export default App;


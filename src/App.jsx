import { Route, Switch, Redirect } from "react-router-dom";

import "./App.css";
// eslint-disable-next-line import/extensions
import PageNotFound from "./components/commons/PageNotFound";
import Product from "./components/Product";
import ProductList from "./components/ProductList";

const App = () => (
  <Switch>
    <Route exact component={ProductList} path="/products" />
    <Route exact component={Product} path="/products/:slug" />
    <Redirect exact from="/" to="/products" />
    <Route exact component={PageNotFound} path="*" />
  </Switch>
);

export default App;

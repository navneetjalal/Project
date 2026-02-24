import "./App.css";
import AuthManager from "./AuthManager";
import Register from "./Register";
import AppRouter from "./AppRouter";
import Login from "./Login.jsx";

function App() {
  return (
    <AuthManager
      Login={Login}
      Register={Register}
      Router={AppRouter}
    />
  );
}

export default App;

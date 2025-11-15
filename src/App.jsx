import { Route, Router, Routes } from "react-router";
import Login from "./Pages/Login";
import LogOut from "./Pages/LogOut";
import Profile from "./Pages/Profile";

function App() {
  return (
    <>

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<LogOut />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>

    </>
  );
}

export default App;

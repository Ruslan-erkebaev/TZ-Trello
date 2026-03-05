import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { LoginPage } from "./pages/LoginPage";
import { BoardPage } from "./pages/BoardPage";

function App() {
  const isAuth = useSelector((state) => state.auth.isAuth);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={!isAuth ? <LoginPage /> : <Navigate to="/board" />}
        />

        <Route
          path="/board"
          element={isAuth ? <BoardPage /> : <Navigate to="/login" />}
        />

        <Route path="/" element={<Navigate to="/board" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "../src/components/layout";
import Login from "../src/pages/Login";
import Home from "../src/pages/Home";
import Produtos from "../src/pages/Produtos";
import Entradas from "../src/pages/Entradas";
import Saidas from "../src/pages/Saidas";
import Movimentaçao from "../src/pages/Movimentaçao";
import Relatorio from "../src/pages/Relatorio";
import Home_fail from "./pages/Home-fail";

function PrivateRoute({ children }) {
  const isAuth = localStorage.getItem("auth") === "true";
  return isAuth ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/Home"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />
          <Route
            path="/Home_fail"
            element={
              <PrivateRoute>
                <Home_fail/>
              </PrivateRoute>
            }
          />
          <Route
            path="/Produtos"
            element={
              <PrivateRoute>
                <Produtos />
              </PrivateRoute>
            }
          />
          <Route
            path="/Entradas"
            element={
              <PrivateRoute>
                <Entradas />
              </PrivateRoute>
            }
          />
          <Route
            path="/Saidas"
            element={
              <PrivateRoute>
                <Saidas />
              </PrivateRoute>
            }
          />
          <Route
            path="/Movimentaçao"
            element={
              <PrivateRoute>
                <Movimentaçao />
              </PrivateRoute>
            }
          />
          <Route
            path="/Relatorio"
            element={
              <PrivateRoute>
                <Relatorio />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
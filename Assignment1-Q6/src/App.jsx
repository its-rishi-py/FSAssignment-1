import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";
import "./App.css";
const isAuthenticated = true;
const ProtectedRoute = ({ children }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};
const Login = () => <h2>Login Page</h2>;
const Dashboard = () => <h2>Dashboard</h2>;
const Projects = () => <h2>Projects</h2>;
const Tasks = () => <h2>Tasks</h2>;
function App() {
  return (
    <BrowserRouter>
      <AppBar position="static">
        <Toolbar className="toolbar">
          <Typography variant="h6">ProjectTool</Typography>
          <div className="menu">
            <Button color="inherit" href="/dashboard">Dashboard</Button>
            <Button color="inherit" href="/projects">Projects</Button>
            <Button color="inherit" href="/tasks">Tasks</Button>
          </div>
        </Toolbar>
      </AppBar>
      <Container className="content">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/projects"
            element={
              <ProtectedRoute>
                <Projects />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tasks"
            element={
              <ProtectedRoute>
                <Tasks />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}
export default App;
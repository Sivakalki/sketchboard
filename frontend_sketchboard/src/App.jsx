import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Dashboard from "./pages/dashboard"
import { MainContent } from "./components/MainContent";
import MarkdownEditorPage from "./components/EditorPage";
import DocumentViewer from "./components/ViewerDoc";
import DocumentEditor from "./components/EditorDoc";
import AppLayout from "./components/AppLayout";
import LandingPage from "./components/LandingPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/signup" element={<Signup />} />

        <Route path="/login" element={<Login />} />
        <Route element={<AppLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/:category" element={<MainContent />} />
          <Route path="/document/view/:id" element={<DocumentViewer />} />
          <Route path="/document/edit/:id" element={<DocumentEditor />} />
          <Route path="/add-new/:category" element={<MarkdownEditorPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

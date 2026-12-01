import { createElement, lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter as Router,
  Navigate,
  Routes,
  Route,
} from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

import { AuthSessionInitializer } from "./Session.jsx";
import { SignIn } from "./SignIn.jsx";
import { SignUp } from "./SignUp.jsx";
import {Protected} from "./Protected.jsx";
// import {AddForm} from "./AddForm";
// import {UpdateForm} from "./UpdateForm"

const homePage = lazy(() => import("./Home.jsx"));
const studentsPage = lazy(() => import("./Student.jsx"));


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      {/*initialize session*/}
      <AuthSessionInitializer />

      <ToastContainer
        position="top-left"
        theme="colored"
        hideProgressBar={true}
        autoClose={2500}
      />

      <Suspense fallback={<p>Loading...</p>}>
        <Routes>
          <Route path="/" element={createElement(homePage)} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          <Route element={<Protected />}>
            <Route path="/dashboard" element={createElement(studentsPage)} />
            {/* <Route path="/add" element={<AddForm />} /> */}
            {/* <Route path="/update/:id" element={<UpdateForm />} /> */}
          </Route>

          <Route path="/logout" element={createElement(homePage)} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  </StrictMode>
);
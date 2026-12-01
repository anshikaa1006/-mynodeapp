// import { lazy, StrictMode, Suspense } from "react";
// import { createRoot } from 'react-dom/client';
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import './index.css'

// /* eslint-disable react-refresh/only-export-components */
// const Home = lazy(() => import("./Home"));
// const StudentsApp = lazy(() => import("./StudentApp"));
// const AddForm = lazy(() => import("./AddForm"));
// const UpdateForm = lazy(() => import("./UpdateForm"));

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <BrowserRouter>
//       <ToastContainer position="top-right" autoClose={2000} />
//       <Suspense fallback={<p>Loading...</p>}>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Navigate to="/students" replace />} />
//           <Route path="/students" element={<StudentsApp />} />
//           <Route path="/add" element={<AddForm />} />
//           <Route path="/update/:id" element={<UpdateForm />} />
//           <Route path="/logout" element={<Navigate to="/" replace />} />
//         </Routes>
//       </Suspense>
//     </BrowserRouter>
//   </StrictMode>
// );
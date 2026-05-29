import "./App.css";
import Modal from "./components/Modal";
import { useState } from "react";
import ServiceAndPlans from "./pages/ServiceAndPlans";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router";
import BookYourService from "./pages/BookYourService.jsx";

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <BrowserRouter>
      <>
        <Routes>
          <Route path="/" element={<Home onProjectClick={openModal} />} />
          <Route path="/serviceandplans" element={<ServiceAndPlans />} />
          <Route path="/bookyourservice" element={<BookYourService />} />
        </Routes>
        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          project={selectedProject}
        />
      </>
    </BrowserRouter>
  );
}

export default App;

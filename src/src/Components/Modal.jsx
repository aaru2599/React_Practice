import React, { useState } from "react";
import { ModalPage } from "./ModalPage";

function Modal() {
  // Step 1: Create a state variable isOpen and setIsOpen using useState
  const [isOpen, setIsOpen] = useState(false);
  // Step 2: Create functions handleOpen and handleClose to toggle modal visibility

  const handleOpen = () => {
    setIsOpen(true);
  };
  const handleClose = () => {
    setIsOpen(false);
  };
  return (
    <div style={{ textAlign: "center", padding: "50px", height: "100vh" }}>
      <h1>Modal Popup</h1>

      <button
        style={{ padding: "10px", cursor: "pointer" }}
        onClick={handleOpen}
      >
        Open Modal
      </button>
      {isOpen && <ModalPage handleClose={handleClose} isOpen={isOpen} />}
      {/* Step 4: Conditionally render the modal when isOpen is true */}
      {/* Modal should close when clicking the backdrop or the Close button */}
      {/* Modal content should not close when clicking inside */}
    </div>
  );
}

export default Modal;

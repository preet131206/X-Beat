import React, { useState } from "react";
import LoginModal from "./LoginModal";
import Signup from "./Signup";

const AuthModal = ({ onClose }) => {
    console.log("AuthModal rendered");
  const [activeModal, setActiveModal] = useState("login");
  console.log("activeModal:");
  

  return (      
    <>
      {activeModal === "login" && (
        <LoginModal
          onClose={onClose}
          openSignup={() => setActiveModal("signup")}
        />
      )}

      {activeModal === "signup" && (
        <Signup
          onClose={onClose}
          openLogin={() => setActiveModal("login")}
        />
      )}
    </>
  );
};

export default AuthModal;

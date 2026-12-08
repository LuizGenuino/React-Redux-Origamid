// import React, { useContext } from "react";
// import { UserContext } from "../contexts/UserContext";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRouter = ({ children }) => {
  // const { login } = useContext(UserContext)

  const { data } = useSelector((state) => state.user);

  if (data) {
    return children;
  }

  if (!data) {
    return <Navigate to="/login" />;
  }

//   if (login === true) {
//     return children;
//   }

//   if (login === false) {
//     return <Navigate to="/login" />;
//   }

  return <></>;
};

export default ProtectedRouter;

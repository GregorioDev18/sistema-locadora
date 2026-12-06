import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

import MainHeader from "../components/header/MainHeader";
import MainContainer from "../components/MainContainer";

function MainLayout() {
  return (
    <>
      <MainHeader />

      <MainContainer>
        <Outlet />
      </MainContainer>
    </>
  );
}

export default MainLayout;

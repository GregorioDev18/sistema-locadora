import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

import MainHeader from "../components/header/MainHeader";
import MainContainer from "../components/MainContainer";
import MainFooter from "../components/footer/MainFooter";

function MainLayout() {
  return (
    <>
      <MainHeader />
      <MainContainer>
        <Outlet />
      </MainContainer>
      <MainFooter />
    </>
  );
}

export default MainLayout;

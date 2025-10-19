import React from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from './Routes/NavBar';
import HeaderSection from "./main_files/headersection";
import Articles from "./main_files/articles";
import Tutorials from "./main_files/tutorial";
import Newsletter from "./main_files/newsletter";
import Footer from "./main_files/footer";
import Login from './Routes/Login';
import SignUp from './Routes/Sign-up';
import Plan from './Routes/Plan';
import Payment from './Routes/Payment';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={
          <>
            <NavBar />
            <HeaderSection />
            <Articles />
            <Tutorials />
            <Newsletter />
            <Footer />
          </>
        } />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
  <Route path="/pricing" element={<Plan />} />
        <Route path="/payment" element={<Payment />} />
      </Routes>
    </div>
  );
}

export default App;

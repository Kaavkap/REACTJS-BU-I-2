import React from "react";
import Header from './components/Header/Header'
import Navigation from './components/Navigation/Navigation'
import Content from './components/Content/Content'
import Footer from './components/Footer/Footer'
import DataBindingEx1 from "./bindingData/DataBindingEx1";
import DataBindingEx2 from "./bindingData/DataBindingEx2";
import EventHandlingEx1 from "./EventHandling/EventHandlingEx1";
import EventHandlingEx2 from "./EventHandling/EventHandlingEx2";
import EventHandlingEx3 from "./EventHandling/EventHandlingEx3";
import UseStateEx1 from "./hook/useState/UseStateEx1";
import UseStateEx2 from "./hook/useState/UseStateEx2";
import CarColorEx from "./hook/useState/CarColorEx";
import Glasses from "./btvn-state-25/Glasses";

// LƯU Ý: sau này thêm component vào đây
const App = () => {
  return (
    <div>
      {/* <Header />
      <div className="h-screen flex">
        <Navigation />
        <Content />
      </div>
      <Footer /> */}

      {/* Binding data */}
      {/* Ví dụ 1: input binding */}

      {/* <DataBindingEx1 /> */}

      {/* Ví dụ 2: Hiển thị danh sách sinh viên */}
      {/* <DataBindingEx2 /> */}

      {/* Event handling */}
      {/* Ví dụ 1: thay đổi số đếm */}
      {/* <EventHandlingEx1 /> */}

      {/* Ví dụ 2: form submit */}
      {/* <EventHandlingEx2 /> */}

      {/* ví dụ 3: other event */}
      {/* <EventHandlingEx3 /> */}

      {/* {hook: useState} */}
      {/* <UseStateEx1 />
      <UseStateEx2 />
      <CarColorEx /> */}
      <Glasses/>
    </div>
  );
};

export default App;

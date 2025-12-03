import React, { useContext } from "react";
import Profile from "./components/Profile";
import Intro from "./components/Intro";
import UserContext from "./context/UserContext";

function App() {
  const { setUser } = useContext(UserContext);
  const loginHandler = () => {
    setUser({
      name: "Khushi",
      email: "khushi@gmail.com",
      img: "https://plus.unsplash.com/premium_photo-1670282393309-70fd7f8eb1ef?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z2lybHxlbnwwfHwwfHx8MA%3D%3D",
    });
  };

  return (
    <div>
      <div className="w-screen border-b-2 border-neutral-200 p-2">
        <div className="md:w-[60%] mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-semibold">Context Api</h1>
          <button
            onClick={loginHandler}
            className="bg-black text-white font-semibold rounded-lg py-2 px-5 cursor-pointer">
            Log in
          </button>
        </div>
      </div>

      <div className="md:w-[60%] mx-auto flex justify-center items-center h-40">
        <Intro />
      </div>

      <div className="md:w-[60%] mx-auto flex justify-center items-center h-100">
        <Profile />
      </div>
    </div>
  );
}

export default App;

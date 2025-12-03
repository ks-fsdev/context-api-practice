import React, { useContext } from "react";
import UserContext from "../context/UserContext";

function Intro() {
  let { user } = useContext(UserContext);
  //   data directly acessible here

  if (!user) return <h1>You're not logged in</h1>;
  return (
    <div className="flex items-center justify-center gap-3 w-[50%] mx-auto">
      <img
        src={user.img}
        alt=""
        className="h-30 w-30 object-cover rounded-full"
      />

      <div className="">
        <h1 className="text-xl font-semibold capitalize">{user.name}</h1>
        <h1 className="text-lg font-light text-neutral-600">{user.email}</h1>
      </div>
    </div>
  );
}

export default Intro;

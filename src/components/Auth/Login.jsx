import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const formSumit = async (e) => {
    e.preventDefault();
    setEmail("");
    setPassword("");
  };
  return (
    <>
      <div className="flex h-screen w-screen items-center justify-center">
        <div className="border border-emerald-600 p-20 rounded-xl">
          <form
            className="flex flex-col items-center justify-center"
            onSubmit={(e) => {
              formSumit(e);
            }}
          >
            <input
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              className="border-2 border-emerald-600 rounded-full py-2 px-5 text-xl outline-none bg-transparent placeholder:text-gray-400"
              type="text"
              placeholder="Username"
            />
            <input
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              required
              className="border-2 border-emerald-600 rounded-full py-2 px-5 text-xl outline-none mt-3 bg-transparent placeholder:text-gray-400"
              type="password"
              placeholder="Password"
            />
            <button
              className=" bg-emerald-600 rounded-full py-2 px-5 text-xl outline-none mt-3 placeholder:text-gray-500"
              type="submit"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;

import { useState } from "react";

export const SideBarExam = () => {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  return (
      <div className={dark ? "bg-gray-900 text-white " : "bg-gray-100 text-black"}>
    <div className="flex ">
    

      {/* Sidebar */}
      <div
        className={`bg-gray-800 text-white w-64 min-h-screen p-5 flex flex-col gap-6 fixed top-0 left-0 transform
        ${open ? "translate-x-0" : "-translate-x-full"}
        transition-transform duration-300 md:translate-x-0 md:static`}
      >
        <h1 className="text-2xl font-bold mb-4">MyApp</h1>

        <nav className="flex flex-col gap-3">
          <button className="p-3 rounded-lg hover:bg-gray-700 text-left">Home</button>
          <button className="p-3 rounded-lg hover:bg-gray-700 text-left">Profile</button>
          <button className="p-3 rounded-lg hover:bg-gray-700 text-left">Settings</button>
          <button className="p-3 rounded-lg hover:bg-gray-700 text-left">About</button>
        </nav>
      </div>

      {/*Mobile Toggle Button*/}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-900 text-white px-3 py-2 rounded-lg"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>

            {/* Main Content */}
      <div className="md:ml-64 flex flex-col min-h-screen p-4">

            {/* Top Right Logo */}
      <div className="w-full flex justify-end p-4 ">
        <div className="flex items-center gap-2 cursor-pointer">
          <img
            src="/1322.jpg"
            alt="Logo"
            className="w-10 h-10 object-cover rounded-full shadow"
          />
          {/* <span className="text-xl font-semibold text-gray-900">
            MyApp
          </span> */}
        </div>
        {/* Dark Mode */}
          <button onClick={() => setDark(!dark)} className="bg-gray-800 rounded-xl text-white ml-2 px-2 py-3 hover:bg-gray-700 transition">{dark ? "Light Mode" : "Dark Mode"}</button>
      </div>

          

        {/* Hero Section */}
        <section className="flex flex-col items-start justify-center p-9 flex-1">
          <h2 className={`${dark ? "text-white" : "text-gray-900"} text-4xl md:text-5xl font-bold text-gray-900 animate-pulse`}>
            Welcome to MyApp
          </h2>

          <p className="mt-4 text-lg text-gray-700 animate-fadeIn ">
            A clean and simple responsive layout built with React & Tailwind CSS.
          </p>

          <button className="mt-6 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition">
            Get Started
          </button>
        </section>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10">

              <div className="p-6 bg-gray-800 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition">
              <h3 className="text-xl text-white font-semibold">Users</h3>
              <p className="text-white mt-2">1,245 total users</p>
              </div>

              <div className="p-6 bg-gray-800 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition">
              <h3 className="text-xl text-white font-semibold">Sales</h3>
              <p className="text-white mt-2">$3,500 this week</p>
              </div>

              <div className="p-6 bg-gray-800 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition">
              <h3 className="text-xl text-white font-semibold">Messages</h3>
              <p className="text-white mt-2">87 unread messages</p>
              </div>
        </div>

        {/* Footer */}
        
        <footer className="bg-gray-900 text-white text-center static py-4">
          <p className="text-sm">© 2025 MyApp. All Rights Reserved.</p>
        </footer>
  
      </div>
      </div>
    </div>
  );
}
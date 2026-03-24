import React from "react";
import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10 flex flex-col items-center">
        <img src="/images/profile.jpg" alt="Md Mustafa" className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-gray-700 shadow-lg"/>
        <h1 className="text-4xl font-bold">Md Mustafa</h1>
        <p className="text-gray-400">AI Developer | Android Projects | System Builder</p>
      </motion.div>

      <div className="bg-gray-900 rounded-2xl p-6 mb-8 shadow-lg">
        <h2 className="text-2xl font-semibold mb-3">About Me</h2>
        <p className="text-gray-300">Passionate tech student building AI and Android-based systems.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gray-900 rounded-2xl p-5 shadow-lg">
          <img src="/images/ai-assistant.jpg" className="rounded-xl mb-4 w-full h-48 object-cover"/>
          <h3 className="text-xl font-bold">Offline AI Assistant</h3>
        </div>

        <div className="bg-gray-900 rounded-2xl p-5 shadow-lg">
          <img src="/images/attendance-system.jpg" className="rounded-xl mb-4 w-full h-48 object-cover"/>
          <h3 className="text-xl font-bold">Smart Attendance System</h3>
        </div>
      </div>

      <div className="text-center mt-8">
        <a href="/resume.pdf" className="bg-white text-black px-6 py-2 rounded-xl">Download Resume</a>
      </div>
    </div>
  );
}

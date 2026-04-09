'use client'

import { useEffect } from "react";
import { useState } from "react";

export default function Home() {

  const [openProject, setOpenProject] = useState<string | null>(null);
  useEffect(() => {
  const sections = document.querySelectorAll('.fade-in-section');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.2 }
  );

  sections.forEach((section) => observer.observe(section));

  return () => observer.disconnect();
}, []);

  return (
    <main className="min-h-screen bg-[#ffb8c7] text-[#ffffff]">

      {/* HERO SECTION */}
    <section className="w-full min-h-screen flex flex-col md:flex-row items-center justify-between px-10 md:px-20">

  {/* LEFT */}
  <div
  className="relative animate-fadeUp"
  style={{ animationDelay: "0.2s" }}
  > 

    <h1 className="text-[300px] md:text-[120px] lg:text-[160px] font-extrabold text-white tracking-[-3px] leading-[0.75]">
      THANIA <br /> MATHEWS
    </h1>

    <p className="mt-4 text-[20px] md:text-[28px] lg:text-[36px] font-extrabold text-black tracking-[-1px] leading-[0.8]">
      JUNIOR FRONT END <br /> DEVELOPER
    </p>

    <p className="mt-4 text-[20px] md:text-[28px] lg:text-[18px] text-black tracking-[-1px] leading-[0.8]">
      Designing experiences that are simple, intuitive and meaningful
    </p>

  </div>

  {/* RIGHT IMAGE */}
    <div
  className="mt-12 md:mt-0 animate-slideInRight"
  style={{ animationDelay: "0.6s" }}
  >
    <img
      src="/profile2.png"
      alt="Thania"
      className="w-[80vw] md:w-[50vw] max-w-[900px]"
    />
  </div>

</section>

{/* ABOUT SECTION (FULL WIDTH OVERLAP) */}
<section className="fade-in-section w-full bg-white text-black relative -mt-32 md:-mt-48 px-10 md:px-20 py-16">

  <div className="grid md:grid-cols-2 gap-10 items-start">

    {/* LEFT: ABOUT TEXT */}
    <div className="animate-fadeUp" style={{ animationDelay: "0.2s" }}>
      <h2 className="text-5xl font-bold mb-6">
        About Me
      </h2>

      <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
        I’m a passionate Junior Frontend Developer who loves creating clean,
        modern and meaningful digital experiences. I enjoy turning ideas into
        beautiful, functional interfaces, with a strong focus on simplicity,
        usability and design.

        <br /><br />

        I’m especially interested in the space where creativity meets technology,
        where I can combine my eye for design with my development skills to build
        engaging, user-friendly applications. Through my work, I aim to create
        experiences that not only work well, but feel intuitive and enjoyable to use.

        <br /><br />

        I’m constantly learning, exploring new tools, and refining my skills to grow
        as both a developer and a designer.
      </p>
    </div>

    {/* RIGHT: CONTACT INFO */}
    <div className="flex flex-col md:items-end mt-12 md:mt-24 md:pr-10 animate-slideInRight" style={{ animationDelay: "0.4s" }}>

      <div className="space-y-8 text-right max-w-xs">

        <div>
          <p className="text-2xl font-bold text-pink-400 uppercase tracking-wider">
            LinkedIn
          </p>
          <a
            href="https://www.linkedin.com/in/thania-mathews"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl text-gray-800 break-all hover:text-pink-500 underline transition"
            >
            www.linkedin.com/in/thania-mathews
          </a>
        </div>

        <div>
          <p className="text-2xl font-bold text-pink-400 uppercase tracking-wider">
            Email
          </p>
          <p className="text-xl text-gray-800">
            mathewsthaania@gmail.com
          </p>
        </div>

        <div>
          <p className="text-2xl font-bold text-pink-400 uppercase tracking-wider">
            Phone Number
          </p>
          <p className="text-xl text-gray-800">
            +27 79 426 6847
          </p>
        </div>

      </div>

    </div>

  </div>

</section>

{/* SKILLS SECTION */}
<section className="w-full px-10 md:px-20 py-20 text-white bg-white/90 backdrop-blur-sm">

  <h2 className="text-5xl font-bold mb-12 text-[#ffb8c7]">
    Skills
  </h2>

  <div className="grid md:grid-cols-3 gap-10">

    {/* FRONTEND */}
    <div>
      <h3 className="text-xl font-bold mb-4 text-[#ffb8c7]">Frontend</h3>
      <div className="flex flex-wrap gap-3">
        <span className="bg-[#ffb8c7] text-white px-4 py-2 rounded-full hover:scale-105 hover:bg-[#ff6f91] hover:text-white transition duration-300">
          React
        </span>
        <span className="bg-[#ffb8c7] text-white px-4 py-2 rounded-full hover:scale-105 hover:bg-[#ff6f91] hover:text-white transition duration-300">
          JavaScript
        </span>
        <span className="bg-[#ffb8c7] text-white px-4 py-2 rounded-full hover:scale-105 hover:bg-[#ff6f91] hover:text-white transition duration-300">
          HTML
        </span>
        <span className="bg-[#ffb8c7] text-white px-4 py-2 rounded-full hover:scale-105 hover:bg-[#ff6f91] hover:text-white transition duration-300">
          CSS
        </span>
        <span className="bg-[#ffb8c7] text-white px-4 py-2 rounded-full hover:scale-105 hover:bg-[#ff6f91] hover:text-white transition duration-300">
          XML
        </span>
      </div>
    </div>

    {/* MOBILE */}
    <div>
      <h3 className="text-xl font-bold mb-4 text-[#ffb8c7]">Mobile</h3>
      <div className="flex flex-wrap gap-3">
        <span className="bg-[#ffb8c7] text-white px-4 py-2 rounded-full hover:scale-105 hover:bg-[#ff6f91] hover:text-white transition duration-300">
          Kotlin
        </span>
        <span className="bg-[#ffb8c7] text-white px-4 py-2 rounded-full hover:scale-105 hover:bg-[#ff6f91] hover:text-white transition duration-300">
          Android Studio
        </span>
      </div>
    </div>

    {/* DESIGN */}
    <div>
      <h3 className="text-xl font-bold mb-4 text-[#ffb8c7]">Design</h3>
      <div className="flex flex-wrap gap-3">
        <span className="bg-[#ffb8c7] text-white px-4 py-2 rounded-full hover:scale-105 hover:bg-[#ff6f91] hover:text-white transition duration-300">
          Figma
        </span>
        <span className="bg-[#ffb8c7] text-white px-4 py-2 rounded-full hover:scale-105 hover:bg-[#ff6f91] hover:text-white transition duration-300">
          Canva
        </span>
        <span className="bg-[#ffb8c7] text-white px-4 py-2 rounded-full hover:scale-105 hover:bg-[#ff6f91] hover:text-white transition duration-300">
          UI/UX
        </span>
      </div>
    </div>

  </div>

</section>

{/* PROJECTS */}
<section id="projects" className="fade-in-section w-full px-10 md:px-20 py-20">

  <h2 className="text-5xl font-bold text-white mb-10 animate-fadeUp" style={{ animationDelay: "0.2s" }}>
    Projects
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

    {/* Project 1 - CHACHING */}
    <div 
      onClick={() => setOpenProject("chaching")}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 overflow-hidden cursor-pointer"
    >

  {/* IMAGE */}
  <div className="relative w-full h-[260px] bg-pink-100 overflow-hidden group">
    <img
    src="/chaching.png"
    className="w-full h-[260px] object-cover"
    />
  </div>

  {/* CONTENT */}
  <div className="p-6">

    <h3 className="text-xl text-black font-bold mb-2">
      Cha-Ching App
    </h3>

    <p className="text-gray-600 text-sm mb-4">
      A full-featured Android mobile application built in Kotlin designed to help users track income
      and expenses, manage budgets, and gain insights into their financial habits.
      The application supports custom expense categories, receipt uploads, data filtering by date and
      category, and visual analytics through charts and dashboards.
      <br />
      <br />
      Developed using Firebase Authentication and Firestore for secure user management and real-time cloud
      data storage, ensuring scalability and cross-device data access.
      Implemented with a modular architecture and clean UI design following Material Design
      principles to ensure maintainability, usability, and performance.
      <br />
      <br />
      The app integrates gamification elements such as XP-based leveling, challenges, rewards,and spending
      streaks to motivate users, improve engagement, and encourage consistent budgeting habits.
    </p>

    {/* TECH */}
    <div className="flex flex-wrap gap-2 mb-4">
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Android Studio</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Kotlin</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">XML UI Design</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Firebase Authentication</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Firebase</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Git & GitHub</span>
    </div>

    {/* LINKS */}
    <div className="flex gap-4 text-sm font-medium">

      <a
        href="https://github.com/mathewsthania/Cha-ChingBudgetTrackingApp.git"
        target="_blank"
        onClick={(e) => e.stopPropagation()}
        className="text-black underline hover:text-pink-500 transition"
      >
        GitHub
      </a>

      <a
        href="https://youtu.be/Rz3QZJ16EeQ?si=UOH1skpC9DZUg4Lc"
        target="_blank"
        onClick={(e) => e.stopPropagation()}
        className="text-black underline hover:text-pink-500 transition"
      >
        App Overview
      </a>

    </div>

  </div>
</div>

    {/* Project 2 - QUALITY COPIERS WEBSITE */}
    <div 
      onClick={() => setOpenProject("qc-web")}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 overflow-hidden cursor-pointer"
    >

  {/* IMAGE */}
  <div className="relative w-full h-[260px] bg-pink-100 overflow-hidden group">
    <img
    src="/qualitycopiers1.png"
    className="w-full h-[260px] object-cover"
    />
  </div>

  {/* CONTENT */}
  <div className="p-6">

    <h3 className="text-xl text-black font-bold mb-2">
      Quality Copiers Website
    </h3>

    <p className="text-gray-600 text-sm mb-4">
      A responsive web-based quotation and invoice management system developed to support
      administrative and operational workflows for a small printing and office automation business.
      <br />
      <br />

      The web application enables business owners to manage employees, clients, quotations, invoices,
      payments, and reports through a centralised dashboard with secure role-based access.
      <br />
      <br />

      Built using ASP.NET MVC and Firebase services for authentication and real-time data synchronisation,
      with full integration to the Quality Copiers Android mobile application via a shared cloud backend.
      <br />
      <br />
      
    </p>

    {/* TECH */}
    <div className="flex flex-wrap gap-2 mb-4">
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">React</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">React.js</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Firebase</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Firebase Authentication</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Canva Web Design</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">GitHub Team Collaboration</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">JavaScript</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Cross-platform Development</span>
    </div>

    {/* LINKS */}
    <div className="flex gap-4 text-sm font-medium">

      <a
        href="https://github.com/zimkhitha-s/QualityCopiersMVC.git"
        target="_blank"
        onClick={(e) => e.stopPropagation()}
        className="text-black underline hover:text-pink-500 transition"
      >
        GitHub
      </a>

      <a
        href="https://youtu.be/7P8VJzxNccQ"
        target="_blank"
        onClick={(e) => e.stopPropagation()}
        className="text-black underline hover:text-pink-500 transition"
      >
        Website Overview | Before vs After Design
      </a>

    </div>

  </div>
</div>

{/* Project  3 - QUALITY COPIERS APP */}
    <div 
      onClick={() => setOpenProject("qc-app")}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 overflow-hidden cursor-pointer"
    >

  {/* IMAGE */}
  <div className="relative w-full h-[260px] bg-pink-100 overflow-hidden group">
    <img
    src="/qualitycopiers2.png"
    className="w-full h-[260px] object-cover"
    />
  </div>

  {/* CONTENT */}
  <div className="p-6">

    <h3 className="text-xl text-black font-bold mb-2">
      Quality Copiers App
    </h3>

    <p className="text-gray-600 text-sm mb-4">
      A cloud-based Android mobile application built in Kotlin to help a small business, Quality Copiers, 
      manage quotations, invoices, clients, employees, and payments on the go.
      <br />
      <br />
      The application supports secure role-based access, allowing owners to add and manage employees 
      and clients, create and send quotations and invoices, track payments, and monitor quotation
      statuses in real time.
      <br />
      <br />
      Developed using Firebase Authentication and Firestore for secure user management and real-time
      cloud data storage, ensuring scalability and seamless synchronisation with an integrated web-based
      management portal.
      <br />
      <br />
    </p>

    {/* TECH */}
    <div className="flex flex-wrap gap-2 mb-4">
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Android Studio</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Kotlin</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">XML UI Design</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Firebase Authentication</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Firebase</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Git & GitHub</span>
    </div>

    {/* LINKS */}
    <div className="flex gap-4 text-sm font-medium">

      <a
        href="https://github.com/zimkhitha-s/QualityCopiers"
        target="_blank"
        onClick={(e) => e.stopPropagation()}
        className="text-black underline hover:text-pink-500 transition"
      >
        GitHub
      </a>

      <a
        href="https://www.canva.com/design/DAG2pMwQmqM/9ZLudWY3RdFXDQkJ6v1SAQ/edit?utm_content=DAG2pMwQmqM&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton"
        target="_blank"
        onClick={(e) => e.stopPropagation()}
        className="text-black underline hover:text-pink-500 transition"
      >
        Canva Presentation | With live demo examples
      </a>

    </div>

  </div>
</div>

{/* Project  4 - HELLOHR */}
    <div 
      onClick={() => setOpenProject("hallohr")}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 overflow-hidden cursor-pointer"
    >

  {/* IMAGE */}
  <div className="relative w-full h-[260px] bg-pink-100 overflow-hidden group">
    <img
    src="/hallohr.png"
    className="w-full h-[260px] object-cover"
    />
  </div>

  {/* CONTENT */}
  <div className="p-6">

    <h3 className="text-xl text-black font-bold mb-2">
      HalloHR Web Design & Branding 
    </h3>

    <p className="text-gray-600 text-sm mb-4">
      A modern HR platform where I contributed to the branding and user interface design. 
      I worked on creating a cohesive visual identity and designing intuitive, user-friendly 
      layouts in Canva, ensuring a seamless experience across the platform. 
      <br />
      <br />
      The final product was developed by a dedicated developer, with my designs guiding the overall 
      look and feel of the website.
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
    </p>

    {/* TECH */}
    <div className="flex flex-wrap gap-2 mb-4">
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Canva UI Design</span>
    </div>

    {/* LINKS */}
    <div className="flex gap-4 text-sm font-medium">

      <a
        href="https://hallohr.co.za/home"
        target="_blank"
        onClick={(e) => e.stopPropagation()}
        className="text-black underline hover:text-pink-500 transition"
      >
        HelloHR Website
      </a>
    </div>

  </div>
</div>

{/* Project  5 - THEVAULT */}
    <div 
      onClick={() => setOpenProject("thevault")}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 overflow-hidden cursor-pointer"
    >

  {/* IMAGE */}
  <div className="relative w-full h-[260px] bg-pink-100 overflow-hidden group">
    <img
    src="/thevault.png"
    className="w-full h-[260px] object-cover"
    />
  </div>

  {/* CONTENT */}
  <div className="p-6">

    <h3 className="text-xl text-black font-bold mb-2">
      The Vault | Banking Website
    </h3>

    <p className="text-gray-600 text-sm mb-4">
      A modern banking web interface designed and developed using React, focused on
      creating a clean, intuitive and user-friendly experience for a payments platform.
      <br />
      <br />
      I designed and built key user interface components such as dashboards, transaction views
      and account management screens, with a strong emphasis on layout, visual hierarchy and ease of use.
      <br />
      <br />
      Particular attention was given to creating a seamless user journey, ensuring that
      complex financial information is presented in a simple and accessible way.
      The interface was designed to feel professional, minimal and trustworthy, aligning
      with the expectations of a digital banking experience.
      <br />
      <br />
    </p>

    {/* TECH */}
    <div className="flex flex-wrap gap-2 mb-4">
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">React</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">React.js</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Firebase</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Firebase Authentication</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Canva Web Design</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">GitHub Team Collaboration</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">JavaScript</span>
    </div>

    {/* LINKS */}
    <div className="flex gap-4 text-sm font-medium">

      <a
        href="https://github.com/ST10312227/Insy7314POE-Final"
        target="_blank"
        onClick={(e) => e.stopPropagation()}
        className="text-black underline hover:text-pink-500 transition"
      >
        GitHub
      </a>
    </div>

  </div>
</div>

{/* Project  6 - VENTURETRAVELS */}
    <div 
      onClick={() => setOpenProject("venturetravels")}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 overflow-hidden cursor-pointer"
    >

  {/* IMAGE */}
  <div className="relative w-full h-[260px] bg-pink-100 overflow-hidden group">
    <img
    src="/venturetravels.png"
    className="w-full h-[260px] object-cover"
    />
  </div>

  {/* CONTENT */}
  <div className="p-6">

    <h3 className="text-xl text-black font-bold mb-2">
      Venture Travels App
    </h3>

    <p className="text-gray-600 text-sm mb-4">
      Venture Travels is a modern Android mobile application designed to simplify travel planning.
      The app combines multiple travel-related features such as itinerary management, destination discovery,
      currency conversion, and weather updates into one easy-to-use platform. 
      <br />
      <br />
      Using AI-driven suggestions, users can receive personalized itineraries, travel tips,
      and recommendations based on their preferences, and location. The app reduces the need
      for multiple travel applications by offering a complete solution that works both online and offline.
      <br />
      <br />
      Its intuitive interface, multilingual support, and AI integration make it a practical travel companion for
      local and international travellers.
      <br />
      <br />
    </p>

    {/* TECH */}
    <div className="flex flex-wrap gap-2 mb-4">
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Android Studio</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Kotlin</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">XML UI Design</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Firebase Authentication</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Firebase</span>
      <span className="text-xs bg-pink-100 text-pink-500 px-3 py-1 rounded-full">Git & GitHub</span>
    </div>

    {/* LINKS */}
    <div className="flex gap-4 text-sm font-medium">

      <a
        href="https://github.com/mathewsthania/VentureTravels.git"
        target="_blank"
        onClick={(e) => e.stopPropagation()}
        className="text-black underline hover:text-pink-500 transition"
      >
        GitHub
      </a>

      <a
        href="https://www.youtube.com/watch?v=-181uAeHesE"
        target="_blank"
        onClick={(e) => e.stopPropagation()}
        className="text-black underline hover:text-pink-500 transition"
      >
        App Overview
      </a>
    </div>

  </div>
</div>

  </div>

</section>

    {/* UI/UX SECTION (FULL WIDTH LIKE ABOUT) */}
<section className="w-full bg-white text-black px-10 md:px-20 py-20">

  <div className="grid md:grid-cols-2 gap-10 items-start">

    {/* LEFT: TEXT */}
    <div className="animate-fadeUp" style={{ animationDelay: "0.2s" }}>
      <h2 className="text-5xl font-bold mb-6">
        UI / UX Work
      </h2>

      <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
        I enjoy designing clean, modern and intuitive user interfaces, with a strong focus
        on creating meaningful user experiences. Using tools like Figma and Canva, I
        translate ideas into visually engaging designs that are both functional and easy to use.
        <br />
        <br />
        My design approach is centred around simplicity, clarity and user flow. I pay close
        attention to layout, spacing, typography and visual hierarchy, ensuring that each
        interface feels cohesive and purposeful.
        <br />
        <br />
        I’ve worked on a range of design projects, from mobile app interfaces to web
        platforms, where I focus on creating experiences that feel intuitive, accessible
        and visually consistent. I’m continuously exploring new design trends and refining
        my ability to bridge the gap between design and development.
      </p>
    </div>

    {/* RIGHT IMAGE */}
    <div
      className="mt-12 md:mt-0 animate-slideInRight"
      style={{ animationDelay: "0.6s" }}
    >
    <img
      src="/bottomimage.png"
      alt="Thania"
      className="w-[200vw] md:w-[100vw] max-w-[700px] ml-10 md:ml-55"
    />
  </div>

  </div>
</section>

{/* CHACHING */}
{openProject === "chaching" && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

    <div className="bg-white w-[90%] max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 relative">

      {/* CLOSE BUTTON */}
      <button
        onClick={() => setOpenProject(null)} 
        className="absolute top-4 right-4 text-black text-xl"
      >
        ✕
      </button>

      {/* TITLE */}
      <h2 className="text-3xl font-bold mb-6 text-black">
        Cha-Ching App
      </h2>

      {/* FIGMA SECTION */}
      <h3 className="text-xl font-semibold mb-4 text-black">
        Figma Wireframes
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        <img src="/chaching_screen1.png" className="rounded-lg" />
        <img src="/chaching_screen2.png" className="rounded-lg" />
        <img src="/chaching_screen3.png" className="rounded-lg" />
        <img src="/chaching_screen4.png" className="rounded-lg" />
        <img src="/chaching_screen5.png" className="rounded-lg" />
        <img src="/chaching_screen6.png" className="rounded-lg" />
        <img src="/chaching_screen7.png" className="rounded-lg" />
        <img src="/chaching_screen8.png" className="rounded-lg" />
        <img src="/chaching_screen9.png" className="rounded-lg" />
        <img src="/chaching_screen10.png" className="rounded-lg" />
        <img src="/chaching_screen11.png" className="rounded-lg" />
        <img src="/chaching_screen12.png" className="rounded-lg" />
      </div>

      {/* APP SECTION */}
      <h3 className="text-xl font-semibold mb-4 text-black">
        Final Coded App Designs
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <img src="/chaching_screen13.png" className="rounded-lg" />
        <img src="/chaching_screen14.png" className="rounded-lg" />
        <img src="/chaching_screen15.png" className="rounded-lg" />
        <img src="/chaching_screen16.png" className="rounded-lg" />
        <img src="/chaching_screen17.png" className="rounded-lg" />
        <img src="/chaching_screen18.png" className="rounded-lg" />
        <img src="/chaching_screen19.png" className="rounded-lg" />
        <img src="/chaching_screen20.png" className="rounded-lg" />
        <img src="/chaching_screen21.png" className="rounded-lg" />
      </div>

    </div>
  </div>
)}

{/* QUALITY COPIERS WEBSITE */}
{openProject === "qc-web" && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
    <div className="bg-white w-[90%] max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 relative">

      <button
        onClick={() => setOpenProject(null)}
        className="absolute top-4 right-4 text-black text-xl"
      >
        ✕
      </button>

      <h2 className="text-3xl font-bold mb-6 text-black">
        Quality Copiers Website
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
        <img src="/qualitycopierswebsite1.png" className="rounded-lg" />
        <img src="/qualitycopierswebsite2.png" className="rounded-lg" />
        <img src="/qualitycopierswebsite3.png" className="rounded-lg" />
        <img src="/qualitycopierswebsite4.png" className="rounded-lg" />
        <img src="/qualitycopierswebsite5.png" className="rounded-lg" />
        <img src="/qualitycopierswebsite6.png" className="rounded-lg" />
        <img src="/qualitycopierswebsite7.png" className="rounded-lg" />
        <img src="/qualitycopierswebsite8.png" className="rounded-lg" />
        <img src="/qualitycopierswebsite9.png" className="rounded-lg" />
      </div>

    </div>
  </div>
)}


{/* QUALITY COPIERS APP */}
{openProject === "qc-app" && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
    <div className="bg-white w-[90%] max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 relative">

      <button
        onClick={() => setOpenProject(null)}
        className="absolute top-4 right-4 text-black text-xl"
      >
        ✕
      </button>

      <h2 className="text-3xl font-bold mb-6 text-black">
        Quality Copiers App
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
        <img src="/qualitycopiersapp1.png" className="rounded-lg" />
        <img src="/qualitycopiersapp2.png" className="rounded-lg" />
        <img src="/qualitycopiersapp3.png" className="rounded-lg" />
        <img src="/qualitycopiersapp4.png" className="rounded-lg" />
        <img src="/qualitycopiersapp5.png" className="rounded-lg" />
      </div>

    </div>
  </div>
)}

{/* HALLOHR */}
{openProject === "hallohr" && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
    <div className="bg-white w-[90%] max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 relative">

      <button
        onClick={() => setOpenProject(null)}
        className="absolute top-4 right-4 text-black text-xl"
      >
        ✕
      </button>

      <h2 className="text-3xl font-bold mb-6 text-black">
       HalloHR Website | Canva Design 
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
        <img src="/hallohrdesign.png" className="rounded-lg" />
      </div>

    </div>
  </div>
)}

{/* THE VAULT */}
{openProject === "thevault" && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
    <div className="bg-white w-[90%] max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 relative">

      <button
        onClick={() => setOpenProject(null)}
        className="absolute top-4 right-4 text-black text-xl"
      >
        ✕
      </button>

      <h2 className="text-3xl font-bold mb-6 text-black">
       The Vault Website | Canva Design 
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
        <img src="/thevaultwebsite1.png" className="rounded-lg" />
        <img src="/thevaultwebsite2.png" className="rounded-lg" />
        <img src="/thevaultwebsite3.png" className="rounded-lg" />
        <img src="/thevaultwebsite4.png" className="rounded-lg" />
        <img src="/thevaultwebsite5.png" className="rounded-lg" />
        <img src="/thevaultwebsite6.png" className="rounded-lg" />
        <img src="/thevaultwebsite7.png" className="rounded-lg" />
        <img src="/thevaultwebsite8.png" className="rounded-lg" />
        <img src="/thevaultwebsite9.png" className="rounded-lg" />
        <img src="/thevaultwebsite10.png" className="rounded-lg" />
        <img src="/thevaultwebsite11.png" className="rounded-lg" />
        <img src="/thevaultwebsite12.png" className="rounded-lg" />
        <img src="/thevaultwebsite13.png" className="rounded-lg" />
      </div>


      {/* ACTUAL WEBSITE */}
      <h2 className="text-3xl font-bold mb-6 text-black">
        <br />
        <br />
       The Vault Website | Actual React Frontend Design 
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
        <img src="/thevaultscreen1.png" className="rounded-lg" />
        <img src="/thevaultscreen2.png" className="rounded-lg" />
        <img src="/thevaultscreen3.png" className="rounded-lg" />
        <img src="/thevaultscreen4.png" className="rounded-lg" />
        <img src="/thevaultscreen5.png" className="rounded-lg" />
        <img src="/thevaultscreen6.png" className="rounded-lg" />
        <img src="/thevaultscreen7.png" className="rounded-lg" />
        <img src="/thevaultscreen8.png" className="rounded-lg" />
        <img src="/thevaultscreen9.png" className="rounded-lg" />
        <img src="/thevaultscreen10.png" className="rounded-lg" />
        <img src="/thevaultscreen11.png" className="rounded-lg" />
        <img src="/thevaultscreen12.png" className="rounded-lg" />
      </div>
    </div>
  </div>
)}

{/* VENTURE TRAVELS */}
{openProject === "venturetravels" && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
    <div className="bg-white w-[90%] max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 relative">

      <button
        onClick={() => setOpenProject(null)}
        className="absolute top-4 right-4 text-black text-xl"
      >
        ✕
      </button>

      <h2 className="text-3xl font-bold mb-6 text-black">
       Venture Travels App Design | Figma
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <img src="/venturetravelsscreen1.png" className="rounded-lg" />
        <img src="/venturetravelsscreen2.png" className="rounded-lg" />
        <img src="/venturetravelsscreen3.png" className="rounded-lg" />
        <img src="/venturetravelsscreen4.png" className="rounded-lg" />
        <img src="/venturetravelsscreen5.png" className="rounded-lg" />
        <img src="/venturetravelsscreen6.png" className="rounded-lg" />
        <img src="/venturetravelsscreen7.png" className="rounded-lg" />
        <img src="/venturetravelsscreen8.png" className="rounded-lg" />
        <img src="/venturetravelsscreen9.png" className="rounded-lg" />
        <img src="/venturetravelsscreen10.png" className="rounded-lg" />
        <img src="/venturetravelsscreen11.png" className="rounded-lg" />
        <img src="/venturetravelsscreen12.png" className="rounded-lg" />
        <img src="/venturetravelsscreen13.png" className="rounded-lg" />
        <img src="/venturetravelsscreen14.png" className="rounded-lg" />
        <img src="/venturetravelsscreen15.png" className="rounded-lg" />
        <img src="/venturetravelsscreen16.png" className="rounded-lg" />
        <img src="/venturetravelsscreen17.png" className="rounded-lg" />
        <img src="/venturetravelsscreen18.png" className="rounded-lg" />
        <img src="/venturetravelsscreen19.png" className="rounded-lg" />
        <img src="/venturetravelsscreen20.png" className="rounded-lg" />
        <img src="/venturetravelsscreen21.png" className="rounded-lg" />
        <img src="/venturetravelsscreen22.png" className="rounded-lg" />
        <img src="/venturetravelsscreen23.png" className="rounded-lg" />
        <img src="/venturetravelsscreen24.png" className="rounded-lg" />
        <img src="/venturetravelsscreen25.png" className="rounded-lg" />
        <img src="/venturetravelsscreen26.png" className="rounded-lg" />
      </div>


      {/* ACTUAL APP */}
      <h2 className="text-3xl font-bold mb-6 text-black">
        <br />
        <br />
        Venture Travels Actual Android App | Android Studio
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
        <br />
        <br />

      </div>
    </div>
  </div>
)}

    </main>
  );
}
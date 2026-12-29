// import { useEffect, useState } from "react";
import "./Preloader.css";

export default function Preloader() {
  return (
    <div className="portfolio-preloader">
      <h1>
        SEEMA RANI<span>.</span>
      </h1>

      <p>JAVA BACKEND DEVELOPER</p>

      <div className="portfolio-preloader-track">
        <div className="portfolio-preloader-progress"></div>
      </div>

      <small>INITIALIZING PORTFOLIO...</small>
    </div>
  );
}

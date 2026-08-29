"use client";
import React, { useState, useEffect } from "react";

const ScrollProgress = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      const scrolled = document.documentElement.scrollTop;
      if (scrolled > 800) {
        setVisible(true);
      } else if (scrolled <= 100) {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisible);

    return () => {
      window.removeEventListener("scroll", toggleVisible);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <div className="circle-container active" onClick={scrollToTop}>
      <svg
        className="circle-progress svg-content"
        width="100%"
        height="100%"
        viewBox="-1 -1 102 102"
      >
        <path fill="none" d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
      </svg>
    </div>
  );
};

export default ScrollProgress;

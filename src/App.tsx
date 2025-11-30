"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const containerRef = useRef(null);

  const images = [
    { src: "/png/1.jpeg", scale: 4 },
    { src: "/png/2.jpeg", scale: 5 },
    { src: "/png/3.jpg", scale: 6 },
    { src: "/png/4.jpg", scale: 8 },
    { src: "/png/5.jpg", scale: 9 },
    { src: "/png/6.jpg", scale: 10 },
    { src: "/png/7.jpeg", scale: 11 },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate ALL .el elements
      gsap.utils.toArray(".target").forEach((el: any, i) => {
        const targetScale = images[i].scale;

        gsap.fromTo(
          el,
          { scale: 1 },
          {
            scale: targetScale,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="bg-black h-screen"></div>
      <div ref={containerRef} className="container-grid">
        <div className="sticky-container">
          {images.map((img, index) => (
            <div className="target" key={index}>
              <div className="imageContainer">
                <img src={img.src} alt="" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-black h-screen"></div>
    </>
  );
}

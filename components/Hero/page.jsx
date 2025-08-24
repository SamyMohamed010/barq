'use client'
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import styles from "./styles.module.css";
import Image from "next/image";
import heroImage from "../../public/images/heroimage.png"
import Header from "../Header/page";
function Hero() {
  // const heroLogoRef = useRef(null);
  // const marqueeRef = useRef(null);

  // useEffect(() => {
  //   // انيميشن الصورة
  //   gsap.fromTo(
  //     heroLogoRef.current,
  //     { opacity: 0, yPercent: -50 }, 
  //     { opacity: 1, yPercent: 0, duration: 1.5, ease: "power3.out" } 
  //   );

  //   // شريط متحرك مستمر
  //   // const marqueeWidth = marqueeRef.current.offsetWidth;

  //   // gsap.to(marqueeRef.current, {
  //   //   x: `${marqueeWidth}`, 
  //   //   duration: 15,
  //   //   repeat: -1,
  //   //   ease: "linear",
  //   //   modifiers: {
  //   //     x: (x) => `${parseFloat(x) % marqueeWidth}px`
  //   //   }
  //   // });
  // }, []);

  return (
    <div className={styles.hero}>
      <Header/>
      {/* شريط متحرك */}
      {/* <div className={styles.marqueeContainer}>
        <div className={styles.marqueeContent} ref={marqueeRef}>
          <span>شركـة برق للشحن — السرعة في التوصيل، الأمان في النقل، والثقة في كل رحلة. | Barq Shipping — Speed, Safety, and Trust in Every Delivery. </span>
          <span>شركـة برق للشحن — السرعة في التوصيل، الأمان في النقل، والثقة في كل رحلة. | Barq Shipping — Speed, Safety, and Trust in Every Delivery. </span>
        </div>
      </div> */}
    </div>
  );
}

export default Hero;

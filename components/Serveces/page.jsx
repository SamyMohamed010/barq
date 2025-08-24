'use client';
import { useEffect, useRef } from "react";
import styles from "./stylse.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdElectricBolt } from "react-icons/md";
import { FaBoxOpen } from "react-icons/fa";
import { GiClothes } from "react-icons/gi";
import { TbGlassOff } from "react-icons/tb";
import { TbReportSearch } from "react-icons/tb";
import { CgGames } from "react-icons/cg";

gsap.registerPlugin(ScrollTrigger);

function Serveces() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const el = sectionRef.current;

        // Letter Spacing Animation
        gsap.fromTo(el.querySelector("h3"),
            { 
                opacity: 0, 
                letterSpacing: "20px", // الحروف متباعدة جدًا
                y: 30 
            },
            { 
                opacity: 1, 
                letterSpacing: "2px", // يرجع طبيعي
                y: 0,
                duration: 1.8, 
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        // النص تحت العنوان
        gsap.fromTo(el.querySelector("p"),
            { opacity: 0, y: 40 },
            { 
                opacity: 1, 
                y: 0, 
                duration: 1.2,
                delay: 0.3,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }, []);

    return(
        <div ref={sectionRef} className={styles.serveces}>
            <div className="title">
                <h3>خدماتنا</h3>
                <p>تقدم شركة BARQ مجموعة من افضل واقوي الخدمات لعملاؤها</p>
            </div>
            <div className={styles.content}>
                <div className={styles.contentBox}>
                    <div className={styles.card}>
                        <p className={styles.icon}><MdElectricBolt/></p>
                        <p>شحن و توصيل الاجهزة الكهربائية</p>
                    </div>
                    <div className={styles.card}>
                        <p className={styles.icon}><FaBoxOpen/></p>
                        <p>شحن و توصيل الطرود</p>
                    </div>
                </div>
                <div className={styles.contentBox}>
                    <div className={styles.card}>
                        <p className={styles.icon}><GiClothes/></p>
                        <p>شحن و توصيل الملابس</p>
                    </div>
                    <div className={styles.card}>
                        <p className={styles.icon}><TbGlassOff/></p>
                        <p>شحن و توصيل المواد القابلة للكسر</p>
                    </div>
                </div>
                <div className={styles.contentBox}>
                    <div className={styles.card}>
                         <p className={styles.icon}><TbReportSearch/></p>
                        <p>شحن و توصيل الاوراق الرسمية</p>
                    </div>
                    <div className={styles.card}>
                         <p className={styles.icon}><CgGames/></p>
                        <p>شحن و توصيل المواد العاب الاطفال</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Serveces;

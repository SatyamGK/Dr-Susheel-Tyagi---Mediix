"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/animations";
import styles from "./Hero.module.css";
export default function Hero() {
 const root = useRef<HTMLElement>(null);
 const identity = useRef<HTMLDivElement>(null);
 const photo = useRef<HTMLDivElement>(null);
 const bio = useRef<HTMLParagraphElement>(null);
 const location = useRef<HTMLParagraphElement>(null);
 useLayoutEffect(() => {
  const el = root.current; if (!el) return;
  const header = document.querySelector<HTMLElement>(".hdr");
  // Freeze the initial header height for a stable scroll scene.
  const measure = () => { el.style.setProperty("--hero-header", `${header?.offsetHeight ?? 78}px`); };
  measure(); window.addEventListener("resize", measure);
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
   const tl = gsap.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:el,start:"top top",end:"bottom bottom",scrub:0.7,invalidateOnRefresh:true}});
   tl.to({}, {duration:.5})
    .to(identity.current,{yPercent:-100,autoAlpha:0,duration:1})
    .to(photo.current,{height:"100%",duration:1},"<")
    .to(bio.current,{autoAlpha:1,y:0,duration:.8})
    .to({}, {duration:1.4})
    .to(bio.current,{y:-90,autoAlpha:0,duration:1.3})
    .to(location.current,{y:0,autoAlpha:1,duration:1.3},"<.25")
    .to({}, {duration:1});
  });
  return () => { mm.revert(); window.removeEventListener("resize",measure); };
 },[]);
 return <section ref={root} className={styles.scrollSection} aria-labelledby="doctor-name">
  <div className={styles.stickyScene}>
   <div className={styles.stage}>
    <div ref={identity} className={styles.identity}>
     <h1 id="doctor-name">Dr. Susheel Tyagi</h1>
     <h2>MD – Internal Medicine | Researcher</h2>
     <h3>MBBS · MD (KGMU) · PG Diploma, Royal College of Physicians (UK) · Fellow, ACP (USA)</h3>
    </div>
    <div ref={photo} className={styles.photoPanel}><img src="/images/doctor.png" alt="Dr. Susheel Tyagi, consultant physician" width={396} height={505} fetchPriority="high" /></div>
    <div className={styles.messages}>
     <p ref={bio} className={styles.bio}>Dr. Susheel Tyagi is an experienced Internal Medicine specialist and consultant physician, with over 16 years of clinical experience and experience caring for thousands of patients.</p>
     <p ref={location} className={styles.location}>Offering Consultation at Indirapuram, Ghaziabad</p>
    </div>
   </div>
  </div>
 </section>;
}

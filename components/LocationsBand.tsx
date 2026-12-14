"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import BgSection from "./BgSection";
import Icon from "./Icon";
import { locations, clinicMapEmbed } from "@/content/media";
import styles from "./LocationsBand.module.css";
import ClinicMap from "./ClinicMap";

export default function LocationsBand({showMap = true}: {showMap?: boolean}) {
  const [tab,setTab] = useState<"timings"|"location">("timings");
  const [mapVisited,setMapVisited] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const header = document.querySelector("header.hdr") || document.querySelector("header");
    const measure = () => { if(header) root.current?.closest<HTMLElement>("#consultation")?.style.setProperty("--clinic-header", `${header.getBoundingClientRect().height}px`); };
    measure(); const resize = new ResizeObserver(measure); if(header) resize.observe(header);
    const observer = new IntersectionObserver(([entry]) => { if(entry.isIntersecting) { root.current?.classList.add(styles.entered); observer.disconnect(); } }, {threshold:0.12});
    if(root.current) observer.observe(root.current);
    return () => {resize.disconnect(); observer.disconnect();};
  },[]);
  return <BgSection tone="white" id="consultation" className={`consultation-section ${styles.section}`}>
    <div className="sticky-section-title"><h1 className="section-h1">Consultation</h1></div>
    <div ref={root} className={styles.reveal}>
      <h2 className={styles.subtitle}>Meet Dr. Susheel Tyagi at Mediix Clinic</h2>
      <article className={styles.card}>
        <div className={styles.top}>
          <div className={styles.brand}><h3>Mediix Clinic, Indirapuram</h3></div>
          <div className={styles.tabs} aria-label="Clinic information">
            <button type="button" aria-pressed={tab === "timings"} onClick={()=>setTab("timings")}><Icon name="clock" size={16}/> Timings &amp; Desk</button>
            <button type="button" aria-pressed={tab === "location"} onClick={()=>{setMapVisited(true);setTab("location");}}><Icon name="pin" size={16}/> Location &amp; Map</button>
          </div>
        </div>
        <div className={styles.panelStack}>
          <div className={styles.body} hidden={tab !== "timings"}>
            <div className={styles.schedule}><div className={styles.label}>OPD SCHEDULE</div>
              <div className={styles.slot}><div><strong>Mon – Sat</strong><small>Afternoon &amp; Evening</small></div><div className={styles.times}><span>12:30 PM – 3:00 PM</span><span>5:30 PM – 7:00 PM</span></div></div>
              <div className={styles.slot}><div><strong>Sunday</strong><small>Sunday OPD</small></div><div className={`${styles.times} ${styles.sunday}`}><span>12:00 PM – 2:00 PM</span></div></div>
            </div>
            <div className={styles.desk}><div className={styles.label}>APPOINTMENT DESK (TAP TO CALL)</div><div className={styles.phones}><a href="tel:+919625878756"><Icon name="phone" size={15}/>+91 96258 78756</a><a href="tel:+917303190200"><Icon name="phone" size={15}/>+91 73031 90200</a></div></div>
            <Link href="/book" className={styles.book}>Book Appointment <span aria-hidden="true">›</span></Link>
          </div><div className={styles.body} hidden={tab !== "location"}>
            <div className={styles.label}>CLINIC ADDRESS</div><p className={styles.address}>{locations[0].address}</p>
            {showMap && !mapVisited && <div className={styles.map} aria-hidden="true"/>}
            {showMap && mapVisited && <iframe width="100%" height="180" className={styles.map} title="Mediix Clinic location on Google Maps" src={clinicMapEmbed} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"/>}
            <a className={styles.book} href="https://www.google.com/maps/search/?api=1&query=Mediix+Clinic+14%2F3+Niti+Khand+2+Indirapuram+Ghaziabad" target="_blank" rel="noopener noreferrer">Get Directions ↗</a>
          </div>
        </div>
        <div className={styles.footer}><p><strong>Hospital Affiliations:</strong> Also consulting at Yashoda Super Speciality Hospital &amp; Avantika Hospital.</p></div>
      </article>
    </div>
  </BgSection>;
}

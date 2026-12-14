import styles from "./ClinicMap.module.css";

const MAP_URL =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent(
    "Mediix Clinic, 14/3 Niti Khand-2, Indirapuram, Ghaziabad"
  ) +
  "&z=16&output=embed";

export default function ClinicMap() {
  return (
    <div className={styles.mapFrame}>
      <iframe
        className={styles.mapIframe}
        src={MAP_URL}
        title="Mediix Clinic Location"
        width="100%"
        height="100%"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
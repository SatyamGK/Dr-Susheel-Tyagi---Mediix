import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book an Appointment with Dr. Susheel Tyagi",
  description: "Request an appointment with Dr. Susheel Tyagi at Mediix Clinic, Indirapuram, Ghaziabad.",
};

export default function Book() {
  return (
    <>
     <PageHero title="Plan your visit" />
      <section className="sec booking-page-section">
        <div className="bk-card">
          <BookingForm />
        </div>
      </section>
    </>
  );
}
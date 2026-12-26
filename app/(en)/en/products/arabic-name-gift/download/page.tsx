import type { Metadata } from "next";
import SculptedHome from "@/app/components/sculpted/home";
import { Delivery } from "@/app/components/name-gift/delivery";
import s from "@/app/components/name-gift/name-gift.module.css";

// Buyers land here from the payment page. Never indexed, and the address must not travel to other sites.
export const metadata: Metadata = { title: { absolute: "Your files | Dewank" }, robots: { index: false, follow: false }, referrer: "same-origin" };
export default function Page() { return <SculptedHome locale="en"><div className={s.gift}><Delivery locale="en" /></div></SculptedHome>; }

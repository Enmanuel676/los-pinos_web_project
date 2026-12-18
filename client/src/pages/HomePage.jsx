import { useRef } from "react";
import Hero from "../components/home/Hero";
import History from "../components/home/History";
import Features from "../components/home/Features";
import Contact from "../components/home/Contact";
import useReveal from "../hooks/useReveal";

export default function HomePage() {
    const container = useRef(null);
    useReveal(container);
    return (
        <main ref={container} id="home">
            <Hero />
            <History />
            <Features />
            <Contact />
        </main>
    );
}

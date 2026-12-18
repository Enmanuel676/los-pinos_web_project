import { useEffect } from "react";

export default function useReveal(container) {
    useEffect(() => {
        const elements = container.current.querySelectorAll(".reveal");
        if (!("IntersectionObserver" in window)) {
            elements.forEach(element => element.classList.add("active"));
            return;
        }
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        elements.forEach(element => observer.observe(element));
        return () => observer.disconnect();
    }, [container]);
}

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const FONT_WEIGHTS = {
    subtitle: { min: 100, max: 400, default: 100 },
    title: { min: 400, max: 900, default: 400 }
};

const renderText = (text, classname, baseWeight = 400) => {
    return [...text].map((char, i) => (
        <span 
            key={i} 
            className={classname} 
            style={{
                fontVariationSettings: `'wght' ${baseWeight}`,
                display: "inline-block" // Wichtig, damit die Breite der Buchstaben korrekt berechnet werden kann
            }}
        >
            {char === " " ? "\u00A0" : char}
        </span>
    ));
};

const Welcome = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

    useGSAP(() => {
        const setupTextHover = (container, type) => {
            if (!container) return;

            const letters = container.querySelectorAll("span");
            const { min, max, default: base } = FONT_WEIGHTS[type];

            const handleMouseMove = (e) => {
                const { left } = container.getBoundingClientRect(); // Typo gefixt: ClientRect
                const mouseX = e.clientX - left;

                letters.forEach((letter) => {
                    const { left: l, width: w } = letter.getBoundingClientRect(); // Typo gefixt: ClientRect
                    const distance = Math.abs(mouseX - (l - left + w / 2));
                    const intensity = Math.exp(-(distance ** 2) / 2000);

                    gsap.to(letter, {
                        duration: 0.25,
                        ease: "power2.out",
                        fontVariationSettings: `'wght' ${min + (max - min) * intensity}`,
                        overwrite: "auto" // Verhindert Animations-Staus bei schnellen Mausbewegungen
                    });
                });
            };

            const handleMouseLeave = () => {
                // Setzt die Buchstaben smooth auf den Standardwert zurück, wenn die Maus den Text verlässt
                letters.forEach((letter) => {
                    gsap.to(letter, {
                        duration: 0.5,
                        ease: "power2.out",
                        fontVariationSettings: `'wght' ${base}`,
                        overwrite: "auto"
                    });
                });
            };

            container.addEventListener("mousemove", handleMouseMove);
            container.addEventListener("mouseleave", handleMouseLeave);

            // Clean-Up Funktion: Wird von useGSAP automatisch ausgeführt, wenn die Komponente unmountet
            return () => {
                container.removeEventListener("mousemove", handleMouseMove);
                container.removeEventListener("mouseleave", handleMouseLeave);
            };
        };

        const cleanupTitle = setupTextHover(titleRef.current, "title");
        const cleanupSubtitle = setupTextHover(subtitleRef.current, "subtitle");

        return () => {
            if (cleanupTitle) cleanupTitle();
            if (cleanupSubtitle) cleanupSubtitle();
        };
    }, []);

    return (
        <section id="welcome">
            <p ref={subtitleRef}>
                {renderText("Hey, I'm Tim! Welcome to my", "text-3xl font-georama", 100)}
            </p>
            <h1 ref={titleRef} className="mt-7">
                {renderText("OS Portfolio", "text-9xl italic font-georama")}
            </h1>

            <div className="small-screen">
                <p>This Portfolio is designed for desktop/tabled screens only.</p>
            </div>
        </section>
    );
};

export default Welcome;
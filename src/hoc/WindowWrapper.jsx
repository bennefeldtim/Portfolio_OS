import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

const WindowWrapper = (Component, windowKey) => {
    const Wrapped = (props) => {
        const { focusWindow, windows } = useWindowStore();
        const { isOpen, zIndex, isMinimized, isMaximized } = windows[windowKey];
        const ref = useRef(null);
        const centeredRef = useRef(false);

        // Öffnen-Animation + einmalige Zentrierung
        useGSAP(() => {
            const el = ref.current;
            if (!el || !isOpen) return;

            // display:block ZUERST – sonst hat el keine Größe
            el.style.display = "block";

            // Einmalig zentrieren, Dock und Menüleiste berücksichtigen
            if (!centeredRef.current) {
                const dock = document.querySelector("#dock");
                const dockHeight = dock ? dock.getBoundingClientRect().height + 20 : 80;
                const navHeight = 40;
                const availableHeight = window.innerHeight - dockHeight - navHeight;

                const left = Math.max(0, (window.innerWidth - el.offsetWidth) / 2);
                const top = Math.max(navHeight, navHeight + (availableHeight - el.offsetHeight) / 2);

                el.style.left = `${left}px`;
                el.style.top = `${top}px`;

                centeredRef.current = true;
            }

            gsap.fromTo(el,
                { scale: 0.8, opacity: 0, y: 40 },
                { scale: 1, opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }
            );
        }, [isOpen]);

        // Minimize-Animation: Fenster fliegt zum Dock
        useGSAP(() => {
            const el = ref.current;
            if (!el) return;

            if (isMinimized) {
                const dock = document.querySelector("#dock");
                const dockRect = dock?.getBoundingClientRect();
                const elRect = el.getBoundingClientRect();

                const targetX = dockRect
                    ? dockRect.left + dockRect.width / 2 - elRect.left - elRect.width / 2
                    : 0;
                const targetY = dockRect
                    ? dockRect.top - elRect.top
                    : window.innerHeight;

                gsap.to(el, {
                    x: targetX,
                    y: targetY,
                    scale: 0.15,
                    opacity: 0,
                    duration: 0.4,
                    ease: "power3.in",
                    onComplete: () => { el.style.display = "none"; },
                });
            } else if (isOpen) {
                el.style.display = "block";
                gsap.fromTo(el,
                    { scale: 0.15, opacity: 0, x: 0, y: window.innerHeight },
                    { scale: 1, opacity: 1, x: 0, y: 0, duration: 0.4, ease: "power3.out" }
                );
            }
        }, [isMinimized]);

        // Maximize
        useGSAP(() => {
            const el = ref.current;
            if (!el) return;

            if (isMaximized) {
                gsap.to(el, {
                    x: -el.offsetLeft,
                    y: -el.offsetTop,
                    width: "100vw",
                    height: "100vh",
                    borderRadius: 0,
                    duration: 0.35,
                    ease: "power3.inOut",
                });
            } else {
                gsap.to(el, {
                    x: 0,
                    y: 0,
                    width: "",
                    height: "",
                    borderRadius: "",
                    duration: 0.35,
                    ease: "power3.inOut",
                });
            }
        }, [isMaximized]);

        // Draggable – nur am Header
        useGSAP(() => {
            const el = ref.current;
            if (!el) return;

            const [instance] = Draggable.create(el, {
                onPress: () => focusWindow(windowKey),
                trigger: `#${windowKey} #window-header`,
            });

            return () => instance.kill();
        }, []);

        useLayoutEffect(() => {
            const el = ref.current;
            if (!el) return;
            el.style.display = isOpen ? "block" : "none";
        }, [isOpen]);

        return (
            <section
                id={windowKey}
                ref={ref}
                style={{ zIndex }}
                className="absolute overflow-hidden"
            >
                <Component {...props} />
            </section>
        );
    };

    Wrapped.displayName = `WindowWrapper(${Component.displayName ||
        Component.name || "Component"})`;

    return Wrapped;
};

export default WindowWrapper;

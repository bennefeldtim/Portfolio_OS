import WindowWrapper from "#hoc/WindowWrapper";
import WindowControls from "#components/WindowControls.jsx";
import { photosLinks } from "#constants";
import { useState, useLayoutEffect } from "react";

const PHOTOS = [
    { id: 1, src: "https://picsum.photos/seed/gallery1/800/600", alt: "Photo 1" },
    { id: 2, src: "https://picsum.photos/seed/gallery2/600/800", alt: "Photo 2" },
    { id: 3, src: "https://picsum.photos/seed/gallery3/800/600", alt: "Photo 3" },
    { id: 4, src: "https://picsum.photos/seed/gallery4/600/600", alt: "Photo 4" },
];

const Photos = () => {
    const [active, setActive] = useState(0);
    const [lightbox, setLightbox] = useState(null);

    useLayoutEffect(() => {
        const el = document.getElementById("photos");
        if (!el) return;
        el.style.top = "50%";
        el.style.left = "50%";
        el.style.transform = "translate(-50%, -50%)";
    }, []);

    return (
        <>
            <div id="window-header">
                <WindowControls target="photos" />
                <h2>Gallery</h2>
                <div />
            </div>

            <div className="flex" style={{ height: "460px" }}>

                {/* Sidebar */}
                <div className="sidebar">
                    <h2>Library</h2>
                    <ul>
                        {photosLinks.map((link, i) => (
                            <li
                                key={link.id}
                                className={i === active ? "" : "hover:bg-gray-100"}
                                onClick={() => setActive(i)}
                                style={i === active ? {} : { color: "#374151" }}
                            >
                                <img src={link.icon} alt={link.title} />
                                <p>{link.title}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Gallery Grid */}
                <div className="gallery flex-1 overflow-hidden">
                    <ul style={{ height: "100%" }}>
                        {PHOTOS.map((photo) => (
                            <li
                                key={photo.id}
                                className="cursor-pointer overflow-hidden group"
                                onClick={() => setLightbox(photo)}
                            >
                                <img
                                    src={photo.src}
                                    alt={photo.alt}
                                    className="group-hover:scale-105 transition-transform duration-300"
                                />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Lightbox */}
            {lightbox && (
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center"
                    style={{ background: "rgba(0,0,0,0.85)" }}
                    onClick={() => setLightbox(null)}
                >
                    <img
                        src={lightbox.src}
                        alt={lightbox.alt}
                        className="max-w-[80vw] max-h-[80vh] rounded-xl shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    />
                    <button
                        onClick={() => setLightbox(null)}
                        className="absolute top-6 right-8 text-white text-3xl font-light hover:opacity-70 transition-opacity"
                    >
                        ✕
                    </button>
                </div>
            )}
        </>
    );
};

const PhotosWindow = WindowWrapper(Photos, "photos");
export default PhotosWindow;

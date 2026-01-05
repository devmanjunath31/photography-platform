import React, { useEffect } from "react";

const RainbowTrail: React.FC = () => {
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const trailElement = document.createElement("div");
            trailElement.className = "rainbow-trail";
            trailElement.style.left = `${e.pageX}px`;
            trailElement.style.top = `${e.pageY}px`;

            document.body.appendChild(trailElement);

            // Remove the trail element after animation
            setTimeout(() => {
                trailElement.remove();
            }, 800);
        };

        // Add mousemove event listener
        window.addEventListener("mousemove", handleMouseMove);

        // Cleanup event listener on component unmount
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return null; // This component does not render anything
};

export default RainbowTrail;

import React, { useEffect, useRef } from 'react';
import './Cursor.css';

export default function Cursor() {
    const cursorSmallRef = useRef<HTMLDivElement>(null);
    const cursorBigRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let mouseX = 0;
        let mouseY = 0;
        let bigX = 0;
        let bigY = 0;

        const positionElement = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            if (cursorSmallRef.current) {
                cursorSmallRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
            }
        };

        const followCursor = () => {
            bigX += (mouseX - bigX) * 0.1; // Smooth follow
            bigY += (mouseY - bigY) * 0.1;

            if (cursorBigRef.current) {
                cursorBigRef.current.style.transform = `translate3d(${bigX}px, ${bigY}px, 0)`;
            }

            requestAnimationFrame(followCursor);
        };

        window.addEventListener('mousemove', positionElement);
        followCursor(); // Start animation loop

        return () => {
            window.removeEventListener('mousemove', positionElement);
        };
    }, []);

    return (
        <div className="customCursor">
            <div className="custom-cursor__cursor" ref={cursorBigRef}></div>
            <div className="custom-cursor__cursor-two" ref={cursorSmallRef}></div>
        </div>
    );
}

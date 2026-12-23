import { useEffect, useRef } from "react";
import "./TopographicBg.css";

// 20 organic topographic contour paths split into 3 drifting elevation layers.
// ViewBox spans 1600x1000 so contours cover the full viewport cleanly.
const LAYER_DEEP = [
  "M-80 180 C160 110, 340 240, 560 190 C780 140, 960 40, 1220 90 C1420 130, 1520 220, 1680 190",
  "M-80 290 C180 220, 380 340, 620 280 C860 220, 1020 120, 1280 170 C1460 205, 1540 290, 1680 270",
  "M-80 430 C140 360, 360 460, 600 410 C840 360, 1040 260, 1300 310 C1470 345, 1560 410, 1680 390",
  "M-80 610 C190 540, 420 670, 680 600 C920 535, 1110 470, 1340 530 C1490 570, 1580 630, 1680 600",
  "M-80 760 C210 700, 430 820, 720 750 C960 690, 1180 640, 1410 710 C1540 750, 1610 780, 1680 760",
  "M-80 900 C240 830, 470 940, 780 880 C1020 830, 1240 790, 1480 850 C1580 875, 1630 895, 1680 890",
];

const LAYER_MID = [
  // Upper-right ridge contour cluster
  "M940 160 C980 60, 1170 20, 1310 65 C1440 105, 1500 215, 1420 310 C1340 405, 1140 430, 1020 360 C910 295, 905 245, 940 160 Z",
  "M995 175 C1025 100, 1165 68, 1275 102 C1375 135, 1420 218, 1360 288 C1298 360, 1150 378, 1060 326 C975 278, 968 238, 995 175 Z",
  "M1050 190 C1072 136, 1168 112, 1242 138 C1312 162, 1344 218, 1300 268 C1256 318, 1156 328, 1094 292 C1038 258, 1030 232, 1050 190 Z",
  "M1108 205 C1122 170, 1178 156, 1220 172 C1260 188, 1276 220, 1250 248 C1224 276, 1166 280, 1132 258 C1102 240, 1096 226, 1108 205 Z",
  // Lower-left ridge contour cluster
  "M60 640 C110 510, 290 460, 440 515 C590 570, 640 715, 555 830 C470 945, 250 970, 130 890 C15 810, 12 760, 60 640 Z",
  "M118 658 C158 558, 298 518, 412 560 C524 602, 562 710, 496 798 C430 886, 265 904, 174 844 C86 785, 82 745, 118 658 Z",
  "M176 675 C206 604, 304 574, 384 606 C462 636, 488 708, 442 768 C395 828, 278 840, 214 798 C154 758, 148 728, 176 675 Z",
  "M232 692 C252 646, 314 628, 362 648 C408 668, 422 708, 394 744 C366 778, 298 784, 258 758 C222 734, 216 718, 232 692 Z",
];

const LAYER_CREST = [
  // Gentle sweeping diagonal contour lines across the center
  "M-80 95 C220 260, 490 120, 740 290 C990 460, 1280 390, 1680 510",
  "M-80 145 C200 320, 480 190, 720 365 C970 545, 1270 465, 1680 595",
  "M-80 480 C160 400, 390 540, 650 470 C900 405, 1120 620, 1400 580 C1520 562, 1610 530, 1680 515",
  "M120 -60 C240 120, 180 280, 360 390 C540 500, 620 360, 820 450 C1020 540, 1100 780, 1340 860 C1480 905, 1590 925, 1680 945",
  "M290 -60 C410 95, 360 220, 520 310 C680 400, 770 285, 950 375 C1130 465, 1210 695, 1430 785 C1540 830, 1615 845, 1680 860",
  // Subtle inner upper-left crest
  "M-40 310 C60 220, 210 215, 295 275 C380 335, 355 430, 250 465 C145 500, 15 470, -40 390",
];

export default function TopographicBg() {
  const containerRef = useRef(null);

  // Subtle cursor parallax using CSS variables (zero React re-renders per mouse move).
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !finePointer) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frameId = null;

    function animate() {
      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;

      el.style.setProperty("--topo-mx", `${currentX.toFixed(2)}px`);
      el.style.setProperty("--topo-my", `${currentY.toFixed(2)}px`);

      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        frameId = null;
      }
    }

    function handlePointerMove(event) {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      targetX = nx * 22;
      targetY = ny * 16;

      if (frameId === null) {
        frameId = window.requestAnimationFrame(animate);
      }
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div ref={containerRef} className="topo-bg" aria-hidden="true">
      <svg
        className="topo-svg"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g className="topo-layer topo-layer-deep">
          {LAYER_DEEP.map((d, index) => (
            <path key={`deep-${index}`} d={d} vectorEffect="non-scaling-stroke" />
          ))}
        </g>

        <g className="topo-layer topo-layer-mid">
          {LAYER_MID.map((d, index) => (
            <path key={`mid-${index}`} d={d} vectorEffect="non-scaling-stroke" />
          ))}
        </g>

        <g className="topo-layer topo-layer-crest">
          {LAYER_CREST.map((d, index) => (
            <path key={`crest-${index}`} d={d} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      </svg>
    </div>
  );
}

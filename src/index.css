@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background: linear-gradient(#fff0f4, #ffd6e2);
  min-height: 100vh;
  font-family: Georgia, serif;
  overflow-x: hidden;
}
.pf { font-family: "Playfair Display", Georgia, serif; }
.ds { font-family: "Dancing Script", "Brush Script MT", cursive; }
.rope { transition: height 0.9s ease-in-out; }
.carry { transition: top 0.9s ease-in-out, left 0.3s; }

@keyframes floaty {
  0% { transform: translateY(0); opacity: 0; }
  10% { opacity: 0.8; }
  100% { transform: translateY(-110vh); opacity: 0; }
}
.fl { position: fixed; bottom: -40px; animation: floaty linear forwards; pointer-events: none; }

@keyframes pop {
  from { transform: scale(0.7); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
.pop { animation: pop 0.5s ease-out; }

.env-letter { transition: transform 0.9s cubic-bezier(.2,1.2,.4,1) 0.45s; }

@keyframes wiggle {
  0%, 55%, 100% { transform: rotate(0) scale(1); }
  8% { transform: rotate(-9deg) scale(1.05); }
  18% { transform: rotate(9deg) scale(1.05); }
  28% { transform: rotate(-7deg) scale(1.03); }
  38% { transform: rotate(7deg) scale(1.03); }
  48% { transform: rotate(-3deg); }
}
.wiggle { animation: wiggle 1.8s ease-in-out infinite; }

@keyframes flapOpen {
  0% { transform: rotateX(0); z-index: 6; }
  49% { z-index: 6; }
  50% { z-index: 1; }
  100% { transform: rotateX(180deg); z-index: 1; }
}
.flap { transform-origin: top; clip-path: polygon(0 0, 100% 0, 50% 100%); }
.flap-open { animation: flapOpen 0.7s ease-in-out forwards; }

@keyframes sparkle {
  0% { transform: translate(-50%, -50%) scale(0.2); opacity: 1; }
  100% { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1); opacity: 0; }
}
.sp { position: absolute; left: 50%; top: 40%; animation: sparkle 1.4s ease-out forwards; pointer-events: none; z-index: 20; }

@keyframes burst {
  0% { transform: translate(-50%, 0) scale(0.3); opacity: 1; }
  100% { transform: translate(calc(-50% + var(--dx)), var(--dy)) scale(1.3) rotate(var(--r)); opacity: 0; }
}
.bu { position: fixed; left: 50%; top: 60%; animation: burst 2.6s ease-out infinite; pointer-events: none; z-index: 70; }

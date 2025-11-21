export const initVantaBackground = () => {
  if (typeof window !== 'undefined' && window.VANTA && window.VANTA.HALO) {
    window.VANTA.HALO({
      el: "#vantajs-bg",
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
      amplitudeFactor: 0.5,
      xOffset: 0.13,
      yOffset: -0.10,
      size: 0.8,
      backgroundColor: 0x0a0f2e,
      baseColor: 0x0a0f2e,
      color: 0x14c285
    });
  }
};
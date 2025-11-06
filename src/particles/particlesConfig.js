const particlesConfig = {
  background: {
    color: { value: "transparent" },
  },
  fpsLimit: 60,
  particles: {
    number: {
      value: 90,
      density: { enable: true, area: 900 },
    },
    color: { value: "#00bfff" },
    shape: {
      type: "circle",
    },
    opacity: {
      value: 0.25,
    },
    size: {
      value: 3,
    },
    links: {
      enable: true,
      distance: 150,
      color: "#00bfff",
      opacity: 0.3,
      width: 1,
    },
    move: {
      enable: true,
      speed: 1.5,
      direction: "none",
      outModes: "out",
    },
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "grab" },
      onClick: { enable: false },
    },
    modes: {
      grab: {
        distance: 200,
        links: { opacity: 0.5 },
      },
    },
  },
};

export default particlesConfig;

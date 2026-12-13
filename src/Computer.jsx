import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export default function Computer() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, {
    stiffness: 100,
    damping: 20,
  });

  const mouseY = useSpring(y, {
    stiffness: 100,
    damping: 20,
  });

  const rotateX = useTransform(
    mouseY,
    [-0.5, 0.5],
    [18, -18]
  );

  const rotateY = useTransform(
    mouseX,
    [-0.5, 0.5],
    [-18, 18]
  );

  function handleMove(e) {
    const rect =
      e.currentTarget.getBoundingClientRect();

    x.set(
      (e.clientX - rect.left) / rect.width - 0.5
    );

    y.set(
      (e.clientY - rect.top) / rect.height - 0.5
    );
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div
      className="avatar-scene"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <motion.div
        className="avatar-floating"
        animate={{ y: [0, -15, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <motion.div
          className="avatar-3d"
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
        >
          <div className="avatar-glow" />

          <motion.img
            src={`${import.meta.env.BASE_URL}hero-avatar.png`}
            alt="Subrat Kumar Mallick"
            className="avatar-original"
            draggable={false}
          />

          
        </motion.div>
      </motion.div>
    </div>
  );
}
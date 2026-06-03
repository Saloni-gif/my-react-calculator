import { motion } from "framer-motion";

function Button({
  value,
  onClick,
  className,
}) {
  return (
    <motion.button
      className={`calc-btn ${className}`}
      onClick={() => onClick(value)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {value}
    </motion.button>
  );
}

export default Button;
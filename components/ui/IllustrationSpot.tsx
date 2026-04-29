import { motion } from "framer-motion";

interface IllustrationSpotProps {
  description: string; // what goes here — swap this <div> for a real <Image> later
  size?: number;        // px, default 120
  tint?: string;        // background color — caller passes the section accent
}

/*
 * Tiny organic blob that marks where an illustration lives.
 * Intentionally small (≤120px) so it doesn't dominate the layout.
 * Find all instances: search for <IllustrationSpot to swap in real art.
 *
 * CSS border-radius trick: two values per axis create an irregular oval.
 * Numbers chosen by eye to feel hand-drawn, not geometric.
 */
export default function IllustrationSpot({
  description,
  size = 120,
  tint = "rgba(255,45,135,0.08)",
}: IllustrationSpotProps) {
  return (
    <motion.div
      whileHover={{ rotate: [0, -6, 6, -3, 0], transition: { duration: 0.45 } }}
      style={{
        width: size,
        height: size,
        minWidth: size,
        background: tint,
        /* Irregular blob — the two pairs of values create an asymmetric oval */
        borderRadius: "62% 38% 70% 30% / 38% 54% 46% 62%",
        border: "1.5px solid rgba(26,22,20,0.18)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "12px",
      }}
    >
      <span
        style={{
          fontFamily: "Patrick Hand, cursive",
          fontSize: 11,
          color: "rgba(26,22,20,0.5)",
          textAlign: "center",
          lineHeight: 1.3,
        }}
      >
        {description}
      </span>
    </motion.div>
  );
}

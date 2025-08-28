import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

export default function Hero() {
    return (
        <section className="hero container" style={{ textAlign: "center", padding: "4rem 2rem" }}>
            <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px" }}
            >
                <Rocket size={48} color="#ff6bff" />
                <h1 style={{ fontSize: "2.5rem", fontWeight: "bold" }}>
                    Join µLearn CET Tech Team!
                </h1>
            </motion.div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                style={{ marginTop: "1rem", fontSize: "1.2rem", maxWidth: "600px", marginInline: "auto" }}
            >
                A community of innovation, curiosity, and growth.
                Build real projects, learn cutting-edge tech, and collaborate with peers.
            </motion.p>

            <motion.a
                href="#apply"
                className="btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 200 }}
                style={{
                    display: "inline-block",
                    marginTop: "2rem",
                    padding: "0.8rem 1.6rem",
                    background: "linear-gradient(90deg, #ff6bff, #6b5bff)",
                    color: "white",
                    borderRadius: "12px",
                    fontWeight: "600",
                    textDecoration: "none",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
                }}
            >
                Apply Now
            </motion.a>
        </section>
    );
}

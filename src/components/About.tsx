import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="container fade-in">
            <motion.h2
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
            >
                💡 About Us
            </motion.h2>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 1 }}
            >
                µLearn CET is a vibrant student community where collaboration and peer learning drive success.
                The Tech Team is at the heart of this — bringing ideas to life with code, design, and creativity.
            </motion.p>
        </section>
    );
}

import { motion } from "framer-motion";
import { Code, Users, Brain, Lightbulb } from "lucide-react";

const opportunities = [
    { icon: <Code />, text: "Hands-on projects in Web, AI, and more" },
    { icon: <Users />, text: "Collaboration with like-minded peers" },
    { icon: <Brain />, text: "Mentorship and skill growth" },
    { icon: <Lightbulb />, text: "Building impactful solutions for real problems" },
];

export default function Opportunities() {
    return (
        <section id="opportunities" className="container">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                🌟 Opportunities
            </motion.h2>

            {opportunities.map((op, i) => (
                <motion.div
                    className="op-card"
                    key={i}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: i * 0.2 }}
                >
                    {op.icon}
                    <span>{op.text}</span>
                </motion.div>
            ))}
        </section>
    );
}

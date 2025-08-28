import { motion } from "framer-motion";

export default function Apply() {
    return (
        <section id="apply" style={{ padding: "4rem 2rem", textAlign: "center" }}>
            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                Apply Now 🚀
            </motion.h2>

            <p style={{ marginTop: "0.5rem", fontSize: "1.1rem", color: "#555" }}>
                Fill out this simple form to join the Tech Team.
            </p>

            <form
                action="https://formspree.io/f/mwkzvxyz"
                method="POST"
                style={{ marginTop: "2rem" }}
            >
                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    style={{
                        padding: "0.8rem",
                        margin: "0.5rem",
                        width: "250px",
                        borderRadius: "8px",
                        border: "1px solid #ccc"
                    }}
                />
                <br />
                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    style={{
                        padding: "0.8rem",
                        margin: "0.5rem",
                        width: "250px",
                        borderRadius: "8px",
                        border: "1px solid #ccc"
                    }}
                />
                <br />
                <button
                    type="submit"
                    style={{
                        padding: "0.8rem 1.6rem",
                        marginTop: "1rem",
                        background: "linear-gradient(90deg, #6b5bff, #ff6bff)",
                        color: "white",
                        border: "none",
                        borderRadius: "12px",
                        fontWeight: "600",
                        cursor: "pointer",
                        boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
                    }}
                >
                    Submit
                </button>
            </form>
        </section>
    );
}

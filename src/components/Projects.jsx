import { motion } from "framer-motion";

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
};

export const Projects = () => {
    return (
        <motion.section 
            id="projects" 
            className="projects" 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
                <motion.h2 
                    varients={ fadeInUp } 
                    initial="initial" 
                    whileInView="animate"
                    viewport={{ once: true }}>
                    My Projects
                </motion.h2>
                    <motion.div 
                        className="project-grid" 
                        varients={{ staggerContainer }}
                        initial="initial" 
                        whileInView="animate"
                        viewport={{ once: true }}>
                        <motion.div 
                            className="project-card"
                            varients={{ fadeInUp }}
                            whileHover={{ y: -10, transition: { duration: 0.2 }}}>
                            <motion.div 
                                class="project-image" 
                                style={{ backgroundImage: "url('/projects/project.png')"}} 
                                whileHover={{ scale: 1.05, transition: { duration: 0.2 }}} />
                                <h3>Title</h3>
                                <p>
                                    Description
                                </p>
                                <div className="project-tech">
                                    <span>ASP.NET Core</span>
                                    <span>Next.js</span>
                                    <span>TailwindCSS</span>
                                </div>
                        </motion.div>
                                                <motion.div 
                            className="project-card"
                            varients={{ fadeInUp }}
                            whileHover={{ y: -10, transition: { duration: 0.2 }}}>
                            <motion.div 
                                class="project-image" 
                                style={{ backgroundImage: "url('/projects/project.png')"}} 
                                whileHover={{ scale: 1.05, transition: { duration: 0.2 }}} />
                                <h3>Title</h3>
                                <p>
                                    Description
                                </p>
                                <div className="project-tech">
                                    <span>ASP.NET Core</span>
                                    <span>Next.js</span>
                                    <span>TailwindCSS</span>
                                </div>
                        </motion.div>
                                                <motion.div 
                            className="project-card"
                            varients={{ fadeInUp }}
                            whileHover={{ y: -10, transition: { duration: 0.2 }}}>
                            <motion.div 
                                class="project-image" 
                                style={{ backgroundImage: "url('/projects/project.png')"}} 
                                whileHover={{ scale: 1.05, transition: { duration: 0.2 }}} />
                                <h3>Title</h3>
                                <p>
                                    Description
                                </p>
                                <div className="project-tech">
                                    <span>ASP.NET Core</span>
                                    <span>Next.js</span>
                                    <span>TailwindCSS</span>
                                </div>
                        </motion.div>
                    </motion.div>
        </motion.section>
    );
};
import React from 'react';
import {motion} from "framer-motion";
import GitHubButtonAndTechTag from "../utils/GitHubButtonAndTechTag.jsx";
import RemoteMarkdownRenderer from "../utils/RemoteMarkdownRenderer.jsx";
import LastCommitTag from "../utils/LastCommitTag.jsx";

const link = "https://github.com/technozombie/showroom";
const readmeUrl = "https://github.com/TechnoZombie/showroom/blob/main/README.md";
const ThisWebsite = () => {

    return (
        <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 1.3}}
        >

            <GitHubButtonAndTechTag
                link={link}
                techs={["react", "vite", "javascript"]}/>
            <LastCommitTag link={link}/>
            <RemoteMarkdownRenderer readmeUrl={readmeUrl}/>
        </motion.div>
    );
};

export default ThisWebsite;
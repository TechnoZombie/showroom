import React from 'react';
import {motion} from "framer-motion";
import GitHubButtonAndTechTag from "../utils/GitHubButtonAndTechTag.jsx";
import LastCommitTag from "../utils/LastCommitTag.jsx";
import RemoteMarkdownRenderer from "../utils/RemoteMarkdownRenderer.jsx";

const link = "https://github.com/technozombie/chuckNorrisFacts";
const readmeUrl = "https://github.com/TechnoZombie/chuckNorrisFacts/blob/main/README.md";

const ChuckNorrisFacts = () => {
    return (
        <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 1.3}}
        >
            <GitHubButtonAndTechTag
                link={link}
                techs={["javascript"]}/>

            <div style={{width: '100vw', height: '100vh'}}>
                <iframe
                    src="https://technozombie.github.io/chuckNorrisFacts/"
                    title="Chuck Norris: Facts."
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    allowFullScreen
                ></iframe>
            </div>
            <LastCommitTag link={link}/>
            <RemoteMarkdownRenderer readmeUrl={readmeUrl}/>
        </motion.div>
    );
};

export default ChuckNorrisFacts;
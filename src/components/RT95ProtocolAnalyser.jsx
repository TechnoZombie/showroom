import React from "react";
import {motion} from "framer-motion";
import GitHubButtonAndTechTag from "../utils/GitHubButtonAndTechTag.jsx";
import LastCommitTag from "../utils/LastCommitTag.jsx";
import RemoteMarkdownRenderer from "../utils/RemoteMarkdownRenderer.jsx";

const link = "https://github.com/TechnoZombie/Retevis-RT95-Protocol-Analyzer";
const readmeUrl = "https://github.com/TechnoZombie/Retevis-RT95-Protocol-Analyzer/blob/main/README.md";

const RT95ProtocolAnalyser = () => {
    return (
        <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 1.3}}
        >
            <GitHubButtonAndTechTag
                link={link}
                techs={["cPlusPlus"]}/>

            <LastCommitTag link={link}/>
            <RemoteMarkdownRenderer readmeUrl={readmeUrl}/>

        </motion.div>);
};

export default RT95ProtocolAnalyser;

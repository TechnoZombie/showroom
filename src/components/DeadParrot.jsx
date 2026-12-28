import React from "react";
import {motion} from "framer-motion";
import GitHubButtonAndTechTag from "../utils/GitHubButtonAndTechTag.jsx";
import LastCommitTag from "../utils/LastCommitTag.jsx";
import RemoteMarkdownRenderer from "../utils/RemoteMarkdownRenderer.jsx";
import ImageGallery from "../utils/ImageGallery.jsx";

const link = "https://github.com/technozombie/deadparrot";
const readmeUrl = "https://github.com/TechnoZombie/DeadParrot/blob/main/README.md";

const DeadParrot = () => {
    return (
        <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 1.3}}
        >
            <GitHubButtonAndTechTag
                link={link}
                techs={["java", "kotlin", "javascript"]}/>

            <ImageGallery
                images={[
                    {src: "./dp/dp01.png", alt: "DeadParrot Listening"},
                    {src: "./dp/dp02.png", alt: "DeadParrot Played back"},
                    {src: "./dp/dp03.png", alt: "DeadParrot Audio probe"}
                ]}
            />
            <LastCommitTag link={link}/>
            <RemoteMarkdownRenderer readmeUrl={readmeUrl}/>

        </motion.div>);
};

export default DeadParrot;

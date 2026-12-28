import React from 'react';
import {motion} from "framer-motion";
import ImageGallery from "../utils/ImageGallery.jsx";
import GitHubButtonAndTechTag from "../utils/GitHubButtonAndTechTag.jsx";
import LastCommitTag from "../utils/LastCommitTag.jsx";
import RemoteMarkdownRenderer from "../utils/RemoteMarkdownRenderer.jsx";

const link = "https://github.com/technozombie/PixelPainter-Enhanced";
const readmeUrl = "https://github.com/TechnoZombie/PixelPainter-Enhanced/blob/main/README.md";

const PixelPainterEnhanced = () => {
    return (
        <>
            <motion.div
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                transition={{duration: 1.3}}
            >
                <GitHubButtonAndTechTag
                    link={link}
                    techs={["java"]}/>

                <ImageGallery
                    images={[
                        {src: "./ppe/ppe01.png", alt: "Main Screen"},
                        {src: "./ppe/ppe02.png", alt: "Edit Menu"},
                        {src: "./ppe/ppe03.png", alt: "Manager Menu"},
                        {src: "./ppe/ppe04.png", alt: "Help Menu"},
                        {src: "./ppe/ppe05.png", alt: "Custom Color input"},
                        {src: "./ppe/ppe06.png", alt: "Color Select Menu"},
                    ]}
                />
                <LastCommitTag link={link}/>
                <RemoteMarkdownRenderer readmeUrl={readmeUrl}/>

            </motion.div>
        </>

    )
        ;
};

export default PixelPainterEnhanced;

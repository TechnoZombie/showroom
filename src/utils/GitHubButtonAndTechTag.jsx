import React from 'react';
import PropTypes from 'prop-types';
import Button from "../components/Button.jsx";
import {FaGithub} from "react-icons/fa";
import repositoryLanguages from "virtual:repository-languages";

function GitHubButtonAndTechTag({link, techs = []}) {
    const badgeLinks = {
        react: "https://img.shields.io/badge/react-blue?logo=react",
        vite: "https://img.shields.io/badge/vite-purple?logo=vite",
    };
    const languageBadges = {
        JavaScript: "https://img.shields.io/badge/javascript-yellow?logo=javascript",
        Java: "https://img.shields.io/badge/java-red?logo=java",
        Kotlin: "https://img.shields.io/badge/kotlin-purple?logo=kotlin",
        Python: "https://img.shields.io/badge/python-yellow?logo=python",
        cPlusPlus: "https://img.shields.io/badge/c++-blue?logo=c%2B%2B",
    };
    const url = new URL(link);
    const parts = url.pathname.split('/').filter(Boolean);
    const repository = url.hostname === 'github.com' && parts.length === 2
        ? parts.join('/').toLowerCase()
        : '';
    const languages = repositoryLanguages[repository];

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                paddingBottom: '0.5%'
            }}
        >
            <Button
                className={"viewOnGithub-button"}
                link={link}
            >
                <FaGithub/> View on GitHub
            </Button>

            <div style={{display: 'flex', gap: '2.5%', marginTop: '0.1%'}}>
                {techs.map((tech) => {
                    const imageSrc = badgeLinks[tech];
                    return imageSrc ? (
                        <img key={tech} src={imageSrc} alt={`${tech} badge`}/>
                    ) : (
                        <span key={tech}>Unknown: {tech}</span>
                    );
                })}
                {languages?.map((language) => (
                    <img
                        key={language}
                        src={languageBadges[language] || `https://img.shields.io/badge?message=${encodeURIComponent(language)}&color=blue`}
                        alt={`${language.toLowerCase()} badge`}
                    />
                ))}
            </div>
            {!languages && <span role="alert">Repository languages unavailable.</span>}
        </div>
    );
}

GitHubButtonAndTechTag.propTypes = {
    link: PropTypes.string.isRequired,
    techs: PropTypes.arrayOf(PropTypes.string)
};

export default GitHubButtonAndTechTag;

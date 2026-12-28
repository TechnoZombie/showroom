import React from 'react';
import PropTypes from 'prop-types';

function LastCommitTag({link}) {
    const repo = new URL(link).pathname.split('/').filter(Boolean).slice(0, 2).join('/');

    return (
        <div style={{display: 'flex', justifyContent: 'center'}}>
            <img src={`https://img.shields.io/github/last-commit/${repo}`} alt="GitHub last commit"/>
        </div>
    );
}

LastCommitTag.propTypes = {
    link: PropTypes.string.isRequired
};

export default LastCommitTag;

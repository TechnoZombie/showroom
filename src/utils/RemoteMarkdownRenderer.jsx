import React, { useEffect, useState } from 'react';
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const sanitizeSchema = {
    ...defaultSchema,
    attributes: {
        ...defaultSchema.attributes,
        div: [...defaultSchema.attributes.div, ['style', /^\s*text-align\s*:\s*center\s*;?\s*$/i]],
    },
};

function getUrls(readmeUrl) {
    const url = new URL(readmeUrl, window.location.href);
    const rawUrl = new URL(url);
    let linkUrl = url;

    if (url.hostname === 'github.com') {
        const match = url.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
        if (match) {
            rawUrl.hostname = 'raw.githubusercontent.com';
            rawUrl.pathname = `/${match[1]}/${match[2]}/${match[3]}`;
        }
    } else if (url.hostname === 'raw.githubusercontent.com') {
        const match = url.pathname.match(/^\/([^/]+)\/([^/]+)\/(.+)$/);
        if (match) {
            linkUrl = new URL(`https://github.com/${match[1]}/${match[2]}/blob/${match[3]}`);
        }
    }

    return { rawUrl, linkUrl };
}

function RemoteMarkdownRenderer({ readmeUrl, imageClassName = '' }) {
    const [result, setResult] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadMarkdown() {
            try {
                const { rawUrl, linkUrl } = getUrls(readmeUrl);
                const response = await fetch(rawUrl.href, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                const markdown = await response.text();
                if (!controller.signal.aborted) {
                    setResult({ readmeUrl, markdown, rawUrl, linkUrl });
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setResult({ readmeUrl, error: error instanceof Error ? error.message : String(error) });
                }
            }
        }

        loadMarkdown();
        return () => controller.abort();
    }, [readmeUrl]);

    if (!result || result.readmeUrl !== readmeUrl) {
        return <p role="status">Loading README...</p>;
    }
    if (result.error) {
        return <p role="alert">Could not load README: {result.error}</p>;
    }

    return (
        <div className="readme-container">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw, [rehypeSanitize, sanitizeSchema]]}
                urlTransform={(url, key) => {
                    if (url.startsWith('#')) return url;
                    try {
                        return defaultUrlTransform(new URL(url, key === 'src' ? result.rawUrl : result.linkUrl).href);
                    } catch {
                        return defaultUrlTransform(url);
                    }
                }}
                components={{
                    code(codeProps) {
                        const { node: _node, inline, className, children, ...props } = codeProps;
                        const match = /language-(\w+)/.exec(className || '');
                        return !inline && match ? (
                            <SyntaxHighlighter style={vscDarkPlus} language={match[1]} PreTag="div" {...props}>
                                {String(children).replace(/\n$/, '')}
                            </SyntaxHighlighter>
                        ) : (
                            <code className={className} {...props}>{children}</code>
                        );
                    },
                    img(imageProps) {
                        const { node: _node, ...props } = imageProps;
                        return <img {...props} className={imageClassName} alt={props.alt || ''} />;
                    }
                }}
            >
                {result.markdown}
            </ReactMarkdown>
        </div>
    );
}

export default RemoteMarkdownRenderer;

// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    swcMinify: true,
    async rewrites() {
        return {
            beforeFiles: [],
            afterFiles: [
                {
                    source: '/portefeuille/test',
                    destination: '/portefeuille/portefeuillereconstitution/retraitcash',
                },
            ],
            fallback: [],
        };
    },
};
module.exports = nextConfig;

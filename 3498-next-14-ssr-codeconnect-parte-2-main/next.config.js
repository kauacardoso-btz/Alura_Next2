/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        serverComponentsExternalPackages: [
            '@prisma/orm-family-sql',
            '@prisma/orm-framework',
            '@prisma/orm-postgres',
            '@prisma/orm-target-postgres',
            '@prisma/orm-toolchain',
        ],
    },
    images: {
        // domains: [
        //     'raw.githubusercontent.com'
        // ],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'raw.githubusercontent.com',
                port: '',
                pathname: '**',
            },
        ],
    }
}

module.exports = nextConfig

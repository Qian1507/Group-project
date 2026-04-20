import 'dotenv/config';

function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) throw new Error(`Missing required env var: ${name}`);
    return value;
}

export const user = {
    standard: {
        email: 'bengt.larsson@sportson.se',
        password: requireEnv('STANDARD_USER_PASSWORD'),
    },
} as const;
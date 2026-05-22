import readlineSync from 'readline-sync';
import { tmdb } from "../clients/tmdb.js";

export async function auth(): Promise<void> {
    const reqToken = await tmdb.v4.auth.create_request_token();

    console.log(`Click me: https://www.themoviedb.org/auth/access?request_token=${reqToken.request_token}`);

    while (!readlineSync.keyInYN('Do you have approved the request token?')) { }

    const accToken = await tmdb.v4.auth.create_access_token({ request_token: reqToken.request_token });

    console.log(`Access token: ${accToken.access_token}`);
}

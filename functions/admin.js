
export async function onRequest({ request, env }) {
    if (!env.FLASK_API_ORIGIN) {
        return new Response("Backend URL not configured", {
            status: 500
        });
    }

    const destination = new URL("/admin", env.FLASK_API_ORIGIN);

    return fetch(new Request(destination, request));
}

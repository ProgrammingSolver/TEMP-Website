
export async function onRequest({ request, env }) {
    const backend = env.FLASK_API_ORIGIN;

    if (!backend) {
        return new Response("Backend URL not configured", {
            status: 500
        });
    }

    const incoming = new URL(request.url);
    const destination = new URL(
        incoming.pathname + incoming.search,
        backend
    );

    return fetch(new Request(destination, request));
}

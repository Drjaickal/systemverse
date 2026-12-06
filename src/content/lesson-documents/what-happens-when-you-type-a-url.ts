
import { validateLessonDocument } from "@/lib/content/lesson-content-schema";
import { hasSimulation } from "@/lib/simulation/registry";

const document = validateLessonDocument({
    provenance: {
        origin: "curated",
        reviewStatus: "reviewed",
    },
    content: {
        version: 1,
        overview:
            "When you enter a URL and press Enter, your browser coordinates several systems. It parses the address, discovers the server's IP address, establishes a connection, sends an HTTP request, receives a response and turns the returned resources into a page you can interact with.",

        learningObjectives: [
            "Understand how a browser parses a URL.",
            "Explain DNS resolution and the role of caching.",
            "Understand TCP connection establishment and TLS.",
            "Follow an HTTP request from browser to server and back.",
            "Explain how the browser processes and renders a response.",
        ],

        sections: [
            {
                id: "url-parsing",
                title: "1. The browser understands the URL",
                blocks: [
                    {
                        type: "text",
                        content:
                            "Consider https://example.com/products?id=42. The browser separates the scheme (https), hostname (example.com), path (/products) and query string (id=42). These parts tell it how to communicate and which resource is being requested.",
                    },
                    {
                        type: "callout",
                        tone: "info",
                        title: "Important distinction",
                        content:
                            "A URL identifies a resource and describes how to access it. It does not directly contain the server's IP address in the usual hostname-based case.",
                    },
                    {
                        type: "list",
                        ordered: false,
                        items: [
                            "Scheme: https",
                            "Hostname: example.com",
                            "Path: /products",
                            "Query string: id=42",
                        ],
                    },
                ],
            },
            {
                id: "dns-resolution",
                title: "2. DNS finds the destination IP",
                blocks: [
                    {
                        type: "text",
                        content:
                            "The browser or operating system may already know the hostname's IP address from a cache. Otherwise, the system uses a DNS resolver to look it up. The resolver may consult its own cache or query the DNS hierarchy before returning an answer.",
                    },
                    {
                        type: "text",
                        content:
                            "DNS is a distributed naming system. It allows people and applications to use memorable hostnames instead of needing to remember IP addresses.",
                    },
                    {
                        type: "callout",
                        tone: "warning",
                        title: "DNS is not always a fresh network lookup",
                        content:
                            "Browser, operating-system and resolver caches can satisfy a lookup. DNS records also have TTL values that influence how long answers may be cached.",
                    },
                ],
            },
            {
                id: "connection",
                title: "3. The browser establishes a connection",
                blocks: [
                    {
                        type: "text",
                        content:
                            "For a typical HTTPS connection using HTTP/1.1 or HTTP/2 over TCP, the client establishes a TCP connection with the server. TCP provides an ordered, reliable byte stream.",
                    },
                    {
                        type: "heading",
                        level: 3,
                        content: "The TCP three-way handshake",
                    },
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "SYN: the client requests a connection.",
                            "SYN-ACK: the server acknowledges and responds.",
                            "ACK: the client acknowledges the response.",
                        ],
                    },
                    {
                        type: "text",
                        content:
                            "After the TCP connection is established, TLS negotiates a secure session. TLS authenticates the server using its certificate and establishes cryptographic keys for protected communication.",
                    },
                    {
                        type: "callout",
                        tone: "info",
                        title: "Not every HTTPS connection uses TCP",
                        content:
                            "HTTP/3 uses QUIC over UDP and integrates the TLS 1.3 handshake into QUIC. The TCP sequence shown in this lesson is the common HTTP/1.1 and HTTP/2 path.",
                    },
                ],
            },
            {
                id: "http-request",
                title: "4. The browser sends an HTTP request",
                blocks: [
                    {
                        type: "text",
                        content:
                            "Once the connection is ready, the browser sends an HTTP request. It includes a method, a target, headers and sometimes a body. The server or an intermediary such as a reverse proxy receives and processes it.",
                    },
                    {
                        type: "code",
                        language: "http",
                        caption: "Simplified HTTP request",
                        code:
                            "GET /products?id=42 HTTP/1.1\nHost: example.com\nAccept: text/html\nUser-Agent: ExampleBrowser/1.0",
                    },
                    {
                        type: "text",
                        content:
                            "The application may authenticate the request, execute business logic, query a database, call other services and construct a response. The exact work depends on the application.",
                    },
                ],
            },
            {
                id: "response-rendering",
                title: "5. The response returns and the browser renders",
                blocks: [
                    {
                        type: "text",
                        content:
                            "The server returns an HTTP response containing a status code, headers and possibly a response body. For a web page, the body commonly contains HTML. The browser parses HTML into the DOM and processes linked resources such as CSS, JavaScript, fonts and images.",
                    },
                    {
                        type: "list",
                        ordered: true,
                        items: [
                            "Receive and process the response.",
                            "Parse HTML and construct the DOM.",
                            "Parse CSS and construct style information.",
                            "Combine structure and styles to calculate layout.",
                            "Paint pixels and composite visual layers.",
                            "Run JavaScript and update the page as needed.",
                        ],
                    },
                    {
                        type: "callout",
                        tone: "success",
                        title: "The journey is complete",
                        content:
                            "The browser now has enough information to display the page. Loading can continue as additional resources arrive and scripts execute.",
                    },
                ],
            },
        ],

        realWorldScenario: {
            title: "Real-world debugging: a website will not open",
            description:
                "Imagine a user reports that example.com is unavailable. Start by checking whether the URL is correct. Then investigate DNS resolution, network reachability, connection establishment, TLS certificate validity, HTTP status codes and server logs. Each stage narrows the possible cause instead of treating every failure as simply a browser problem.",
        },

        interviewQuestions: [
            {
                question: "What happens after you enter a URL in a browser?",
                answer:
                    "The browser parses the URL, resolves the hostname if necessary, establishes the required connection, negotiates TLS for HTTPS, sends an HTTP request, receives the response and processes resources to render the page.",
                difficulty: "beginner",
            },
            {
                question: "Why do we need DNS caching?",
                answer:
                    "Caching reduces repeated DNS lookups, network latency and resolver workload. Cached answers are governed by TTL and may exist at multiple layers.",
                difficulty: "intermediate",
            },
            {
                question: "What is the difference between TCP and TLS?",
                answer:
                    "TCP provides reliable, ordered transport. TLS provides cryptographic protection, integrity and peer authentication. They solve different problems.",
                difficulty: "intermediate",
            },
            {
                question: "Does every HTTPS request use TCP?",
                answer:
                    "No. HTTP/1.1 and HTTP/2 commonly use TCP with TLS, while HTTP/3 uses QUIC over UDP with TLS 1.3 integrated into the QUIC handshake.",
                difficulty: "advanced",
            },
        ],

        references: [
            {
                title: "MDN — How the Web works",
                url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
                sourceType: "official-documentation",
            },
            {
                title: "RFC 9293 — Transmission Control Protocol",
                url: "https://www.rfc-editor.org/rfc/rfc9293",
                sourceType: "research-paper",
            },
            {
                title: "RFC 8446 — TLS 1.3",
                url: "https://www.rfc-editor.org/rfc/rfc8446",
                sourceType: "research-paper",
            },
            {
                title: "RFC 9114 — HTTP/3",
                url: "https://www.rfc-editor.org/rfc/rfc9114",
                sourceType: "research-paper",
            },
        ],

        simulationId: "browser-request",
    },
});

if (
    document.content.simulationId &&
    !hasSimulation(document.content.simulationId)
) {
    throw new Error(
        `Unknown simulation: ${document.content.simulationId}`,
    );
}

export default document;

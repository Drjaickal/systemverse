
import type { SimulationScene } from "@/lib/simulation/types";

export interface BrowserRequestState extends Record<string, unknown> {
  dnsResolved: boolean;
  connected: boolean;
  secure: boolean;
  requested: boolean;
  responded: boolean;
}

export const browserRequestScene: SimulationScene<BrowserRequestState> = {
  id: "browser-request",
  title: "What happens when you type a URL?",
  description:
    "Follow a browser request from the address bar to a server and back again.",

  // Six concise steps, three seconds each.
  duration: 18,

  viewport: {
    width: 960,
    height: 480,
  },

  initialState: {
    dnsResolved: false,
    connected: false,
    secure: false,
    requested: false,
    responded: false,
  },

  steps: [
    {
      id: "url",
      title: "You enter a URL",
      explanation:
        "The browser parses the URL and identifies the hostname, protocol and requested resource.",
      startTime: 0,
      endTime: 3,
    },
    {
      id: "dns",
      title: "DNS finds the server",
      explanation:
        "A DNS resolver looks up the IP address associated with the hostname.",
      startTime: 3,
      endTime: 6,
    },
    {
      id: "tcp",
      title: "A connection is established",
      explanation:
        "For this TCP-based example, the client establishes a transport connection with the server.",
      startTime: 6,
      endTime: 9,
    },
    {
      id: "tls",
      title: "The connection is secured",
      explanation:
        "TLS authenticates the server and establishes keys for protected communication.",
      startTime: 9,
      endTime: 12,
    },
    {
      id: "http",
      title: "The browser sends an HTTP request",
      explanation:
        "The browser sends an HTTP request over the secure connection. The server processes it.",
      startTime: 12,
      endTime: 15,
    },
    {
      id: "response",
      title: "The response returns",
      explanation:
        "The server returns an HTTP response. The browser processes it and renders the page.",
      startTime: 15,
      endTime: 18,
    },
  ],

  events: [
    {
      id: "dns-done",
      at: 6,
      type: "DNS_RESOLVED",
      target: "dnsResolved",
      payload: { value: true },
    },
    {
      id: "tcp-done",
      at: 9,
      type: "TCP_CONNECTED",
      target: "connected",
      payload: { value: true },
    },
    {
      id: "tls-done",
      at: 12,
      type: "TLS_SECURED",
      target: "secure",
      payload: { value: true },
    },
    {
      id: "http-sent",
      at: 15,
      type: "HTTP_REQUEST_SENT",
      target: "requested",
      payload: { value: true },
    },
    {
      id: "response-done",
      at: 18,
      type: "HTTP_RESPONSE_RECEIVED",
      target: "responded",
      payload: { value: true },
    },
  ],
};

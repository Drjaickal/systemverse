
import {
    validateHLDDocument,
} from "../schemas/hld.schema";

const youtubeHLDTemplate = {
    version: 1,

    metadata: {
        slug: "design-youtube",
        title: "Design YouTube: High-Level System Design",
        description:
            "Design a scalable video-sharing platform covering uploads, transcoding, storage, streaming, recommendations and global delivery.",
        category: "system-design",
        difficulty: "advanced",
        estimatedMinutes: 45,
        tags: [
            "system-design",
            "hld",
            "video-streaming",
            "distributed-systems",
            "cdn",
        ],
    },

    problemStatement:
        "Design a global video-sharing platform where users can upload videos, process them into multiple resolutions, discover content, and stream videos reliably across devices and geographic regions. The system should support a large user base, high read traffic, variable video sizes and unpredictable traffic spikes.",

    requirements: {
        functional: [
            {
                description: "Users can upload videos.",
                priority: "must-have",
            },
            {
                description: "The platform processes videos into multiple resolutions and formats.",
                priority: "must-have",
            },
            {
                description: "Users can stream videos with adaptive quality.",
                priority: "must-have",
            },
            {
                description: "Users can search for and discover videos.",
                priority: "must-have",
            },
            {
                description: "Users can like, comment on and subscribe to channels.",
                priority: "nice-to-have",
            },
        ],

        nonFunctional: [
            {
                description: "Video playback should have low startup latency.",
                priority: "must-have",
            },
            {
                description: "The platform should scale horizontally.",
                priority: "must-have",
            },
            {
                description: "Uploaded video data should be durable.",
                priority: "must-have",
            },
            {
                description: "The system should tolerate individual service failures.",
                priority: "must-have",
            },
        ],
    },

    capacityEstimation: {
        assumptions: [
            "Illustrative assumption: 100 million daily active users.",
            "Illustrative assumption: 5 million video uploads per day.",
            "Illustrative assumption: average original upload size is 500 MB.",
            "Illustrative assumption: average user watches 10 videos per day.",
        ],

        estimates: [
            {
                metric: "Daily upload volume",
                value: "5 million × 500 MB = 2.5 PB/day before replication and transcoding.",
            },
            {
                metric: "Average upload rate",
                value: "Approximately 58 uploads per second, averaged across a day.",
            },
            {
                metric: "Daily video views",
                value: "100 million × 10 = 1 billion views/day.",
            },
            {
                metric: "Average view request rate",
                value: "Approximately 11,574 views per second, averaged across a day.",
            },
        ],
    },

    architecture: {
        overview:
            "Use a service-oriented architecture. API Gateway routes client requests to authentication, video metadata, upload, search and engagement services. Video uploads enter object storage and an asynchronous processing pipeline. Transcoded outputs are stored in object storage and distributed through a CDN. Metadata and engagement data are stored separately according to their access patterns.",

        components: [
            {
                name: "API Gateway",
                responsibility:
                    "Routes requests, applies rate limits and performs request-level validation.",
            },
            {
                name: "Authentication Service",
                responsibility:
                    "Authenticates users and manages identity and access permissions.",
            },
            {
                name: "Video Service",
                responsibility:
                    "Manages video metadata, publishing status and ownership.",
            },
            {
                name: "Upload Service",
                responsibility:
                    "Creates upload sessions and manages resumable video uploads.",
            },
            {
                name: "Transcoding Workers",
                responsibility:
                    "Convert uploaded videos into multiple resolutions and streaming formats.",
            },
            {
                name: "Object Storage",
                responsibility:
                    "Stores original uploads, processed video segments, thumbnails and other media assets.",
            },
            {
                name: "CDN",
                responsibility:
                    "Caches and delivers video segments close to viewers.",
            },
            {
                name: "Search Service",
                responsibility:
                    "Indexes searchable video metadata and processes discovery queries.",
            },
            {
                name: "Recommendation Service",
                responsibility:
                    "Ranks candidate videos using viewing history and relevance signals.",
            },
        ],

        dataFlow: [
            "A creator requests an upload session through the API Gateway.",
            "The Upload Service authorizes the request and provides an upload destination.",
            "The client uploads video data to object storage.",
            "An upload-completed event is published to a message queue.",
            "Transcoding workers process the original video asynchronously.",
            "Processed video segments and thumbnails are stored in object storage.",
            "The Video Service updates metadata and publishing status.",
            "The CDN distributes video segments to viewers.",
            "The client uses adaptive bitrate streaming to select suitable video quality.",
        ],
    },

    apiDesign: [
        {
            method: "POST",
            endpoint: "/v1/uploads",
            description:
                "Create a new video upload session.",
        },
        {
            method: "POST",
            endpoint: "/v1/videos",
            description:
                "Register video metadata and initiate publishing.",
        },
        {
            method: "GET",
            endpoint: "/v1/videos/{videoId}",
            description:
                "Retrieve video metadata and playback information.",
        },
        {
            method: "GET",
            endpoint: "/v1/search?q={query}",
            description:
                "Search published videos using a query.",
        },
        {
            method: "POST",
            endpoint: "/v1/videos/{videoId}/likes",
            description:
                "Register a user's like on a video.",
        },
    ],

    deepDives: [
        {
            id: "video-processing",
            title: "Video Upload and Transcoding",
            content:
                "Video processing should happen asynchronously because transcoding can consume significant CPU and GPU resources. An upload-completed event triggers a worker pipeline. Workers validate the media, extract metadata, generate thumbnails and create multiple resolution variants. Jobs should be retryable and idempotent.",
            keyPoints: [
                "Use resumable uploads for large files.",
                "Use queues to decouple uploads from processing.",
                "Track processing states.",
                "Retry transient failures safely.",
            ],
        },
        {
            id: "video-storage",
            title: "Video Storage and Metadata",
            content:
                "Store large media objects in object storage instead of a relational database. Keep video metadata, ownership, visibility and processing state in a database. Store references to object keys rather than embedding media files in metadata records.",
            keyPoints: [
                "Separate media storage from metadata storage.",
                "Use lifecycle policies for old or unused assets.",
                "Consider replication and backup requirements.",
            ],
        },
        {
            id: "video-delivery",
            title: "Video Streaming and CDN",
            content:
                "Use adaptive bitrate streaming with segmented media delivery. A player chooses an appropriate bitrate based on available bandwidth and playback conditions. CDN edge locations cache frequently accessed segments and reduce origin traffic.",
            keyPoints: [
                "Use HLS or MPEG-DASH.",
                "Cache popular video segments near viewers.",
                "Support multiple resolutions and bitrates.",
                "Use origin protection and cache policies.",
            ],
        },
        {
            id: "scaling-and-reliability",
            title: "Scaling and Reliability",
            content:
                "Scale stateless API services horizontally. Partition high-volume metadata and engagement workloads according to access patterns. Use queue backpressure, timeouts, retries with limits, circuit breakers and observability to prevent cascading failures.",
            keyPoints: [
                "Monitor queue lag and worker throughput.",
                "Protect downstream services.",
                "Design for partial failures.",
                "Measure playback startup time and rebuffering.",
            ],
        },
    ],

    tradeoffs: [
        {
            decision: "Object storage instead of database BLOB storage",
            alternatives: [
                "Store media files in relational database BLOBs.",
                "Store media in object storage.",
            ],
            rationale:
                "Object storage is better suited to large media objects and integrates naturally with CDN delivery. Metadata remains easier to query in a database.",
        },
        {
            decision: "Asynchronous transcoding",
            alternatives: [
                "Transcode synchronously during upload.",
                "Process uploads through background workers.",
            ],
            rationale:
                "Background processing prevents long-running transcoding jobs from blocking upload requests and allows independent worker scaling.",
        },
        {
            decision: "CDN-based video delivery",
            alternatives: [
                "Serve every video directly from origin storage.",
                "Distribute video segments through CDN edge locations.",
            ],
            rationale:
                "CDNs reduce origin load and improve delivery latency for geographically distributed viewers, at the cost of cache invalidation and storage complexity.",
        },
    ],

    interviewFollowUps: [
        {
            question: "Why should video transcoding be asynchronous?",
            answer:
                "Transcoding is resource-intensive and may take significant time. Background workers let upload requests finish quickly and allow processing capacity to scale independently.",
            difficulty: "beginner",
        },
        {
            question: "How would you reduce video startup latency?",
            answer:
                "Use CDN edge caching, efficient manifests, suitable initial bitrate selection, geographically distributed delivery and optimized player buffering strategies.",
            difficulty: "intermediate",
        },
        {
            question: "How would you handle a sudden viral video?",
            answer:
                "Use CDN caching, origin shielding, request coalescing, autoscaling for metadata services and capacity-aware protection of backend dependencies.",
            difficulty: "advanced",
        },
        {
            question: "How would you prevent duplicate video processing?",
            answer:
                "Assign stable processing job identifiers, use idempotency keys, track job states and make worker operations safe to retry.",
            difficulty: "advanced",
        },
    ],

    references: [
        {
            title: "Amazon S3 Documentation",
            url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
            sourceType: "official-documentation",
        },
        {
            title: "Google Cloud CDN Documentation",
            url: "https://cloud.google.com/cdn/docs",
            sourceType: "official-documentation",
        },
        {
            title: "HTTP Live Streaming Documentation",
            url: "https://developer.apple.com/streaming/",
            sourceType: "official-documentation",
        },
    ],

    provenance: {
        origin: "curated",
    },

    review: {
        status: "draft",
    },
};

export const youtubeHLD = validateHLDDocument(
    youtubeHLDTemplate,
);

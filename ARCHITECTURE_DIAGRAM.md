# Production-Scale Architecture Diagram & Scaling Strategy (ARCHITECTURE_DIAGRAM.md)

## 1. Overview
High-level production system architecture for a scalable vacation-rental marketplace (like Airbnb) designed to handle millions of concurrent users, instant search queries, real-time booking reservations, and global media distribution.

---

## 2. High-Level Architecture Diagram (Mermaid)

```mermaid
graph TB
    subgraph Client_Layer["Global Client Tier"]
        DesktopWeb["Desktop Web App (Next.js SSR/SSG)"]
        MobileWeb["Mobile Web App (Next.js PWA)"]
        NativeApp["iOS / Android Native Apps"]
    end

    subgraph Edge_CDN_Layer["Global Edge & CDN Layer (Cloudflare / CloudFront)"]
        EdgeDNS["Route53 / Global Anycast DNS"]
        WAF["Edge WAF & DDoS Shield (Cloudflare / Kasada)"]
        ImageCDN["Global Image Optimization & Transformation CDN (Cloudinary / Cloudflare Images)"]
        StaticCDN["Static Asset Cache (HTML/JS/CSS Chunks)"]
    end

    subgraph API_Gateway_Tier["API Gateway & Ingress (Kong / Envoy / AWS API Gateway)"]
        Gateway["GraphQL / REST API Gateway & BFF (Backend-For-Frontend)"]
        RateLimiter["Rate Limiting & Token Bucket Auth Guard"]
        AuthService["Authentication & JWT Session Service (OAuth2 / OIDC)"]
    end

    subgraph Microservices_Tier["Core Microservices Cluster (Kubernetes / EKS)"]
        ListingService["Listing & Metadata Service (Go / Node.js)"]
        SearchService["Search & Spatial Discovery Engine (Elasticsearch / OpenSearch)"]
        BookingService["Booking & Inventory Reservation Engine (Temporal / Node.js)"]
        PricingService["Dynamic Pricing & Fee Calculation Engine"]
        ReviewService["Reviews & User Reputation Service"]
        MediaService["Image Upload & Processing Pipeline (AWS Lambda / S3)"]
        NotificationService["Notification & Webhook Dispatcher (Kafka / SQS)"]
    end

    subgraph Caching_Tier["Distributed Caching & In-Memory State"]
        RedisCluster["Distributed Redis Cluster (Session Store & Hot Listing Cache)"]
        SearchCache["Search Result Cache & Geo-Hash Spatial Cache"]
    end

    subgraph Data_Storage_Tier["Primary Storage & Databases (Multi-AZ)"]
        ListingDB["PostgreSQL / Aurora (Listings, Rules, Properties - Read Replicas)"]
        BookingDB["PostgreSQL (ACID-Compliant Strict Transaction Isolation)"]
        ReviewDB["DynamoDB / Cassandra (High-throughput Review Feeds)"]
        S3Bucket["AWS S3 / Cloud Storage (Original High-Res Media Assets)"]
    end

    subgraph Event_Stream_Tier["Event Streaming & Async Processing"]
        Kafka["Apache Kafka Event Bus (Listing Updates, Bookings, Analytics)"]
        EventWorkers["Async Background Workers (Search Indexing, Email/SMS Dispatch)"]
    end

    subgraph CICD_Deployment_Tier["CI/CD & Deployment Pipeline"]
        GitRepo["Version Control (GitHub / GitLab)"]
        CIPipeline["CI Automation (Lint, Typecheck, Unit & E2E Testing)"]
        PreviewEnv["Ephemeral Preview Environments (PR Staging)"]
        CanaryDeploy["Canary / Blue-Green Rollout (5% -> 25% -> 100%)"]
        HealthMonitor["Telemetry & Automated Rollback Monitor (Datadog / Prometheus)"]
    end

    %% Flow Connections
    DesktopWeb --> EdgeDNS
    MobileWeb --> EdgeDNS
    NativeApp --> EdgeDNS

    EdgeDNS --> WAF
    WAF --> ImageCDN
    WAF --> StaticCDN
    WAF --> Gateway

    Gateway --> RateLimiter
    Gateway --> AuthService
    
    Gateway --> ListingService
    Gateway --> SearchService
    Gateway --> BookingService
    Gateway --> PricingService
    Gateway --> ReviewService

    ListingService --> RedisCluster
    ListingService --> ListingDB
    
    SearchService --> SearchCache
    SearchService --> Elasticsearch
    SearchService --> OpenSearch["OpenSearch Cluster"]

    BookingService --> BookingDB
    BookingService --> RedisCluster
    BookingService --> Kafka

    MediaService --> S3Bucket
    MediaService --> ImageCDN

    Kafka --> EventWorkers
    EventWorkers --> Elasticsearch
    EventWorkers --> NotificationService

    %% CI/CD Flows
    GitRepo --> CIPipeline
    CIPipeline --> PreviewEnv
    CIPipeline --> CanaryDeploy
    CanaryDeploy --> EdgeCDN_Layer
    CanaryDeploy --> Microservices_Tier
    CanaryDeploy --> HealthMonitor
    HealthMonitor -.->|Trigger Instant Rollback on 5xx Spikes| CanaryDeploy
```

---

## 3. Scaling Strategy & Component Details

### 3.1. Frontend & Edge Tier
- **Hybrid Rendering (Next.js App Router)**:
  - **Static Site Generation (SSG) & Incremental Static Regeneration (ISR)**: Static listing pages pre-rendered at the edge with periodic revalidation (e.g. `revalidate: 60`), achieving sub-50ms TTFB globally.
  - **Edge Image Optimization**: Dynamic WebP/AVIF compression and responsive resolution scaling delivered via geographically distributed Edge CDN PoPs.
  - **Client-Side Islands**: Interactive widgets (Sticky Sub-Nav, Reservation calculation, Lightbox, Photo Tour) encapsulated in lightweight Client Components.

### 3.2. Search & Spatial Discovery (Elasticsearch / OpenSearch)
- **Geo-Hashing & Bounding Box Queries**: High-speed geo-distance filtering and polygon radius searches for properties within target beach/neighborhood zones.
- **Async Index Syncing**: Database mutations in PostgreSQL emit events via Apache Kafka; Debezium CDC and consumer workers sync modifications to Elasticsearch with sub-second latency.

### 3.3. High-Concurrency Booking Engine (ACID & Distributed Locks)
- **Double-Booking Prevention**: Distributed Redis Redlock + PostgreSQL serializable row locks for deterministic date reservation slots.
- **Two-Phase Commit (2PC) / Saga Pattern**: Coordinated reservation hold, payment capture (Stripe/Razorpay), and calendar commitment orchestrated via Temporal.io workflows.

### 3.4. High-Availability Data Storage & Caching
- **PostgreSQL Read Replicas**: Master-writer instance for booking transactions with 5+ read replicas across multiple availability zones.
- **Multi-Tier Caching**: Multi-level Redis caching (L1 in-memory LRU cache + L2 distributed Redis cluster) with write-through invalidation on listing edits.

### 3.5. Deployment & CI/CD Scaling Strategy
- **Automated Validation Pipeline**:
  - Every commit and pull request triggers automated linting, strict TypeScript static checking (`tsc --noEmit`), component unit tests, and headless browser regression suites.
  - Pull requests automatically spawn ephemeral preview deployments (via Vercel / AWS Amplify preview environments) for stakeholder and visual QA before merge.
- **Zero-Downtime Blue-Green & Canary Rollouts**:
  - Production deployments employ a Canary progressive traffic shift ($5\% \rightarrow 25\% \rightarrow 50\% \rightarrow 100\%$) using edge router traffic splitting.
  - Real-time telemetry (APM, p99 latency, 5xx error rate) is continuously monitored.
- **Instant Automated Rollback**:
  - If error budgets or health check thresholds are violated during deployment, the traffic director automatically reverts traffic instantly to the previous immutable release artifact with zero downtime.
- **Global Multi-Region Edge Distribution**:
  - Static bundles, ISR pages, and media assets are deployed to 300+ Edge CDN Points of Presence (PoPs) globally with Anycast DNS routing to ensure resilient worldwide availability.

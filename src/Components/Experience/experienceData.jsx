import img_cogno from '../../Images/cognologix_logo.jpeg';
import img_intraedge from '../../Images/intraedge_logo.png';

export const data = [
    {
        "id": 2,
        "logo": img_intraedge,
        "duration": "Aug 2025 – Present",
        "companyName": "Intraedge (Citizens Bank)",
        "designation": "Senior Software Engineer",
        "summary": "Leading event-driven, RAG-powered automation on Java/Spring Boot and Kafka, turning vendor outage and maintenance notices into ServiceNow incidents with no manual tracking.",
        "metrics": [
            { "value": ">95%", "label": "faster processing (2–3 days to <1 hr)" },
            { "value": "50", "label": "parallel ingestion threads" },
            { "value": "90%+", "label": "test coverage" },
            { "value": "~2%", "label": "lower operational cost" },
        ],
        "projects": [
            {
                "name": "AI-Assisted Vendor Notification System",
                "tagline": "Event-driven pipeline from vendor RSS & email to ServiceNow incidents",
                "description": [
                    "Designed and built an event-driven platform that turns vendor outage and maintenance notices from RSS and email into ServiceNow incidents automatically, removing manual tracking and dependency on multiple teams.",
                    "Built fault-tolerant RSS and O365 email scraper microservices with 50-thread parallel processing and the Microsoft Graph API, using ETag caching, content hashing, deduplication and exponential backoff to publish normalized events to Kafka reliably.",
                    "Built the Vendor Processor orchestrator, which uses a RAG (retrieval-augmented generation) pipeline to validate and enrich multi-source payloads before auto-creating ServiceNow tickets, cutting processing time by over 95% (2–3 days to under 1 hour) and operational costs by ~2%.",
                    "Owned production reliability, security and code quality across ingestion and orchestration services: monitored dashboards, resolved production incidents, kept test coverage above 90%, enforced SonarQube quality gates and fixed CVE and license vulnerabilities flagged by Nexus IQ.",
                    "Built a micro-frontend for vendor onboarding/offboarding, incident pipeline tracking for audit and status, and dashboards with weekly and monthly incident analytics across RSS feeds, emails and API webhooks.",
                ],
                "tech": ["Java", "Spring Boot", "Kafka", "PostgreSQL", "React", "Docker", "RAG", "Microsoft Graph API"],
            },
        ],
    },
    {
        "id": 1,
        "logo": img_cogno,
        "duration": "Oct 2022 – Jul 2025",
        "companyName": "Cognologix Technologies Pvt Ltd",
        "designation": "Associate Product Developer",
        "summary": "Backend engineer building Java/Spring Boot microservices on AWS, with a focus on performance, real-time data and code quality.",
        "metrics": [
            { "value": "30%", "label": "higher API throughput" },
            { "value": "15%", "label": "faster API responses" },
            { "value": "92%", "label": "code coverage" },
            { "value": "25%", "label": "fewer production defects" },
        ],
        "projects": [
            {
                "name": "Xponent Power",
                "tagline": "Smart solar awning & energy monitoring for RVs",
                "description": [
                    "Built and optimized scalable microservices that control solar awnings on RVs and monitor energy use.",
                    "Cut API response time by 15% and raised request throughput by 30% through query tuning and latency fixes.",
                    "Built real-time RV location streaming with Kafka, giving owners continuous tracking in their app.",
                    "Integrated AWS Cognito, S3, SES, SNS, IAM and API Gateway for secure authentication, storage and messaging.",
                    "Raised code coverage to 92% with JUnit, Testcontainers and SonarQube, which led to 25% fewer production defects.",
                ],
                "tech": ["Java", "Spring Boot", "Kafka", "PostgreSQL", "AWS", "JUnit"],
            },
            {
                "name": "Allocation Management System",
                "tagline": "Monthly project allocation planning & tracking",
                "description": [
                    "Built a microservice to plan and track monthly project allocations, giving teams clear visibility into projects and individual contributions.",
                    "Cut task-assignment time by 30% and shortened project delivery timelines.",
                    "Built REST APIs for data extraction and business calculations.",
                    "Added real-time notifications and alerts so cross-functional teams stay in sync.",
                    "Used SonarQube to catch issues early and reduce technical debt.",
                    "Contributed to the React front end for smooth UI integration.",
                ],
                "tech": ["Java", "Spring Boot", "React", "MySQL", "JUnit"],
            },
        ],
    },
];

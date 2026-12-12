// System Design learning roadmap: phases in dependency order, each with topics that say what to
// learn, why it matters, how deep to go and a real-world example on the Angular / Node.js /
// NestJS / PostgreSQL / MongoDB / Redis / AWS stack. `dependsOn` holds topic ids from this file.

/** must = required before moving on, should = expected at senior level, advanced = differentiator. */
export type TopicDepth = 'must' | 'should' | 'advanced';

export interface StudyLink {
  label: string;
  /** Router link, e.g. ['/core-concepts', 'how-dns-works']. */
  link: string[];
  /** Query params, e.g. { topic: 'nodejs-caching' } for an Interview Q&A topic. */
  query?: Record<string, string>;
}

/** A link outside PrepHub (System Design Primer, papers, official docs). Opens in a new tab. */
export interface ExternalRef {
  label: string;
  href: string;
  /** The subtopic (usually one `learn` bullet) this resource covers. Unset = the whole topic. */
  about?: string;
}

export interface RoadmapTopic {
  id: string;
  title: string;
  depth: TopicDepth;
  /** One line: why this matters for building or designing systems. */
  why: string;
  /** What you need to understand. */
  learn: string[];
  /** How deep to study it, and what "enough" looks like. */
  howDeep: string;
  /** A concrete scenario on the Angular / Node.js / NestJS / PostgreSQL / MongoDB / Redis / AWS stack. */
  example: string;
  /** Topic ids that should be understood first. */
  dependsOn: string[];
  /** Matching PrepHub lessons. */
  study?: StudyLink[];
  /** Learning resources outside PrepHub, grouped in the UI by `about`. */
  references?: ExternalRef[];
  /** Added in the latest roadmap review; shown with a "New" badge. */
  isNew?: boolean;
}

export interface RoadmapPhase {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  icon: string;
  /** Rough time at 8–10 hours a week. */
  duration: string;
  goal: string;
  /** Phase ids this phase builds on. */
  requires: string[];
  topics: RoadmapTopic[];
  exercise: {
    title: string;
    steps: string[];
    /** What a good result contains, for checking your own work. */
    lookFor: string[];
  };
  /** Case study topic ids whose prerequisites are complete once this phase is done. */
  unlocks?: string[];
  /** Checklist: you are ready for the next phase when you can do all of these. */
  readyWhen: string[];
}

export const DEPTH_LABELS: Record<TopicDepth, string> = {
  must: 'Must know',
  should: 'Should know',
  advanced: 'Advanced',
};

export const DEPTH_HINTS: Record<TopicDepth, string> = {
  must: 'Required before moving on. Expect interview questions on these.',
  should: 'Expected at senior level. Learn well enough to discuss trade-offs.',
  advanced: 'Differentiators for senior and staff roles. Come back after a first pass.',
};

const concept = (label: string, id: string): StudyLink => ({ label, link: ['/core-concepts', id] });
const design = (label: string, id: string): StudyLink => ({ label, link: ['/system-design', id] });
const practice = (label: string, topic: string): StudyLink => ({
  label,
  link: ['/questions'],
  query: { topic },
});
const ref = (label: string, href: string, about?: string): ExternalRef =>
  about ? { label, href, about } : { label, href };

const PRIMER = 'https://github.com/donnemartin/system-design-primer';
const primer = (label: string, anchor: string, about?: string) =>
  ref(`System Design Primer: ${label}`, `${PRIMER}#${anchor}`, about);
const primerSolution = (label: string, folder: string, about?: string) =>
  ref(
    `System Design Primer solution: ${label}`,
    `${PRIMER}/blob/master/solutions/system_design/${folder}/README.md`,
    about,
  );

/** Checklist shown between Phase 4 and Phase 5. */
export const SYSTEM_DESIGN_GATE: string[] = [
  'Trace a request from an Angular click to PostgreSQL and back, naming every hop (DNS, TCP, TLS, CDN, load balancer, Node.js, database).',
  'Explain why a CPU-heavy task in one Node.js request slows down every other request.',
  'Design a normalized PostgreSQL schema with the right indexes, and explain which isolation level a checkout needs.',
  'Explain what happens when a network call times out but the server actually processed it, and how idempotency fixes it.',
  'Describe replication lag, eventual consistency and CAP using a real database (RDS read replicas, MongoDB, DynamoDB), not just definitions.',
  'Estimate QPS, storage and bandwidth for a feature from daily active users within a few minutes.',
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'prerequisites',
    number: 1,
    title: 'Prerequisite Fundamentals',
    shortTitle: 'Fundamentals',
    icon: 'ti-cpu',
    duration: '2 weeks',
    goal: 'Understand what actually happens inside one machine: how code runs, waits, shares memory and stores data. Every scaling decision later is a reaction to these limits.',
    requires: [],
    topics: [
      {
        id: 'processes-threads',
        title: 'Processes, threads and the Node.js event loop',
        depth: 'must',
        why: 'Concurrency limits on one machine decide when you need more machines, worker threads or a queue.',
        learn: [
          'Process vs thread, and what a context switch costs',
          'CPU-bound vs I/O-bound work',
          'Event loop phases, the microtask queue and the libuv thread pool',
          'Why blocking the event loop blocks every request on that instance',
          'Cluster mode, worker_threads and child processes: when to use each',
        ],
        howDeep:
          'Deep. You should be able to explain, without notes, why one slow request in Node.js can raise latency for all users, and name three ways to fix it.',
        example:
          'A NestJS endpoint that generates a PDF report with a synchronous library raises P99 latency for the whole API. Fix: move the work to worker_threads, or push a job to a BullMQ queue on Redis and let a separate worker produce the file.',
        dependsOn: [],
        study: [practice('Node.js fundamentals questions', 'nodejs-fundamentals')],
        references: [
          ref(
            'Node.js workers explained: threads vs processes vs event loop',
            'https://medium.com/@vinaykumarbr07/node-js-workers-explained-threads-vs-processes-vs-event-loop-vs-memory-sharing-c0a88c22a41a',
          ),
          ref(
            'OSTEP: Processes (free OS textbook chapter)',
            'https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf',
            'Process vs thread',
          ),
          ref(
            'OSTEP: Concurrency and threads',
            'https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf',
            'Process vs thread',
          ),
          ref(
            'Node.js docs: Blocking vs non-blocking',
            'https://nodejs.org/learn/asynchronous-work/overview-of-blocking-vs-non-blocking',
            'CPU-bound vs I/O-bound',
          ),
          ref(
            'Node.js docs: The event loop, timers and process.nextTick()',
            'https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick',
            'Event loop',
          ),
          ref(
            'What the heck is the event loop anyway? (Philip Roberts, JSConf EU)',
            'https://www.youtube.com/watch?v=8aGhZQkoFbQ',
            'Event loop',
          ),
          ref(
            'Tasks, microtasks, queues and schedules (Jake Archibald)',
            'https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/',
            'Event loop',
          ),
          ref(
            'libuv design overview: event loop and thread pool',
            'https://docs.libuv.org/en/v1.x/design.html',
            'Event loop',
          ),
          ref(
            "Node.js docs: Don't block the event loop (or the worker pool)",
            'https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop',
            'Blocking the event loop',
          ),
          ref(
            'Node.js API: worker_threads',
            'https://nodejs.org/api/worker_threads.html',
            'Cluster, worker_threads, child processes',
          ),
          ref(
            'Node.js API: cluster',
            'https://nodejs.org/api/cluster.html',
            'Cluster, worker_threads, child processes',
          ),
          ref(
            'Node.js API: child_process',
            'https://nodejs.org/api/child_process.html',
            'Cluster, worker_threads, child processes',
          ),
        ],
      },
      {
        id: 'memory-storage-latency',
        title: 'Memory, disk and network: latency numbers',
        depth: 'must',
        why: 'Caching, database choice and estimation are all reasoning about orders of magnitude.',
        learn: [
          'Rough latency of L1 cache, RAM, SSD, same-datacenter network round trip and cross-region round trip',
          'Sequential vs random I/O',
          'Why serialization and payload size matter at scale',
          'Memory limits of a Node.js process (heap size, garbage collection pauses)',
          'The classic "latency numbers every programmer should know" table predates NVMe SSDs and faster networks: use it for orders of magnitude, not exact values',
        ],
        howDeep:
          'Know the orders of magnitude (nanoseconds, microseconds, milliseconds), not exact numbers. Enough to explain why Redis answers in under a millisecond and a cross-region call takes about 100 ms.',
        example:
          'A product page makes 12 sequential calls from Node.js to PostgreSQL, each about 2 ms, plus one cross-region call to a payment API at 120 ms. The cross-region call dominates, so caching it or moving it off the critical path matters more than tuning SQL.',
        dependsOn: ['processes-threads'],
        references: [
          primer(
            'Latency numbers',
            'latency-numbers-every-programmer-should-know',
            'Latency numbers',
          ),
          ref(
            'Interactive latency numbers by year (Colin Scott)',
            'https://colin-scott.github.io/personal_website/research/interactive_latency.html',
            'Latency numbers',
          ),
          ref(
            'Napkin math: up-to-date performance numbers (Simon Eskildsen)',
            'https://github.com/sirupsen/napkin-math',
            'Latency numbers',
          ),
          ref(
            'The pathologies of big data (ACM Queue)',
            'https://queue.acm.org/detail.cfm?id=1563874',
            'Sequential vs random I/O',
          ),
          ref(
            'Node.js docs: Understanding and tuning memory',
            'https://nodejs.org/learn/diagnostics/memory/understanding-and-tuning-memory',
            'Node.js memory and GC',
          ),
          ref(
            'V8 blog: Trash talk, the Orinoco garbage collector',
            'https://v8.dev/blog/trash-talk',
            'Node.js memory and GC',
          ),
        ],
      },
      {
        id: 'data-structures-systems',
        title: 'Data structures behind real systems',
        depth: 'must',
        why: 'Databases, caches and search engines are data structures with a network in front of them.',
        learn: [
          'Hash tables (Redis keys, hash-based sharding)',
          'B-trees (PostgreSQL and MongoDB indexes)',
          'LSM trees, at a high level (Cassandra, DynamoDB, RocksDB)',
          'Heaps and sorted sets (leaderboards, schedulers, top-K)',
          'Tries (autocomplete) and Bloom filters (cheap "definitely not present" checks)',
          'Probabilistic counting: HyperLogLog (unique visitors) and Count-Min sketch (approximate top-K and heavy hitters)',
          'Big-O for reads and writes on each of these',
        ],
        howDeep:
          'Medium. Know which structure each system uses and its read and write cost. You do not need to implement a B-tree.',
        example:
          'A Redis sorted set (ZADD, ZREVRANGE) gives an O(log n) leaderboard; doing the same with ORDER BY score LIMIT 10 on a busy PostgreSQL table needs an index and still costs more per request.',
        dependsOn: [],
        references: [
          ref('Big-O cheat sheet', 'https://www.bigocheatsheet.com/'),
          ref(
            'B-trees and database indexes (PlanetScale, interactive)',
            'https://planetscale.com/blog/btrees-and-database-indexes',
            'B-trees',
          ),
          ref(
            'Log-structured merge trees (Ben Stopford)',
            'https://benstopford.com/2015/02/14/log-structured-merge-trees/',
            'LSM trees',
          ),
          ref(
            'RocksDB overview',
            'https://github.com/meta/rocksdb/wiki/RocksDB-Overview',
            'LSM trees',
          ),
          ref(
            'Redis docs: Sorted sets',
            'https://redis.io/docs/latest/develop/data-types/sorted-sets/',
            'Hash tables and sorted sets',
          ),
          ref(
            'Bloom filters by example (interactive)',
            'https://llimllib.github.io/bloomfilter-tutorial/',
            'Bloom filters',
          ),
          ref(
            'Redis docs: HyperLogLog',
            'https://redis.io/docs/latest/develop/data-types/probabilistic/hyperloglogs/',
            'HyperLogLog and Count-Min sketch',
          ),
          ref(
            'Redis docs: Count-min sketch',
            'https://redis.io/docs/latest/develop/data-types/probabilistic/count-min-sketch/',
            'HyperLogLog and Count-Min sketch',
          ),
        ],
      },
      {
        id: 'concurrency-races',
        title: 'Concurrency, race conditions and locking',
        depth: 'must',
        why: 'Two requests touching the same data at the same time is the root of most production data bugs.',
        learn: [
          'Race conditions and check-then-act bugs',
          'Atomic operations',
          'Pessimistic locking vs optimistic locking (version columns)',
          'Deadlocks and how to avoid them (consistent lock order, short transactions)',
          'Why Node.js being single-threaded does not prevent races across async calls or across instances',
        ],
        howDeep:
          'Deep. You should be able to spot a race in a code review and fix it at the database level, not with an in-memory flag.',
        example:
          'Two users buy the last item at the same time. Reading stock, checking it in Node.js and then writing it oversells. Fix: UPDATE products SET stock = stock - 1 WHERE id = $1 AND stock > 0 and check the affected row count, or use SELECT … FOR UPDATE inside a transaction.',
        dependsOn: ['processes-threads'],
        references: [
          ref(
            'Node.js race conditions (Node.js design patterns, Luciano Mammino)',
            'https://nodejsdesignpatterns.com/blog/node-js-race-conditions/',
            'Race conditions in Node.js',
          ),
          ref(
            'Redis docs: INCR and atomic counters',
            'https://redis.io/docs/latest/commands/incr/',
            'Atomic operations',
          ),
          ref(
            'Optimistic vs pessimistic locking (Vlad Mihalcea)',
            'https://vladmihalcea.com/optimistic-vs-pessimistic-locking/',
            'Pessimistic vs optimistic locking',
          ),
          ref(
            'PostgreSQL docs: Explicit locking',
            'https://www.postgresql.org/docs/current/explicit-locking.html',
            'Pessimistic vs optimistic locking',
          ),
          ref(
            'PostgreSQL docs: Deadlocks',
            'https://www.postgresql.org/docs/current/explicit-locking.html#LOCKING-DEADLOCKS',
            'Deadlocks',
          ),
        ],
      },
      {
        id: 'solid-separation',
        title: 'SOLID, coupling, cohesion and separation of concerns',
        depth: 'must',
        why: 'Service boundaries in system design are the same idea as module boundaries in code, at a larger scale.',
        learn: [
          'The five SOLID principles with a real example of each',
          'Coupling vs cohesion',
          'Dependency inversion and dependency injection',
          'Layered architecture: controller, service, repository',
        ],
        howDeep:
          'Medium. Be able to explain how NestJS modules and providers or Angular services apply these, and when following a principle strictly adds needless complexity.',
        example:
          'An OrdersService that calls Stripe directly cannot be tested or switched to Razorpay. Introduce a PaymentGateway interface, inject an implementation through NestJS DI, and the service no longer depends on a vendor.',
        dependsOn: [],
        references: [
          ref(
            'SOLID: the first five principles of object-oriented design (DigitalOcean)',
            'https://www.digitalocean.com/community/conceptual-articles/s-o-l-i-d-the-first-five-principles-of-object-oriented-design',
            'SOLID',
          ),
          ref(
            'Cohesion and coupling: the difference (Enterprise Craftsmanship)',
            'https://enterprisecraftsmanship.com/posts/cohesion-coupling-difference/',
            'Coupling vs cohesion',
          ),
          ref(
            'Inversion of control containers and the dependency injection pattern (Martin Fowler)',
            'https://martinfowler.com/articles/injection.html',
            'Dependency injection',
          ),
          ref(
            'NestJS docs: Providers and dependency injection',
            'https://docs.nestjs.com/providers',
            'Dependency injection',
          ),
          ref(
            'Angular docs: Dependency injection',
            'https://angular.dev/guide/di',
            'Dependency injection',
          ),
          ref(
            'Presentation, domain, data layering (Martin Fowler)',
            'https://martinfowler.com/bliki/PresentationDomainDataLayering.html',
            'Layered architecture',
          ),
        ],
      },
      {
        id: 'design-patterns',
        title: 'Core design patterns',
        depth: 'should',
        why: 'Patterns are the shared vocabulary for low-level design rounds and for describing architecture.',
        learn: [
          'Strategy, Factory, Adapter, Decorator',
          'Observer and pub/sub (RxJS, EventEmitter)',
          'Repository and Unit of Work',
          'Middleware / chain of responsibility (Express, NestJS interceptors, Angular HTTP interceptors)',
        ],
        howDeep:
          'Medium. Recognize them in frameworks you already use, and apply them in a 45-minute LLD round.',
        example:
          'An Angular HTTP interceptor chain (auth header, retry, error toast) and NestJS interceptors (logging, caching) are both chain of responsibility. A notification service with EmailSender, SmsSender and PushSender is Strategy plus Factory.',
        dependsOn: ['solid-separation'],
        study: [practice('Design pattern questions', 'nodejs-design-patterns')],
        references: [
          ref(
            'Refactoring.Guru: design patterns catalog with TypeScript examples',
            'https://refactoring.guru/design-patterns/catalog',
          ),
          ref(
            'Node.js API: EventEmitter',
            'https://nodejs.org/api/events.html',
            'Observer and pub/sub',
          ),
          ref('RxJS overview', 'https://rxjs.dev/guide/overview', 'Observer and pub/sub'),
          ref(
            'Repository (Patterns of Enterprise Application Architecture)',
            'https://martinfowler.com/eaaCatalog/repository.html',
            'Repository and Unit of Work',
          ),
          ref(
            'Unit of Work (Patterns of Enterprise Application Architecture)',
            'https://martinfowler.com/eaaCatalog/unitOfWork.html',
            'Repository and Unit of Work',
          ),
          ref(
            'Express: Using middleware',
            'https://expressjs.com/en/guide/using-middleware/',
            'Middleware / chain of responsibility',
          ),
          ref(
            'NestJS docs: Interceptors',
            'https://docs.nestjs.com/interceptors',
            'Middleware / chain of responsibility',
          ),
        ],
      },
      {
        id: 'estimation-math',
        title: 'Back-of-the-envelope math',
        depth: 'must',
        why: 'Numbers decide architecture. 100 requests a second and 100,000 requests a second need different designs.',
        learn: [
          'Powers of two and 1 KB / 1 MB / 1 GB / 1 TB',
          'Daily active users to requests per second (86,400 seconds a day, peak is 2–5× average)',
          'Storage growth per day and per year',
          'Bandwidth and the read:write ratio',
        ],
        howDeep:
          'Practise until you can estimate QPS and storage for a feature in under three minutes, rounding aggressively.',
        example:
          '1M daily users, each placing 2 orders a day at 2 KB each: about 23 writes/s on average, ~100/s at peak, and roughly 1.5 TB of order data a year. One PostgreSQL primary handles this easily, so sharding would be premature.',
        dependsOn: ['memory-storage-latency'],
        study: [concept('Back-of-the-envelope estimation', 'back-of-the-envelope-estimation')],
        references: [
          ref(
            'ByteByteGo: Back-of-the-envelope estimation',
            'https://bytebytego.com/courses/system-design-interview/back-of-the-envelope-estimation',
          ),
          primer('Powers of two table', 'powers-of-two-table', 'Powers of two'),
          ref(
            'Napkin math: estimation reference and exercises',
            'https://github.com/sirupsen/napkin-math',
          ),
        ],
      },
      {
        id: 'serialization',
        title: 'Data formats, encoding and compression',
        depth: 'should',
        why: 'Payload format affects latency, bandwidth and how services evolve their contracts.',
        learn: [
          'JSON vs Protocol Buffers vs MessagePack',
          'UTF-8, Base64 and why Base64 grows data by about 33%',
          'Gzip and Brotli compression',
          'Schema evolution: adding fields without breaking old clients',
        ],
        howDeep:
          'Light to medium. Know the trade-offs; you will go deeper when choosing protocols in Phase 7.',
        example:
          'Uploading images as Base64 inside JSON from Angular bloats requests and Node.js memory. Upload directly to S3 with a pre-signed URL instead, and send only the object key to the API.',
        dependsOn: [],
        references: [
          ref(
            'Protocol Buffers overview',
            'https://protobuf.dev/overview/',
            'JSON vs Protobuf vs MessagePack',
          ),
          ref('MessagePack', 'https://msgpack.org/', 'JSON vs Protobuf vs MessagePack'),
          ref(
            'The absolute minimum every developer must know about Unicode (Joel Spolsky)',
            'https://www.joelonsoftware.com/2003/10/08/the-absolute-minimum-every-software-developer-absolutely-positively-must-know-about-unicode-and-character-sets-no-excuses/',
            'UTF-8 and Base64',
          ),
          ref(
            'MDN: Base64',
            'https://developer.mozilla.org/en-US/docs/Glossary/Base64',
            'UTF-8 and Base64',
          ),
          ref(
            'MDN: Compression in HTTP',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression',
            'Gzip and Brotli',
          ),
          ref('Node.js API: zlib', 'https://nodejs.org/api/zlib.html', 'Gzip and Brotli'),
          ref(
            'Schema evolution in Avro, Protocol Buffers and Thrift (Martin Kleppmann)',
            'https://martin.kleppmann.com/2012/12/05/schema-evolution-in-avro-protocol-buffers-thrift.html',
            'Schema evolution',
          ),
          ref(
            'Protocol Buffers: Updating a message type',
            'https://protobuf.dev/programming-guides/proto3/#updating',
            'Schema evolution',
          ),
        ],
      },
      {
        id: 'node-streams',
        title: 'Streams, backpressure and large payloads in Node.js',
        depth: 'should',
        isNew: true,
        why: 'Reading a large file, export or upload fully into memory is the easiest way to crash a Node.js instance; streams keep memory flat.',
        learn: [
          'Readable, writable, duplex and transform streams',
          'Backpressure: highWaterMark, write() returning false and the drain event',
          'stream.pipeline() for error handling and cleanup, instead of chained .pipe() calls',
          'Async iteration over streams (for await … of)',
          'Streaming HTTP responses, CSV exports and database cursors',
          'Streaming uploads straight to object storage instead of buffering them in memory or on disk',
        ],
        howDeep:
          'Medium. You should be able to explain why loading a 2 GB file with readFile fails, and write a pipeline that streams rows from PostgreSQL into a gzipped CSV response with flat memory use.',
        example:
          'An admin "export all orders" endpoint in NestJS loads 3 million rows into an array and the container is OOM-killed. Fix: stream rows with pg-query-stream, transform each into a CSV line, gzip it and send it to the response with stream.pipeline(), so memory stays at a few megabytes whatever the size of the export.',
        dependsOn: ['processes-threads', 'memory-storage-latency'],
        references: [
          ref('Node.js API: Stream', 'https://nodejs.org/api/stream.html'),
          ref(
            'Node.js docs: Backpressuring in streams',
            'https://nodejs.org/learn/modules/backpressuring-in-streams',
            'Backpressure',
          ),
          ref(
            'Node.js API: stream.pipeline()',
            'https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-callback',
            'pipeline() and error handling',
          ),
          ref(
            'NestJS docs: Streaming files',
            'https://docs.nestjs.com/techniques/streaming-files',
            'Streaming files and exports',
          ),
          ref(
            'pg-query-stream: stream PostgreSQL rows with a cursor',
            'https://github.com/brianc/node-postgres/tree/master/packages/pg-query-stream',
            'Streaming database rows',
          ),
          ref(
            'AWS SDK v3: Upload large files with @aws-sdk/lib-storage',
            'https://github.com/aws/aws-sdk-js-v3/tree/main/lib/lib-storage',
            'Streaming uploads to S3',
          ),
        ],
      },
    ],
    exercise: {
      title: 'Measure the event loop',
      steps: [
        'Write an Express or NestJS endpoint that does a CPU-heavy loop for 200 ms.',
        'Load test it with autocannon or k6 and record P50 and P99 latency of a second, cheap endpoint.',
        'Move the heavy work to worker_threads and run the test again.',
        'Write down what changed and why.',
      ],
      lookFor: [
        'P99 of the cheap endpoint rises to roughly the blocking time while the heavy endpoint is under load',
        'After the change, the cheap endpoint stays fast even though the heavy one is still slow',
        'An explanation in terms of the single event loop thread, not "Node.js is slow"',
      ],
    },
    readyWhen: [
      'You can explain the event loop and why blocking it hurts every request.',
      'You can fix a stock oversell race at the database level.',
      'You can estimate QPS and yearly storage from daily users.',
    ],
  },
  {
    id: 'networking',
    number: 2,
    title: 'Networking and Client-Server Architecture',
    shortTitle: 'Networking',
    icon: 'ti-network',
    duration: '2–3 weeks',
    goal: 'Follow a request from the browser to the server and back, and understand every layer it crosses. Most latency, security and caching decisions happen here.',
    requires: ['prerequisites'],
    topics: [
      {
        id: 'ip-tcp-udp',
        title: 'How the internet works: IP, ports, TCP and UDP',
        depth: 'must',
        why: 'Connection setup cost, reliability and ordering come from the transport layer.',
        learn: [
          'IP addresses, ports, private vs public addresses',
          'TCP three-way handshake, reliability, ordering, flow and congestion control',
          'UDP and where it fits (DNS, video, gaming, QUIC)',
          'The TCP/IP layers at a high level (you do not need to memorize OSI)',
        ],
        howDeep:
          'Medium. Explain why opening a new connection per request is slow and why HTTP/3 moved to UDP.',
        example:
          'A Node.js service calling another service without keep-alive opens a new TCP (and TLS) connection per request, adding several round trips. Enabling an HTTP agent with keepAlive: true removes that cost.',
        dependsOn: ['memory-storage-latency'],
        study: [
          concept('How the internet works', 'how-internet-works'),
          practice('Networking questions', 'nodejs-networking'),
        ],
        references: [
          ref(
            'High Performance Browser Networking: Building blocks of TCP (free book)',
            'https://hpbn.co/building-blocks-of-tcp/',
          ),
          ref(
            'Cloudflare: What is an IP address?',
            'https://www.cloudflare.com/learning/dns/glossary/what-is-my-ip-address/',
            'IP addresses and ports',
          ),
          ref(
            'Cloudflare: What is TCP/IP?',
            'https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/',
            'TCP',
          ),
          ref(
            'High Performance Browser Networking: Building blocks of UDP',
            'https://hpbn.co/building-blocks-of-udp/',
            'UDP and QUIC',
          ),
          ref(
            'Cloudflare: What is UDP?',
            'https://www.cloudflare.com/learning/ddos/glossary/user-datagram-protocol-udp/',
            'UDP and QUIC',
          ),
          ref(
            'Cloudflare: What is the OSI model?',
            'https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/',
            'TCP/IP layers',
          ),
        ],
      },
      {
        id: 'dns',
        title: 'DNS resolution',
        depth: 'must',
        why: 'DNS is the first hop of every request, and a common tool for failover and traffic routing.',
        learn: [
          'Recursive resolvers, root, TLD and authoritative servers',
          'Record types: A, AAAA, CNAME, ALIAS, MX, TXT',
          'TTL and caching at each level',
          'DNS-based routing: latency, geolocation, weighted and failover policies',
        ],
        howDeep:
          'Medium. Explain why a DNS change takes time to apply and how Route 53 failover routing works.',
        example:
          'Route 53 points api.example.com to an ALB with an ALIAS record and a health check. If the primary region fails the check, failover routing sends traffic to a standby region. A long TTL slows that switch down.',
        dependsOn: ['ip-tcp-udp'],
        study: [concept('How DNS works', 'how-dns-works')],
        references: [
          ref('Cloudflare: What is DNS?', 'https://www.cloudflare.com/learning/dns/what-is-dns/'),
          ref('How DNS works (illustrated comic)', 'https://howdns.works/'),
          primer('Domain name system', 'domain-name-system'),
          ref(
            'Cloudflare: DNS records',
            'https://www.cloudflare.com/learning/dns/dns-records/',
            'Record types',
          ),
          ref(
            'Cloudflare: What is time-to-live (TTL)?',
            'https://www.cloudflare.com/learning/cdn/glossary/time-to-live-ttl/',
            'TTL and caching',
          ),
          ref(
            'AWS Route 53: Choosing a routing policy',
            'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html',
            'DNS-based routing',
          ),
        ],
      },
      {
        id: 'http',
        title: 'HTTP: methods, status codes, headers and versions',
        depth: 'must',
        why: 'HTTP semantics decide what can be cached, retried safely and debugged.',
        learn: [
          'Methods and which are safe and idempotent (GET, PUT, DELETE vs POST, PATCH)',
          'Status code families and the common ones (200, 201, 204, 301, 304, 400, 401, 403, 404, 409, 429, 500, 502, 503, 504)',
          'Request and response headers, cookies',
          'Keep-alive and connection reuse',
          'HTTP/1.1 vs HTTP/2 (multiplexing) vs HTTP/3 (QUIC)',
        ],
        howDeep:
          'Deep. You should choose the right status code and method by reflex and explain the difference between 502, 503 and 504 when debugging.',
        example:
          'A NestJS endpoint returns 200 with { error: "not found" }. The Angular app cannot tell errors apart, CDN caches the error and monitoring shows zero errors. Returning 404 fixes all three.',
        dependsOn: ['ip-tcp-udp'],
        study: [concept('How HTTP works', 'how-http-works')],
        references: [
          ref(
            'MDN: An overview of HTTP',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview',
          ),
          ref(
            'MDN: HTTP request methods',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods',
            'Methods, safety and idempotency',
          ),
          ref(
            'RFC 9110: HTTP semantics (method properties)',
            'https://www.rfc-editor.org/rfc/rfc9110.html#name-common-method-properties',
            'Methods, safety and idempotency',
          ),
          ref(
            'MDN: HTTP response status codes',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
            'Status codes',
          ),
          ref(
            'MDN: HTTP headers',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers',
            'Headers and cookies',
          ),
          ref(
            'MDN: Connection management in HTTP/1.x',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Connection_management_in_HTTP_1.x',
            'Keep-alive',
          ),
          ref(
            'High Performance Browser Networking: HTTP/2',
            'https://hpbn.co/http2/',
            'HTTP/2 and HTTP/3',
          ),
          ref(
            'Cloudflare: What is HTTP/3?',
            'https://www.cloudflare.com/learning/performance/what-is-http3/',
            'HTTP/2 and HTTP/3',
          ),
        ],
      },
      {
        id: 'tls-https',
        title: 'TLS and HTTPS',
        depth: 'must',
        why: 'Every production request is encrypted; where TLS ends affects architecture and security.',
        learn: [
          'The TLS handshake and what it costs',
          'Certificates, certificate authorities and the chain of trust',
          'TLS termination at a load balancer or CDN',
          'Mutual TLS (mTLS) for service-to-service traffic (advanced)',
        ],
        howDeep:
          'Medium. Explain the handshake at a high level and where TLS should terminate in an AWS setup.',
        example:
          'An ACM certificate on CloudFront and the ALB terminates TLS; traffic from ALB to ECS tasks stays inside the VPC. Regulated workloads may re-encrypt to the tasks or use mTLS between services.',
        dependsOn: ['http'],
        study: [concept('How HTTPS works', 'how-https-works')],
        references: [
          ref(
            'The illustrated TLS 1.3 connection, byte by byte',
            'https://tls13.xargs.org/',
            'TLS handshake',
          ),
          ref(
            'Cloudflare: What happens in a TLS handshake?',
            'https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/',
            'TLS handshake',
          ),
          ref(
            'High Performance Browser Networking: TLS',
            'https://hpbn.co/transport-layer-security-tls/',
            'TLS handshake',
          ),
          ref(
            "Let's Encrypt: How it works",
            'https://letsencrypt.org/how-it-works/',
            'Certificates and chain of trust',
          ),
          ref(
            'AWS: HTTPS listeners for Application Load Balancers',
            'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html',
            'TLS termination',
          ),
          ref(
            'Cloudflare: What is mutual TLS (mTLS)?',
            'https://www.cloudflare.com/learning/access-management/what-is-mutual-tls/',
            'Mutual TLS',
          ),
        ],
      },
      {
        id: 'cookies-cors',
        title: 'Cookies, same-origin policy and CORS',
        depth: 'must',
        why: 'Most "it works in Postman but not in the browser" bugs come from here.',
        learn: [
          'Same-origin policy',
          'CORS and preflight (OPTIONS) requests',
          'Cookie attributes: HttpOnly, Secure, SameSite, Domain, Path',
          'Credentials mode in fetch and Angular HttpClient (withCredentials)',
        ],
        howDeep:
          'Medium. Configure CORS correctly without using a wildcard origin with credentials.',
        example:
          'An Angular app on app.example.com calls api.example.com with a session cookie. The API needs Access-Control-Allow-Origin set to the exact origin, Allow-Credentials true, and the cookie needs SameSite and Secure set for it to be sent.',
        dependsOn: ['http'],
        references: [
          ref(
            'MDN: Same-origin policy',
            'https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy',
            'Same-origin policy',
          ),
          ref(
            'MDN: Cross-Origin Resource Sharing (CORS)',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS',
            'CORS and preflight',
          ),
          ref(
            'How to win at CORS (Jake Archibald)',
            'https://jakearchibald.com/2021/cors/',
            'CORS and preflight',
          ),
          ref(
            'MDN: Using HTTP cookies',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies',
            'Cookie attributes',
          ),
          ref(
            'web.dev: SameSite cookies explained',
            'https://web.dev/articles/samesite-cookies-explained',
            'Cookie attributes',
          ),
          ref(
            'MDN: fetch() credentials option',
            'https://developer.mozilla.org/en-US/docs/Web/API/RequestInit#credentials',
            'Credentials mode',
          ),
        ],
      },
      {
        id: 'proxies',
        title: 'Forward and reverse proxies',
        depth: 'should',
        why: 'Almost every request passes through a reverse proxy; load balancers, CDNs and API gateways are all specialized versions of one.',
        learn: [
          'Forward proxy vs reverse proxy',
          'What a reverse proxy does: TLS termination, routing, compression, buffering, caching',
          'Nginx in front of Node.js',
          'X-Forwarded-For and X-Forwarded-Proto, and which proxy headers to trust',
          'Load balancer vs reverse proxy: a load balancer spreads traffic across many servers; a reverse proxy is still useful in front of a single server, and one product (Nginx, ALB) often does both',
        ],
        howDeep:
          'Light to medium. Know what sits between the browser and your Node.js process and what each layer changes.',
        example:
          'A NestJS app behind an ALB sees every request coming from the load balancer’s IP address, so per-IP rate limiting blocks all users at once. Enable trust proxy and read the client IP from X-Forwarded-For.',
        dependsOn: ['http'],
        references: [
          ref(
            'Cloudflare: What is a reverse proxy?',
            'https://www.cloudflare.com/learning/cdn/glossary/reverse-proxy/',
            'Forward vs reverse proxy',
          ),
          ref(
            'NGINX docs: Reverse proxy',
            'https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/',
            'Nginx in front of Node.js',
          ),
          ref(
            'MDN: X-Forwarded-For',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Forwarded-For',
            'Proxy headers',
          ),
          ref(
            'Express: Behind proxies (trust proxy)',
            'https://expressjs.com/en/guide/behind-proxies/',
            'Proxy headers',
          ),
          primer(
            'Load balancer vs reverse proxy',
            'load-balancer-vs-reverse-proxy',
            'Load balancer vs reverse proxy',
          ),
        ],
      },
      {
        id: 'request-lifecycle',
        title: 'The full request lifecycle',
        depth: 'must',
        why: 'This is the mental map every later design hangs on.',
        learn: [
          'Browser cache → DNS → TCP → TLS → CDN → load balancer → reverse proxy → app server → cache → database',
          'And the path back: serialization, compression, caching headers, rendering',
          'Where time is spent at each hop, and how to see it (browser DevTools, server timing, tracing)',
        ],
        howDeep: 'Deep. Draw it from memory and say what can fail or be slow at each step.',
        example:
          'Opening a product page in an Angular app: index.html from CloudFront, hashed JS bundles from browser cache, then an XHR to /api/products/42 through ALB to a NestJS task, which checks Redis then PostgreSQL.',
        dependsOn: ['dns', 'tls-https', 'http'],
        study: [
          concept('How a website is served', 'how-website-is-served'),
          concept('How the browser works', 'how-browser-works'),
        ],
        references: [
          ref(
            'What happens when you type a URL and press Enter',
            'https://github.com/alex/what-happens-when',
          ),
          ref(
            'MDN: How browsers work',
            'https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work',
            'The path back and rendering',
          ),
          ref(
            'Chrome DevTools: Network timing explained',
            'https://developer.chrome.com/docs/devtools/network/reference#timing-explanation',
            'Where time is spent',
          ),
          ref(
            'MDN: Server-Timing header',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Server-Timing',
            'Where time is spent',
          ),
        ],
      },
      {
        id: 'http-caching-cdn',
        title: 'HTTP caching, CDNs and compression',
        depth: 'must',
        why: 'The cheapest request is the one that never reaches your servers.',
        learn: [
          'Cache-Control (max-age, no-cache, no-store, private, public, immutable)',
          'ETag, Last-Modified and 304 Not Modified',
          'CDN edge caching, cache keys and invalidation',
          'Gzip vs Brotli',
          'Pull CDNs (fetch from the origin on first request) vs push CDNs (you upload content ahead of time), and when each fits',
        ],
        howDeep: 'Medium. Set correct cache headers for a single-page app and for an API.',
        example:
          'Angular builds produce hashed file names, so main.abc123.js can be cached for a year with immutable, while index.html uses no-cache so users get new releases. Serve both from S3 through CloudFront.',
        dependsOn: ['request-lifecycle'],
        references: [
          ref(
            'MDN: HTTP caching',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching',
            'Cache-Control',
          ),
          ref(
            'Caching best practices and max-age gotchas (Jake Archibald)',
            'https://jakearchibald.com/2016/caching-best-practices/',
            'Cache-Control',
          ),
          ref(
            'web.dev: Prevent unnecessary network requests with the HTTP cache',
            'https://web.dev/articles/http-cache',
            'ETag and 304',
          ),
          ref(
            'Cloudflare: What is a CDN?',
            'https://www.cloudflare.com/learning/cdn/what-is-a-cdn/',
            'CDN caching and invalidation',
          ),
          ref(
            'CloudFront: Understand the cache key',
            'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-the-cache-key.html',
            'CDN caching and invalidation',
          ),
          ref(
            'CloudFront: Invalidate files',
            'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html',
            'CDN caching and invalidation',
          ),
          primer('Content delivery network', 'content-delivery-network', 'Pull vs push CDNs'),
        ],
      },
      {
        id: 'realtime-communication',
        title: 'Real-time: polling, long polling, SSE and WebSockets',
        depth: 'must',
        why: 'Choosing the wrong real-time transport is expensive to undo.',
        learn: [
          'Short polling and long polling',
          'Server-Sent Events: one-way, over plain HTTP, automatic reconnect',
          'WebSockets: two-way, stateful connections',
          'Scaling stateful connections: sticky sessions, Redis pub/sub fan-out, connection limits',
          'Client retries and timeouts',
        ],
        howDeep:
          'Medium. Pick one for a given feature and explain how it scales to many server instances.',
        example:
          'Order status updates only flow server → client, so SSE is enough. Chat needs two-way messages, so use a NestJS WebSocket gateway with the Socket.IO Redis adapter so messages reach users connected to other instances.',
        dependsOn: ['http'],
        study: [design('Chat system', 'chat-system')],
        references: [
          ref('High Performance Browser Networking: WebSocket', 'https://hpbn.co/websocket/'),
          ref(
            'javascript.info: Long polling',
            'https://javascript.info/long-polling',
            'Polling and long polling',
          ),
          ref(
            'MDN: Using server-sent events',
            'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events',
            'Server-Sent Events',
          ),
          ref(
            'MDN: The WebSocket API',
            'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API',
            'WebSockets',
          ),
          ref(
            'Socket.IO: Using multiple nodes',
            'https://socket.io/docs/v4/using-multiple-nodes/',
            'Scaling stateful connections',
          ),
          ref(
            'Socket.IO: Redis adapter',
            'https://socket.io/docs/v4/redis-adapter/',
            'Scaling stateful connections',
          ),
          ref(
            'Slack engineering: Real-time messaging',
            'https://slack.engineering/real-time-messaging/',
            'Scaling stateful connections',
          ),
        ],
      },
    ],
    exercise: {
      title: 'Trace one page load end to end',
      steps: [
        'Open a product page of any site with DevTools open and record the network waterfall.',
        'Name every hop for the HTML document: DNS, TCP, TLS, CDN or load balancer, origin.',
        'For three assets and one API call, read the caching, compression and CORS headers and explain each.',
        'Say which requests would disappear on a second visit, and why.',
      ],
      lookFor: [
        'Connection setup time is separated from server time and download time',
        'Each cache header is explained by what the browser will do on the next visit',
        'You can say where TLS terminates and which requests reuse a connection',
      ],
    },
    readyWhen: [
      'You can trace a page load end to end without notes.',
      'You can choose between SSE, WebSockets and polling for a feature and justify it.',
      'You can set cache headers for an Angular app and its API.',
    ],
  },
  {
    id: 'backend-databases',
    number: 3,
    title: 'Backend and Database Fundamentals',
    shortTitle: 'Backend & DB',
    icon: 'ti-database',
    duration: '4 weeks',
    goal: 'Know how a single backend and a single database work well before splitting them. Most real systems fail on data modeling and queries, not on distributed algorithms.',
    requires: ['prerequisites', 'networking'],
    topics: [
      {
        id: 'backend-architecture',
        title: 'Backend structure: layers, configuration and errors',
        depth: 'must',
        why: 'A clean single service is the unit you later scale, split and deploy.',
        learn: [
          'Controller, service and repository layers',
          'Validation at the edge (DTOs)',
          'Central error handling and consistent error responses',
          'Configuration per environment, and twelve-factor app principles',
          'Background jobs vs request handling',
        ],
        howDeep:
          'Medium. You likely do this already; make sure you can explain why each layer exists.',
        example:
          'A NestJS app with feature modules (users, products, orders), DTOs validated by class-validator, an exception filter that maps errors to a standard JSON shape, and @nestjs/config for environment settings.',
        dependsOn: ['solid-separation', 'request-lifecycle'],
        study: [concept('How the backend works', 'how-backend-works')],
        references: [
          ref(
            'Node.js best practices (Yoni Goldberg, GitHub)',
            'https://github.com/goldbergyoni/nodebestpractices',
          ),
          ref('NestJS docs: Controllers', 'https://docs.nestjs.com/controllers', 'Layers'),
          ref(
            'NestJS docs: Validation',
            'https://docs.nestjs.com/techniques/validation',
            'Validation with DTOs',
          ),
          ref(
            'NestJS docs: Exception filters',
            'https://docs.nestjs.com/exception-filters',
            'Error handling',
          ),
          ref(
            'RFC 9457: Problem details for HTTP APIs',
            'https://www.rfc-editor.org/rfc/rfc9457.html',
            'Error handling',
          ),
          ref('The Twelve-Factor App', 'https://12factor.net/', 'Configuration and twelve-factor'),
          ref(
            'NestJS docs: Configuration',
            'https://docs.nestjs.com/techniques/configuration',
            'Configuration and twelve-factor',
          ),
          ref(
            'NestJS docs: Queues',
            'https://docs.nestjs.com/techniques/queues',
            'Background jobs',
          ),
        ],
      },
      {
        id: 'rest-api-design',
        title: 'REST API design',
        depth: 'must',
        why: 'The API is the contract between frontend, backend and other teams; it is hard to change later.',
        learn: [
          'Resource naming and HTTP method semantics',
          'Pagination: offset vs cursor, and why cursor scales',
          'Filtering, sorting and partial responses',
          'Versioning strategies (URL, header)',
          'Error format and validation responses',
          'OpenAPI / Swagger contracts',
          'Webhooks: signing, retries and replay protection',
        ],
        howDeep:
          'Deep. Design a clean API for a feature on a whiteboard, including pagination and errors.',
        example:
          'GET /orders?cursor=…&limit=20 using a created_at + id cursor stays fast at page 10,000, while OFFSET 200000 in PostgreSQL scans and discards 200,000 rows. NestJS @nestjs/swagger generates the OpenAPI spec that the Angular client is generated from.',
        dependsOn: ['http', 'backend-architecture'],
        study: [
          concept('How APIs work', 'how-apis-work'),
          practice('API design questions', 'nodejs-api-design'),
        ],
        references: [
          ref(
            'Microsoft: Best practices for RESTful web API design',
            'https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design',
          ),
          ref(
            'Zalando RESTful API guidelines',
            'https://opensource.zalando.com/restful-api-guidelines/',
          ),
          ref(
            'Slack engineering: Evolving API pagination at Slack',
            'https://slack.engineering/evolving-api-pagination-at-slack/',
            'Pagination',
          ),
          ref(
            'Use The Index, Luke: Paging through results (no offset)',
            'https://use-the-index-luke.com/no-offset',
            'Pagination',
          ),
          ref(
            'Stripe: APIs as infrastructure, future-proofing with versioning',
            'https://stripe.com/blog/api-versioning',
            'Versioning',
          ),
          ref(
            'RFC 9457: Problem details for HTTP APIs',
            'https://www.rfc-editor.org/rfc/rfc9457.html',
            'Error format',
          ),
          ref(
            'NestJS docs: OpenAPI (Swagger)',
            'https://docs.nestjs.com/openapi/introduction',
            'OpenAPI',
          ),
          ref(
            'Stripe docs: Receive and verify webhook events',
            'https://docs.stripe.com/webhooks',
            'Webhooks',
          ),
          ref('Standard Webhooks specification', 'https://www.standardwebhooks.com/', 'Webhooks'),
        ],
      },
      {
        id: 'relational-modeling',
        title: 'Relational modeling and normalization',
        depth: 'must',
        why: 'The data model outlives the code; a bad schema is the most expensive mistake to fix.',
        learn: [
          'Entities, relationships, primary and foreign keys',
          'Normal forms up to 3NF in practical terms',
          'When to denormalize, and what it costs',
          'Constraints (unique, check, foreign key) as business rules',
        ],
        howDeep: 'Deep. Model an e-commerce schema and justify every table.',
        example:
          'orders, order_items, products and users in PostgreSQL. order_items copies the price at purchase time on purpose: that is intentional denormalization, because the product price can change later.',
        dependsOn: ['data-structures-systems'],
        references: [
          ref(
            'PostgreSQL tutorial: Foreign keys',
            'https://www.postgresql.org/docs/current/tutorial-fk.html',
            'Keys and relationships',
          ),
          ref(
            'Microsoft: Database normalization description',
            'https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/access/database-normalization-description',
            'Normal forms',
          ),
          primer('Denormalization', 'denormalization', 'Denormalization'),
          ref(
            'PostgreSQL docs: Constraints',
            'https://www.postgresql.org/docs/current/ddl-constraints.html',
            'Constraints',
          ),
        ],
      },
      {
        id: 'database-internals',
        title: 'How a database works inside: WAL, MVCC and the query planner',
        depth: 'should',
        why: 'Isolation levels, replication and crash recovery all follow from a few internal mechanisms.',
        learn: [
          'Pages, the buffer pool and why memory size matters',
          'Write-ahead log (WAL): durability, crash recovery and the basis of replication',
          'MVCC: readers do not block writers; dead rows and VACUUM in PostgreSQL',
          'How the query planner chooses a plan from table statistics',
          'B-tree storage (PostgreSQL, MongoDB WiredTiger) vs LSM storage (Cassandra, RocksDB)',
        ],
        howDeep:
          'Medium. Explain each mechanism in two sentences and what it causes in production. You do not need on-disk formats.',
        example:
          'A background job leaves a transaction open for two hours. PostgreSQL cannot clean up rows that transaction might still see, so tables bloat and queries slow down across the app. Keep transactions short and set idle_in_transaction_session_timeout.',
        dependsOn: ['relational-modeling', 'data-structures-systems'],
        references: [
          ref('The Internals of PostgreSQL (free online book)', 'https://www.interdb.jp/pg/'),
          ref(
            'CMU 15-445 Database Systems (Andy Pavlo, lectures and notes)',
            'https://15445.courses.cs.cmu.edu/',
          ),
          ref(
            'The Internals of PostgreSQL: Buffer manager',
            'https://www.interdb.jp/pg/pgsql08.html',
            'Pages and buffer pool',
          ),
          ref(
            'PostgreSQL docs: Write-ahead logging (WAL)',
            'https://www.postgresql.org/docs/current/wal-intro.html',
            'Write-ahead log',
          ),
          ref(
            'PostgreSQL docs: MVCC introduction',
            'https://www.postgresql.org/docs/current/mvcc-intro.html',
            'MVCC and VACUUM',
          ),
          ref(
            'PostgreSQL docs: Routine vacuuming',
            'https://www.postgresql.org/docs/current/routine-vacuuming.html',
            'MVCC and VACUUM',
          ),
          ref(
            'PostgreSQL docs: Statistics used by the planner',
            'https://www.postgresql.org/docs/current/planner-stats.html',
            'Query planner',
          ),
          ref(
            'MongoDB docs: WiredTiger storage engine',
            'https://www.mongodb.com/docs/manual/core/wiredtiger/',
            'B-tree vs LSM storage',
          ),
        ],
      },
      {
        id: 'indexing-queries',
        title: 'Indexes and query optimization',
        depth: 'must',
        why: 'Most performance problems in a normal web app are missing or wrong indexes.',
        learn: [
          'B-tree indexes and how they speed up lookups and ranges',
          'Composite indexes and the leftmost-prefix rule',
          'Covering, partial and unique indexes',
          'Reading EXPLAIN ANALYZE output',
          'The N+1 query problem in ORMs',
          'The write cost of every extra index',
        ],
        howDeep: 'Deep. Given a slow query, you should find the cause with EXPLAIN and fix it.',
        example:
          'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC LIMIT 20 does a full scan and sort. A composite index on (user_id, created_at DESC) turns it into an index range scan. In MongoDB the same rule applies to compound indexes.',
        dependsOn: ['relational-modeling'],
        study: [
          concept('How databases work', 'how-databases-work'),
          practice('SQL questions', 'nodejs-sql'),
        ],
        references: [
          ref(
            'Use The Index, Luke: SQL indexing and tuning (free book)',
            'https://use-the-index-luke.com/',
          ),
          ref(
            'PostgreSQL docs: Index types',
            'https://www.postgresql.org/docs/current/indexes-types.html',
            'B-tree indexes',
          ),
          ref(
            'Use The Index, Luke: Concatenated indexes',
            'https://use-the-index-luke.com/sql/where-clause/the-equals-operator/concatenated-keys',
            'Composite indexes',
          ),
          ref(
            'PostgreSQL docs: Index-only scans and covering indexes',
            'https://www.postgresql.org/docs/current/indexes-index-only-scans.html',
            'Covering, partial and unique',
          ),
          ref(
            'PostgreSQL docs: Partial indexes',
            'https://www.postgresql.org/docs/current/indexes-partial.html',
            'Covering, partial and unique',
          ),
          ref(
            'PostgreSQL docs: Using EXPLAIN',
            'https://www.postgresql.org/docs/current/using-explain.html',
            'EXPLAIN ANALYZE',
          ),
          ref(
            'Prisma docs: Query optimization and the N+1 problem',
            'https://www.prisma.io/docs/orm/prisma-client/queries/query-optimization-performance',
            'N+1 queries',
          ),
          ref(
            'Use The Index, Luke: Insert performance',
            'https://use-the-index-luke.com/sql/dml/insert',
            'Write cost of indexes',
          ),
        ],
      },
      {
        id: 'transactions-isolation',
        title: 'Transactions, ACID and isolation levels',
        depth: 'must',
        why: 'Correctness under concurrency is what separates a toy from a production system.',
        learn: [
          'ACID properties and what each guarantees',
          'Isolation levels: read committed, repeatable read, serializable',
          'Anomalies: dirty read, non-repeatable read, phantom, lost update, write skew',
          'Row locks, SELECT … FOR UPDATE, deadlocks',
          'Optimistic concurrency with version columns',
        ],
        howDeep:
          "Deep. Know PostgreSQL's default (read committed), which anomalies it allows, and how to prevent a lost update.",
        example:
          'Two admins edit the same product. With a version column, UPDATE … SET …, version = version + 1 WHERE id = $1 AND version = $2 affects 0 rows for the slower one, and NestJS returns 409 Conflict so Angular can show "this item was changed".',
        dependsOn: ['concurrency-races', 'relational-modeling'],
        references: [
          ref(
            'PostgreSQL tutorial: Transactions',
            'https://www.postgresql.org/docs/current/tutorial-transactions.html',
            'ACID',
          ),
          ref(
            'PostgreSQL docs: Transaction isolation',
            'https://www.postgresql.org/docs/current/transaction-iso.html',
            'Isolation levels',
          ),
          ref(
            'Hermitage: testing isolation levels in real databases (Martin Kleppmann)',
            'https://github.com/ept/hermitage',
            'Anomalies',
          ),
          ref(
            'A critique of ANSI SQL isolation levels (paper)',
            'https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/tr-95-51.pdf',
            'Anomalies',
          ),
          ref(
            'PostgreSQL docs: SELECT … FOR UPDATE',
            'https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE',
            'Row locks',
          ),
          ref(
            'Optimistic vs pessimistic locking (Vlad Mihalcea)',
            'https://vladmihalcea.com/optimistic-vs-pessimistic-locking/',
            'Optimistic concurrency',
          ),
        ],
      },
      {
        id: 'nosql-families',
        title: 'NoSQL database families',
        depth: 'must',
        why: 'Document, key-value, wide-column and graph stores each fit different access patterns.',
        learn: [
          'Document, key-value, wide-column and graph databases, with one example of each',
          'Designing for access patterns rather than entities',
          'What you give up: joins, ad-hoc queries, transactions across many records',
          'DynamoDB partition keys and sort keys at a high level',
        ],
        howDeep: 'Medium. Know one good use and one bad use for each family.',
        example:
          'Sessions and carts fit a key-value store (Redis, DynamoDB). A social graph with "friends of friends" queries fits a graph database. Reporting across many entities with ad-hoc filters fits neither; keep that relational.',
        dependsOn: ['relational-modeling'],
        references: [
          primer('NoSQL', 'nosql'),
          ref('AWS: What is NoSQL?', 'https://aws.amazon.com/nosql/', 'Database families'),
          ref(
            'Neo4j: What is a graph database?',
            'https://neo4j.com/docs/getting-started/graph-database/',
            'Database families',
          ),
          ref(
            'Alex DeBrie: The what, why and when of single-table design',
            'https://www.alexdebrie.com/posts/dynamodb-single-table/',
            'Designing for access patterns',
          ),
          ref(
            'DynamoDB: Core components (partition and sort keys)',
            'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html',
            'DynamoDB keys',
          ),
          ref(
            'DynamoDB: Designing partition keys',
            'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html',
            'DynamoDB keys',
          ),
        ],
      },
      {
        id: 'mongodb-schema-design',
        title: 'MongoDB schema design',
        depth: 'should',
        why: 'In a document database the schema decides performance; a relational-style schema in MongoDB gets the downsides of both.',
        learn: [
          'Embedding vs referencing, and the 16 MB document limit',
          'Unbounded arrays as an anti-pattern',
          'Compound indexes and the equality, sort, range (ESR) rule',
          'Aggregation pipelines',
          'Multi-document transactions and their cost',
          'Schema validation',
        ],
        howDeep:
          'Deep if your stack uses MongoDB, light otherwise. Model the same feature in PostgreSQL and MongoDB and compare.',
        example:
          'A product catalog with very different attributes per category (laptops vs shoes) fits MongoDB documents well. Reviews are referenced, not embedded, because a popular product can have unbounded reviews.',
        dependsOn: ['nosql-families', 'indexing-queries'],
        study: [practice('MongoDB questions', 'nodejs-nosql')],
        references: [
          ref(
            'MongoDB blog: Building with patterns, a summary',
            'https://www.mongodb.com/company/blog/building-with-patterns-a-summary',
          ),
          ref(
            'MongoDB docs: Data modeling best practices (embed vs reference)',
            'https://www.mongodb.com/docs/manual/data-modeling/best-practices/',
            'Embedding vs referencing',
          ),
          ref(
            'MongoDB docs: Avoid unbounded arrays',
            'https://www.mongodb.com/docs/manual/data-modeling/design-antipatterns/unbounded-arrays/',
            'Unbounded arrays',
          ),
          ref(
            'MongoDB docs: The ESR (equality, sort, range) guideline',
            'https://www.mongodb.com/docs/manual/tutorial/equality-sort-range-guideline/',
            'ESR rule',
          ),
          ref(
            'MongoDB docs: Aggregation operations',
            'https://www.mongodb.com/docs/manual/aggregation/',
            'Aggregation',
          ),
          ref(
            'MongoDB docs: Transactions',
            'https://www.mongodb.com/docs/manual/core/transactions/',
            'Transactions',
          ),
          ref(
            'MongoDB docs: Schema validation',
            'https://www.mongodb.com/docs/manual/core/schema-validation/',
            'Schema validation',
          ),
        ],
      },
      {
        id: 'redis-fundamentals',
        title: 'Redis data structures',
        depth: 'must',
        why: 'Redis is the default cache, rate limiter, queue and session store in Node.js systems.',
        learn: [
          'Strings, hashes, lists, sets, sorted sets and streams',
          'TTL and key expiry',
          'Atomic commands (INCR, SETNX / SET NX) and Lua scripts',
          'Single-threaded command execution and why one slow command blocks Redis',
          'Persistence (RDB, AOF) and what happens on restart',
        ],
        howDeep: 'Medium. Know which data structure solves which problem.',
        example:
          'INCR plus EXPIRE on rate:{userId}:{minute} is a fixed-window rate limiter. A sorted set keyed by timestamp gives a sliding window. KEYS * on a production ElastiCache cluster blocks every other client; use SCAN.',
        dependsOn: ['data-structures-systems'],
        references: [
          ref(
            'Redis docs: Data types',
            'https://redis.io/docs/latest/develop/data-types/',
            'Data types',
          ),
          ref(
            'Redis docs: Streams',
            'https://redis.io/docs/latest/develop/data-types/streams/',
            'Data types',
          ),
          ref(
            'Redis docs: EXPIRE',
            'https://redis.io/docs/latest/commands/expire/',
            'TTL and expiry',
          ),
          ref(
            'Redis docs: SET (NX, EX options)',
            'https://redis.io/docs/latest/commands/set/',
            'Atomic commands and Lua',
          ),
          ref(
            'Redis docs: Scripting with Lua',
            'https://redis.io/docs/latest/develop/programmability/eval-intro/',
            'Atomic commands and Lua',
          ),
          ref(
            'Redis docs: Diagnosing latency issues',
            'https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/latency/',
            'Single-threaded execution',
          ),
          ref(
            'Redis docs: Persistence (RDB and AOF)',
            'https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/',
            'Persistence',
          ),
        ],
      },
      {
        id: 'connection-pooling',
        title: 'Database connections and pooling',
        depth: 'should',
        why: 'Running out of database connections is a classic scaling outage.',
        learn: [
          'Why connections are expensive in PostgreSQL',
          'Pool sizing per instance × number of instances',
          'External poolers (PgBouncer, RDS Proxy)',
          'Serverless connection storms',
        ],
        howDeep: 'Medium. Be able to calculate total connections for a deployment.',
        example:
          '20 ECS tasks with a pg pool of 20 each open 400 connections, above the limit of a small RDS instance. Lower the pool size, or put RDS Proxy in front, especially for Lambda functions.',
        dependsOn: ['backend-architecture'],
        references: [
          ref(
            'Analyzing the limits of connection scalability in Postgres (Citus)',
            'https://www.citusdata.com/blog/2020/10/08/analyzing-connection-scalability/',
            'Why connections are expensive',
          ),
          ref(
            'HikariCP: About pool sizing',
            'https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing',
            'Pool sizing',
          ),
          ref(
            'node-postgres: Pooling',
            'https://node-postgres.com/features/pooling',
            'Pool sizing',
          ),
          ref('PgBouncer', 'https://www.pgbouncer.org/', 'External poolers'),
          ref(
            'Amazon RDS Proxy',
            'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html',
            'External poolers',
          ),
          ref(
            'Prisma docs: Database connections and serverless',
            'https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/databases-connections',
            'Serverless connection storms',
          ),
        ],
      },
      {
        id: 'choosing-database',
        title: 'Choosing a database',
        depth: 'must',
        why: '"Why this database?" is asked in nearly every system design interview.',
        learn: [
          'Decide from access patterns, consistency needs, query flexibility and scale',
          'Relational as the default for transactional data',
          'When document, key-value, search (Elasticsearch / OpenSearch) or time-series stores fit better',
          'Polyglot persistence and its operational cost',
        ],
        howDeep: 'Deep. Give a reasoned choice in two minutes, including what you are giving up.',
        example:
          'Orders and payments go in PostgreSQL (transactions, constraints). Product search goes in OpenSearch (full-text, facets). Sessions and carts go in Redis (fast, can expire).',
        dependsOn: ['transactions-isolation', 'nosql-families', 'redis-fundamentals'],
        references: [
          primer('SQL or NoSQL', 'sql-or-nosql'),
          ref(
            'AWS: Choosing an AWS database service',
            'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html',
          ),
          ref(
            'Choose boring technology (Dan McKinley)',
            'https://mcfunley.com/choose-boring-technology',
            'Relational as the default',
          ),
          ref(
            'Polyglot persistence (Martin Fowler)',
            'https://martinfowler.com/bliki/PolyglotPersistence.html',
            'Polyglot persistence',
          ),
        ],
      },
      {
        id: 'authentication',
        title: 'Authentication: sessions, JWT, OAuth 2.0 and OpenID Connect',
        depth: 'must',
        why: 'Every system design has an authentication story, and it shapes statelessness and scaling.',
        learn: [
          'Authentication vs authorization',
          'Server-side sessions vs JWT, and the trade-offs of each',
          'Access tokens and refresh tokens, expiry and rotation',
          'OAuth 2.0 authorization code flow with PKCE, and what OpenID Connect adds',
          'Revoking access: session stores, short expiry, deny lists',
        ],
        howDeep:
          'Deep. Explain how you would revoke a JWT, and where tokens should be stored in an Angular app.',
        example:
          'Angular keeps a short-lived access token in memory and the refresh token in an HttpOnly cookie. An HTTP interceptor refreshes on 401 and replays the request once. Sessions kept in Redis can be revoked instantly; a JWT stays valid until it expires unless you add a deny list.',
        dependsOn: ['cookies-cors', 'tls-https', 'redis-fundamentals'],
        study: [practice('Auth questions', 'nodejs-auth-advanced')],
        references: [
          ref(
            'OWASP: Authentication cheat sheet',
            'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html',
          ),
          ref(
            'OWASP: Session management cheat sheet',
            'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html',
            'Sessions vs JWT',
          ),
          ref(
            'jwt.io: Introduction to JSON Web Tokens',
            'https://www.jwt.io/introduction',
            'Sessions vs JWT',
          ),
          ref(
            'Auth0: Refresh token rotation',
            'https://auth0.com/docs/secure/tokens/refresh-tokens/refresh-token-rotation',
            'Access and refresh tokens',
          ),
          ref(
            'An illustrated guide to OAuth and OpenID Connect (Okta)',
            'https://developer.okta.com/blog/2019/10/21/illustrated-guide-to-oauth-and-oidc',
            'OAuth 2.0 and OIDC',
          ),
          ref('OAuth.net: PKCE', 'https://oauth.net/2/pkce/', 'OAuth 2.0 and OIDC'),
          ref(
            'OpenID Foundation: How OpenID Connect works',
            'https://openid.net/developers/how-connect-works/',
            'OAuth 2.0 and OIDC',
          ),
          ref('NestJS docs: Authentication', 'https://docs.nestjs.com/security/authentication'),
        ],
      },
      {
        id: 'authorization',
        title: 'Authorization: RBAC, ABAC and resource-level checks',
        depth: 'should',
        why: 'Most leaks of business data are authorization bugs, not broken logins.',
        learn: [
          'Role-based (RBAC) vs attribute-based (ABAC) access control',
          'Resource-level checks: does this user own this record?',
          'Where to enforce: gateway, service, or database (row-level security)',
          'Permissions inside the token vs looked up on each request',
        ],
        howDeep: 'Medium. Spot a missing ownership check in a code review.',
        example:
          'GET /orders/42 checks that the user is logged in but not that order 42 is theirs, so any customer can read any order by changing the id. A NestJS guard must compare the order’s user_id with the caller, and the query should filter by user_id as well.',
        dependsOn: ['authentication'],
        references: [
          ref(
            'OWASP: Authorization cheat sheet',
            'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
          ),
          ref(
            'OWASP: Insecure direct object reference prevention',
            'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html',
            'Resource-level checks',
          ),
          ref(
            'PostgreSQL docs: Row security policies',
            'https://www.postgresql.org/docs/current/ddl-rowsecurity.html',
            'Where to enforce',
          ),
          ref(
            'NestJS docs: Authorization (RBAC and CASL)',
            'https://docs.nestjs.com/security/authorization',
            'Where to enforce',
          ),
          ref(
            "Zanzibar: Google's consistent, global authorization system (paper)",
            'https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/',
            'RBAC vs ABAC at scale',
          ),
        ],
      },
      {
        id: 'web-security',
        title: 'Web security: XSS, CSRF, injection and the OWASP Top 10',
        depth: 'must',
        why: 'Security bugs are design bugs; reviewers expect you to mention them unprompted.',
        learn: [
          'XSS and how Angular sanitizes templates (and how bypassSecurityTrust* breaks that)',
          'CSRF and why SameSite cookies and CSRF tokens prevent it',
          'SQL and NoSQL injection',
          'The OWASP Top 10 at a headline level',
          'Security headers (CSP, HSTS) with helmet',
        ],
        howDeep: 'Medium. Recognize each attack in code and name the fix.',
        example:
          'A Node.js query built with string concatenation is open to SQL injection; use parameterized queries ($1) with pg or an ORM. In MongoDB, passing req.body.email directly lets { "$ne": null } bypass a login check, so validate input with class-validator.',
        dependsOn: ['cookies-cors'],
        study: [practice('Security questions', 'nodejs-security')],
        references: [
          ref('OWASP Top 10', 'https://owasp.org/www-project-top-ten/', 'OWASP Top 10'),
          ref(
            'OWASP: Cross-site scripting prevention cheat sheet',
            'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html',
            'XSS',
          ),
          ref('Angular docs: Security', 'https://angular.dev/best-practices/security', 'XSS'),
          ref(
            'OWASP: CSRF prevention cheat sheet',
            'https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html',
            'CSRF',
          ),
          ref(
            'OWASP: SQL injection prevention cheat sheet',
            'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html',
            'Injection',
          ),
          ref(
            'OWASP WSTG: Testing for NoSQL injection',
            'https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/07-Injection_Testing/05.6-Testing_for_NoSQL_Injection',
            'Injection',
          ),
          ref('Helmet: security headers for Express', 'https://helmet.js.org/', 'Security headers'),
          ref(
            'MDN: Content Security Policy (CSP)',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP',
            'Security headers',
          ),
          ref(
            'Node.js docs: Security best practices',
            'https://nodejs.org/learn/getting-started/security-best-practices',
          ),
        ],
      },
    ],
    exercise: {
      title: 'Model an e-commerce database and trace a login',
      steps: [
        'Design the PostgreSQL schema for users, products, carts, orders, order items and payments.',
        'Seed one million orders, then write the five most common queries.',
        'Use EXPLAIN ANALYZE to find slow ones and add indexes; note the write cost.',
        'Implement checkout in one transaction that cannot oversell stock.',
        'Model the product catalog again in MongoDB and compare.',
        'Explain what happens from clicking Login in Angular until the authenticated response reaches the browser, including cookie attributes and where the token is stored.',
      ],
      lookFor: [
        'Every slow query has an EXPLAIN plan from before and after the index',
        'Checkout cannot oversell when run from 50 concurrent clients',
        'You can say what each index costs on writes',
        'The login walkthrough covers password hashing, cookie attributes, CORS and token storage',
      ],
    },
    readyWhen: [
      'You can design a normalized schema with indexes and defend each one.',
      'You can explain which isolation anomaly a checkout must prevent and how.',
      'You can choose PostgreSQL, MongoDB or Redis for a use case with reasons.',
    ],
  },
  {
    id: 'distributed-fundamentals',
    number: 4,
    title: 'Distributed Systems Fundamentals',
    shortTitle: 'Distributed',
    icon: 'ti-share',
    duration: '3–4 weeks',
    goal: 'Understand what changes once data and work spread over many machines: partial failure, unreliable networks and data that disagrees with itself. This is the theory every design decision relies on.',
    requires: ['backend-databases'],
    topics: [
      {
        id: 'why-distributed-hard',
        title: 'What makes distributed systems hard',
        depth: 'must',
        why: 'Every resilience pattern later exists because of these failure modes.',
        learn: [
          'Partial failure: some parts work, others do not',
          'The fallacies of distributed computing (the network is not reliable, latency is not zero …)',
          'Timeouts: you cannot tell a slow server from a dead one',
          'No shared clock and no shared memory',
        ],
        howDeep:
          'Medium. Explain why "the call timed out" does not mean "the operation did not happen".',
        example:
          'NestJS calls the payment provider, which charges the card and then the response is lost. Your service sees a timeout. Retrying blindly double-charges; not retrying loses an order. This is why idempotency and reconciliation exist.',
        dependsOn: ['ip-tcp-udp'],
        study: [practice('Distributed systems questions', 'nodejs-distributed-systems')],
        references: [
          ref(
            "AWS Builders' Library: Challenges with distributed systems",
            'https://aws.amazon.com/builders-library/challenges-with-distributed-systems/',
          ),
          ref(
            'Distributed systems lecture series (Martin Kleppmann, Cambridge)',
            'https://www.youtube.com/playlist?list=PLeKd45zvjcDFUEv_ohr_HdUFe97RItdiB',
          ),
          ref(
            'Distributed systems lecture notes (Martin Kleppmann, PDF)',
            'https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf',
          ),
          ref(
            'Fallacies of distributed computing',
            'https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing',
            'Fallacies of distributed computing',
          ),
          ref(
            'Notes on distributed systems for young bloods (Jeff Hodges)',
            'https://www.somethingsimilar.com/2013/01/14/notes-on-distributed-systems-for-young-bloods/',
            'Partial failure and timeouts',
          ),
        ],
      },
      {
        id: 'idempotency',
        title: 'Idempotency and safe retries',
        depth: 'must',
        why: 'Retries are everywhere (browsers, load balancers, queues); without idempotency they create duplicates.',
        learn: [
          'Which HTTP methods are idempotent by definition',
          'Idempotency keys for POST requests',
          'Storing and replaying responses for a repeated key',
          'Using unique constraints as a safety net',
        ],
        howDeep: 'Deep. This comes up in payments, orders and every messaging design.',
        example:
          'Angular sends POST /payments with an Idempotency-Key header generated per checkout attempt. NestJS stores the key with the result in PostgreSQL under a unique index; a retried request returns the stored result instead of charging twice.',
        dependsOn: ['rest-api-design', 'concurrency-races', 'why-distributed-hard'],
        references: [
          ref(
            'MDN: Idempotent',
            'https://developer.mozilla.org/en-US/docs/Glossary/Idempotent',
            'HTTP method idempotency',
          ),
          ref(
            'Stripe: Designing robust and predictable APIs with idempotency',
            'https://stripe.com/blog/idempotency',
            'Idempotency keys',
          ),
          ref(
            "AWS Builders' Library: Making retries safe with idempotent APIs",
            'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-apis/',
            'Idempotency keys',
          ),
          ref(
            'Implementing Stripe-like idempotency keys in Postgres (Brandur Leach)',
            'https://brandur.org/idempotency-keys',
            'Storing and replaying responses',
          ),
          ref(
            'IETF draft: The Idempotency-Key HTTP header',
            'https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/',
            'Idempotency keys',
          ),
        ],
      },
      {
        id: 'sync-vs-async',
        title: 'Synchronous vs asynchronous communication',
        depth: 'must',
        why: 'Choosing request-response vs messaging sets the coupling and failure behaviour of a system.',
        learn: [
          'Temporal coupling in synchronous calls',
          'Asynchronous messaging and eventual completion',
          'Latency the user sees vs total processing time',
          'When the user needs an answer now vs when work can happen later',
        ],
        howDeep: 'Deep. For each step in a flow, decide whether it must be synchronous.',
        example:
          'Placing an order: reserving stock and authorizing payment are synchronous because the user waits for a result. The confirmation email, invoice PDF and analytics event go to a queue.',
        dependsOn: ['why-distributed-hard'],
        references: [
          primer('Asynchronism', 'asynchronism'),
          ref(
            'Microsoft: Communication in a microservice architecture',
            'https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/communication-in-microservice-architecture',
            'Temporal coupling',
          ),
          ref(
            'Azure patterns: Asynchronous request-reply',
            'https://learn.microsoft.com/en-us/azure/architecture/patterns/asynchronous-request-reply',
            'Eventual completion',
          ),
        ],
      },
      {
        id: 'message-queue-fundamentals',
        title: 'Message queue fundamentals',
        depth: 'must',
        why: 'Queues are how asynchronous work actually happens; later phases assume you know how they behave.',
        learn: [
          'Producer, broker and consumer',
          'Queue (one consumer gets each message) vs topic / pub-sub (every subscriber gets a copy)',
          'Acknowledgements and visibility timeouts',
          'Retries, poison messages and dead-letter queues',
          'Ordering, and why it is limited',
          'Job queues (BullMQ) vs message brokers',
        ],
        howDeep:
          'Medium. Use one queue in a small project. Choosing between brokers comes in Phase 7.',
        example:
          'An image upload endpoint in NestJS returns 202 right after adding a job to a BullMQ queue on Redis. A worker resizes the image; if it throws, the job is retried three times with backoff and then kept in a failed set you can inspect.',
        dependsOn: ['sync-vs-async', 'redis-fundamentals'],
        study: [concept('How message queues work', 'how-message-queues-work')],
        references: [
          primer('Message queues', 'message-queues'),
          ref(
            'AWS: What is pub/sub messaging?',
            'https://aws.amazon.com/what-is/pub-sub-messaging/',
            'Queue vs pub/sub',
          ),
          ref(
            'Amazon SQS: Visibility timeout',
            'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html',
            'Acknowledgements and visibility timeouts',
          ),
          ref(
            'RabbitMQ: Consumer acknowledgements and publisher confirms',
            'https://www.rabbitmq.com/docs/confirms',
            'Acknowledgements and visibility timeouts',
          ),
          ref(
            'Amazon SQS: Dead-letter queues',
            'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html',
            'Dead-letter queues',
          ),
          ref(
            'Amazon SQS: FIFO queues',
            'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-fifo-queues.html',
            'Ordering',
          ),
          ref(
            'BullMQ: Introduction',
            'https://docs.bullmq.io/guide/introduction',
            'Job queues vs brokers',
          ),
          ref('RabbitMQ tutorials (JavaScript)', 'https://www.rabbitmq.com/tutorials'),
        ],
      },
      {
        id: 'stateless-services',
        title: 'Stateful vs stateless services',
        depth: 'must',
        why: 'Only stateless services can be scaled out and replaced freely.',
        learn: [
          'Where state lives: memory, local disk, external stores',
          'Externalizing sessions, uploads and caches',
          'Sticky sessions and why they hurt scaling and deploys',
          'Services that are stateful on purpose (databases, WebSocket gateways)',
        ],
        howDeep: 'Medium. Spot hidden state in a Node.js service.',
        example:
          'A Node.js app keeps sessions in memory and saves uploads to local disk. Behind an ALB with three tasks, users get logged out and files disappear. Move sessions to ElastiCache and files to S3.',
        dependsOn: ['backend-architecture'],
        references: [
          ref(
            'The Twelve-Factor App: Processes',
            'https://12factor.net/processes',
            'Where state lives',
          ),
          ref(
            'The Twelve-Factor App: Backing services',
            'https://12factor.net/backing-services',
            'Externalizing state',
          ),
          ref(
            'connect-redis: Redis session store for Express',
            'https://github.com/tj/connect-redis',
            'Externalizing state',
          ),
          ref(
            'Amazon S3: Presigned URLs for uploads',
            'https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html',
            'Externalizing state',
          ),
          ref(
            'AWS ALB: Target group attributes (sticky sessions)',
            'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#sticky-sessions',
            'Sticky sessions',
          ),
          ref(
            'Kubernetes: StatefulSets',
            'https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/',
            'Stateful on purpose',
          ),
        ],
      },
      {
        id: 'replication',
        title: 'Replication',
        depth: 'must',
        why: 'Replication gives availability and read scale, at the cost of consistency.',
        learn: [
          'Leader-follower (primary-replica) replication',
          'Synchronous vs asynchronous replication',
          'Replication lag and its effects',
          'Failover and promotion',
          'Multi-leader and leaderless replication at a high level',
        ],
        howDeep: 'Medium. Explain what users see when a read replica lags.',
        example:
          'A user updates their profile (write to the RDS primary) and the next page reads from a replica that is 500 ms behind, showing old data. Fix: read your own recent writes from the primary.',
        dependsOn: ['transactions-isolation', 'why-distributed-hard'],
        references: [
          primer('Replication (master-slave, master-master)', 'master-slave-replication'),
          ref(
            'PostgreSQL docs: High availability, load balancing and replication',
            'https://www.postgresql.org/docs/current/high-availability.html',
            'Leader-follower',
          ),
          ref(
            'PostgreSQL docs: Synchronous replication',
            'https://www.postgresql.org/docs/current/warm-standby.html#SYNCHRONOUS-REPLICATION',
            'Synchronous vs asynchronous',
          ),
          ref(
            'Amazon RDS: Read replicas',
            'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html',
            'Replication lag',
          ),
          ref(
            'MongoDB docs: Replication and automatic failover',
            'https://www.mongodb.com/docs/manual/replication/',
            'Failover',
          ),
          ref(
            'Apache Cassandra: Dynamo-style leaderless replication',
            'https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html',
            'Multi-leader and leaderless',
          ),
        ],
      },
      {
        id: 'consistency-models',
        title: 'Consistency models',
        depth: 'must',
        why: '"Eventually consistent" is not one thing; you need to say which guarantee a feature needs.',
        learn: [
          'Strong (linearizable) consistency',
          'Eventual consistency',
          'Read-your-writes and monotonic reads',
          'Causal consistency (advanced)',
          'Weak consistency: best effort, reads may never see a write (VoIP, live video, multiplayer game state)',
          'Picking the weakest model a feature can tolerate',
        ],
        howDeep:
          'Medium. Map features to consistency needs: balances need strong, like counts can be eventual.',
        example:
          'A bank balance in PostgreSQL must be strongly consistent. A product view counter can be updated in Redis and written to the database every minute. Users accept a stale count; they do not accept a stale balance.',
        dependsOn: ['replication'],
        references: [
          ref('Jepsen: Consistency models (clickable map)', 'https://jepsen.io/consistency'),
          ref(
            'Jepsen: Linearizability',
            'https://jepsen.io/consistency/models/linearizable',
            'Strong consistency',
          ),
          ref(
            'Eventually consistent, revisited (Werner Vogels)',
            'https://www.allthingsdistributed.com/2008/12/eventually_consistent.html',
            'Eventual consistency',
          ),
          ref(
            'Jepsen: Read your writes',
            'https://jepsen.io/consistency/models/read-your-writes',
            'Read-your-writes',
          ),
          ref(
            'MongoDB docs: Causal consistency and read/write concerns',
            'https://www.mongodb.com/docs/manual/core/causal-consistency-read-write-concerns/',
            'Causal consistency',
          ),
          ref(
            'Replicated data consistency explained through baseball (Doug Terry)',
            'https://www.microsoft.com/en-us/research/publication/replicated-data-consistency-explained-through-baseball/',
            'Picking a model',
          ),
          primer('Consistency patterns', 'consistency-patterns', 'Weak consistency'),
        ],
      },
      {
        id: 'cap-pacelc',
        title: 'CAP and PACELC',
        depth: 'must',
        why: 'These frame the trade-off every distributed datastore makes, and interviewers ask about them.',
        learn: [
          'CAP: during a network partition you choose consistency or availability',
          'Why "CA" systems do not exist once there is a network',
          'PACELC: without a partition you still trade latency for consistency',
          'How real databases expose these choices as settings',
        ],
        howDeep:
          'Medium. Apply it to a real database instead of reciting the definition. Interviewers ask "what happens during a partition?".',
        example:
          'DynamoDB offers eventually consistent reads (faster, cheaper) or strongly consistent reads. MongoDB lets you choose writeConcern and readConcern: w: "majority" survives a primary failure but adds latency.',
        dependsOn: ['consistency-models'],
        references: [
          primer('CAP theorem', 'cap-theorem'),
          ref(
            'CAP twelve years later: how the rules have changed (Eric Brewer)',
            'https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/',
            'CAP',
          ),
          ref(
            'Consistency tradeoffs in modern distributed database design (Daniel Abadi, PDF)',
            'https://www.cs.umd.edu/~abadi/papers/abadi-pacelc.pdf',
            'PACELC',
          ),
          ref(
            'Please stop calling databases CP or AP (Martin Kleppmann)',
            'https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html',
            'Real databases',
          ),
          ref(
            'DynamoDB: Read consistency',
            'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html',
            'Real databases',
          ),
        ],
      },
      {
        id: 'partitioning-sharding',
        title: 'Partitioning and sharding',
        depth: 'must',
        why: 'When one machine cannot hold the data or the writes, you split it, and the split key decides everything.',
        learn: [
          'Partitioning within one database vs sharding across many',
          'Range vs hash partitioning',
          'Choosing a shard key from access patterns',
          'Hot keys and hot shards',
          'Cross-shard queries and resharding',
        ],
        howDeep: 'Medium to deep. Choose a shard key and explain which queries become expensive.',
        example:
          'Sharding orders by user_id makes "my orders" a single-shard query, but "all orders today" for the admin dashboard must hit every shard, so feed it from a separate analytics store. A celebrity seller can still create a hot shard.',
        dependsOn: ['indexing-queries', 'replication'],
        references: [
          primer('Sharding', 'sharding'),
          ref(
            'PostgreSQL docs: Table partitioning',
            'https://www.postgresql.org/docs/current/ddl-partitioning.html',
            'Partitioning in one database',
          ),
          ref(
            'MongoDB docs: Choose a shard key',
            'https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/',
            'Choosing a shard key',
          ),
          ref(
            'DynamoDB: Designing partition keys to distribute workload',
            'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-uniform-load.html',
            'Hot keys',
          ),
          ref(
            'Notion: Sharding Postgres at Notion',
            'https://www.notion.com/blog/sharding-postgres-at-notion',
            'Resharding',
          ),
          ref(
            "Figma: How Figma's databases team lived to tell the scale",
            'https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/',
            'Resharding',
          ),
        ],
      },
      {
        id: 'consistent-hashing',
        title: 'Consistent hashing',
        depth: 'should',
        why: 'It lets caches and datastores add or remove nodes without moving most keys.',
        learn: [
          'Why hash(key) % N breaks when N changes',
          'The hash ring and virtual nodes',
          'Where it is used: Redis Cluster hash slots, DynamoDB, CDNs, load balancers',
        ],
        howDeep: 'Medium. Draw the ring and explain what moves when a node joins.',
        example:
          'With hash % 3 across three Redis nodes, adding a fourth remaps about 75% of keys and floods PostgreSQL with cache misses. Consistent hashing moves only about 25%.',
        dependsOn: ['partitioning-sharding'],
        study: [design('Distributed cache', 'distributed-cache')],
        references: [
          ref(
            'ByteByteGo: Design consistent hashing',
            'https://bytebytego.com/courses/system-design-interview/design-consistent-hashing',
          ),
          ref(
            'Consistent hashing (Tom White)',
            'https://tom-e-white.com/2007/11/consistent-hashing.html',
            'Hash ring and virtual nodes',
          ),
          ref(
            'Google Research: Consistent hashing with bounded loads',
            'https://research.google/blog/consistent-hashing-with-bounded-loads/',
            'Hash ring and virtual nodes',
          ),
          ref(
            'Redis cluster specification: Hash slots',
            'https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/',
            'Redis Cluster hash slots',
          ),
        ],
      },
      {
        id: 'delivery-semantics',
        title: 'Delivery semantics and idempotent consumers',
        depth: 'must',
        why: 'Every queue and webhook delivers duplicates or loses messages; you choose which.',
        learn: [
          'At-most-once, at-least-once and "exactly-once"',
          'Why exactly-once delivery is really at-least-once delivery plus idempotent processing',
          'Deduplication with message ids',
          'Ordering guarantees and their limits',
        ],
        howDeep: 'Deep. You will use this in every event-driven design.',
        example:
          'An SQS consumer in Node.js processes "OrderPaid" and crashes before deleting the message, so it is delivered again. Recording the event id in a processed_events table with a unique constraint, in the same transaction as the work, makes the second delivery a no-op.',
        dependsOn: ['idempotency', 'message-queue-fundamentals'],
        references: [
          ref(
            'Confluent docs: Kafka message delivery guarantees',
            'https://docs.confluent.io/kafka/design/delivery-semantics.html',
          ),
          ref(
            'You cannot have exactly-once delivery (Tyler Treat)',
            'https://bravenewgeek.com/you-cannot-have-exactly-once-delivery/',
            'Exactly-once',
          ),
          ref(
            'Confluent: Exactly-once semantics are possible, here is how Kafka does it',
            'https://www.confluent.io/blog/exactly-once-semantics-are-possible-heres-how-apache-kafka-does-it/',
            'Exactly-once',
          ),
          ref(
            'microservices.io: Idempotent consumer',
            'https://microservices.io/patterns/communication-style/idempotent-consumer.html',
            'Deduplication',
          ),
          ref(
            'Amazon SQS: Exactly-once processing in FIFO queues',
            'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html',
            'Deduplication',
          ),
        ],
      },
      {
        id: 'distributed-locks',
        title: 'Distributed locks',
        depth: 'should',
        why: 'Sooner or later two instances must not do the same thing at once: scheduled jobs, seat holds, payouts.',
        learn: [
          'Why an in-process mutex does not work across instances',
          'Database options: row locks, advisory locks, unique constraints',
          'Redis locks: SET NX with a TTL, and releasing only your own lock',
          'Why a TTL lock can end up held by two clients, and how fencing tokens fix it',
          'Preferring idempotency or a constraint over a lock when you can',
        ],
        howDeep: 'Medium. Know one safe approach and the failure mode of the Redis one.',
        example:
          'Two NestJS cron instances must not run the nightly billing job twice. A Redis lock with a TTL can expire during a long garbage-collection pause, letting a second instance start. Use a database row lock or a single scheduled ECS task, and make the job idempotent anyway.',
        dependsOn: ['concurrency-races', 'redis-fundamentals', 'why-distributed-hard'],
        references: [
          ref(
            'Redis docs: Distributed locks with Redis',
            'https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/',
            'Redis locks',
          ),
          ref(
            'How to do distributed locking (Martin Kleppmann)',
            'https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html',
            'Fencing tokens',
          ),
          ref(
            'PostgreSQL docs: Advisory locks',
            'https://www.postgresql.org/docs/current/explicit-locking.html#ADVISORY-LOCKS',
            'Database options',
          ),
          ref(
            'node-redlock: Redlock for Node.js',
            'https://github.com/mike-marcacci/node-redlock',
            'Redis locks',
          ),
        ],
      },
      {
        id: 'background-jobs',
        title: 'Background jobs, scheduled tasks and workers',
        depth: 'should',
        isNew: true,
        why: 'Emails, reports, retries and nightly clean-ups run outside the request; done badly they run twice, never, or all at once.',
        learn: [
          'Separating API processes from worker processes, and scaling each independently',
          'Job design: small, idempotent jobs that carry ids rather than whole payloads',
          'Retries with exponential backoff, attempt limits and a failed-jobs queue',
          'Scheduled work: in-process cron vs a central scheduler (BullMQ job schedulers, EventBridge Scheduler, Kubernetes CronJobs)',
          'Why @Cron in every instance runs the job once per instance, and how to fix it (one scheduler, a lock or a unique job id)',
          'Postgres-backed queues with SELECT … FOR UPDATE SKIP LOCKED as an alternative to Redis',
          'Monitoring jobs: queue depth, failure rate, stalled and stuck jobs',
        ],
        howDeep:
          'Medium. You should be able to design a nightly billing job that runs exactly once across ten instances, survives a crash halfway through and can be retried safely.',
        example:
          'A NestJS app uses @Cron to send a daily digest email. After scaling to four ECS tasks, users get four emails. Fix: move scheduling to one BullMQ job scheduler, give each email job the id userId + date so a retry cannot send twice, and run workers as a separate ECS service scaled on queue depth.',
        dependsOn: ['message-queue-fundamentals', 'idempotency', 'distributed-locks'],
        references: [
          ref('BullMQ documentation', 'https://docs.bullmq.io/'),
          ref(
            'BullMQ: Retrying failing jobs',
            'https://docs.bullmq.io/guide/retrying-failing-jobs',
            'Retries and backoff',
          ),
          ref(
            'BullMQ: Job schedulers',
            'https://docs.bullmq.io/guide/job-schedulers',
            'Scheduled and repeatable jobs',
          ),
          ref(
            'NestJS docs: Task scheduling',
            'https://docs.nestjs.com/techniques/task-scheduling',
            'Scheduled and repeatable jobs',
          ),
          ref(
            'Slack engineering: Executing cron scripts reliably at scale',
            'https://slack.engineering/executing-cron-scripts-reliably-at-scale/',
            'Distributed scheduling',
          ),
          ref(
            'Amazon EventBridge Scheduler',
            'https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html',
            'Distributed scheduling',
          ),
          ref(
            'pg-boss: job queue on PostgreSQL (SKIP LOCKED)',
            'https://github.com/timgit/pg-boss',
            'Postgres-backed queues',
          ),
        ],
      },
      {
        id: 'time-ordering',
        title: 'Time, clocks and ordering',
        depth: 'advanced',
        why: 'Ordering events across machines without a shared clock causes subtle bugs.',
        learn: [
          'Clock skew and why server timestamps disagree',
          'Logical clocks (Lamport) and vector clocks',
          'Time-ordered unique IDs (Snowflake, ULID, UUIDv7)',
        ],
        howDeep: 'Light. Understand the problem and know the common ID schemes.',
        example:
          'Sorting chat messages by each server’s Date.now() can put a reply before the question. Use per-conversation sequence numbers or time-ordered IDs generated in one place.',
        dependsOn: ['why-distributed-hard'],
        study: [design('Unique ID generator', 'unique-id-generator')],
        references: [
          ref(
            'There is no now (ACM Queue)',
            'https://queue.acm.org/detail.cfm?id=2745385',
            'Clock skew',
          ),
          ref(
            'Time, clocks, and the ordering of events (Leslie Lamport, PDF)',
            'https://lamport.azurewebsites.net/pubs/time-clocks.pdf',
            'Logical and vector clocks',
          ),
          ref(
            'Vector clock',
            'https://en.wikipedia.org/wiki/Vector_clock',
            'Logical and vector clocks',
          ),
          ref(
            'X engineering: Announcing Snowflake',
            'https://blog.x.com/engineering/en_us/a/2010/announcing-snowflake',
            'Time-ordered IDs',
          ),
          ref(
            'RFC 9562: UUIDs, including UUIDv7',
            'https://www.rfc-editor.org/rfc/rfc9562.html',
            'Time-ordered IDs',
          ),
          ref('ULID specification', 'https://github.com/ulid/spec', 'Time-ordered IDs'),
        ],
      },
      {
        id: 'consensus-coordination',
        title: 'Consensus, leader election and quorums',
        depth: 'advanced',
        why: 'These keep replicated systems correct; knowing them separates senior from mid-level.',
        learn: [
          'What consensus solves; Raft at a high level',
          'Leader election and split brain',
          'Quorum reads and writes (W + R > N)',
          'Gossip protocols (overview)',
        ],
        howDeep:
          'Light to medium. Explain the idea and the failure modes; you will not implement Raft.',
        example:
          'A three-node MongoDB replica set loses its primary. The two remaining nodes are a majority, so they elect a new primary within seconds. If the network splits one against two, the single node steps down and refuses writes, which prevents split brain. This is why replica sets use an odd number of members.',
        dependsOn: ['replication', 'time-ordering'],
        references: [
          ref('The Raft consensus algorithm', 'https://raft.github.io/', 'Raft'),
          ref(
            'The secret lives of data: Raft, visualized',
            'https://thesecretlivesofdata.com/raft/',
            'Raft',
          ),
          ref(
            "AWS Builders' Library: Leader election in distributed systems",
            'https://aws.amazon.com/builders-library/leader-election-in-distributed-systems/',
            'Leader election and split brain',
          ),
          ref(
            'Patterns of distributed systems: Majority quorum (Unmesh Joshi)',
            'https://martinfowler.com/articles/patterns-of-distributed-systems/majority-quorum.html',
            'Quorums',
          ),
          ref(
            'Patterns of distributed systems: Gossip dissemination',
            'https://martinfowler.com/articles/patterns-of-distributed-systems/gossip-dissemination.html',
            'Gossip',
          ),
        ],
      },
      {
        id: 'failure-detection',
        title: 'Failure detection, membership and anti-entropy',
        depth: 'advanced',
        isNew: true,
        why: 'Clusters and leaderless stores must decide who is alive and repair diverged replicas without a central coordinator.',
        learn: [
          'Heartbeats and timeouts, and why a fixed timeout trades fast detection against false alarms',
          'Phi accrual failure detection: a suspicion level instead of alive or dead',
          'Membership with SWIM-style gossip: indirect probes and spreading updates like an epidemic',
          'Hinted handoff: another node accepts writes for a down replica and replays them later',
          'Read repair and anti-entropy with Merkle trees to find and fix divergent data',
          'Where you meet these: Cassandra, DynamoDB, Consul, Redis Cluster, Kubernetes node heartbeats',
        ],
        howDeep:
          'Overview. You should be able to explain how a Dynamo-style store keeps accepting writes while a replica is down, and how the replicas converge afterwards. Implementation details are not expected.',
        example:
          'A three-node Cassandra cluster behind a notification-history service loses one node for ten minutes. Writes at QUORUM still succeed; the coordinator stores hints for the missing node and replays them when it returns, and a scheduled repair compares Merkle trees to fix anything the hints missed.',
        dependsOn: ['consensus-coordination', 'replication'],
        references: [
          ref(
            'Patterns of distributed systems: HeartBeat',
            'https://martinfowler.com/articles/patterns-of-distributed-systems/heartbeat.html',
            'Heartbeats',
          ),
          ref(
            'Apache Cassandra: Failure detection and gossip',
            'https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html#gossip',
            'Phi accrual detector',
          ),
          ref(
            'SWIM: scalable weakly-consistent infection-style membership (paper)',
            'https://www.cs.cornell.edu/projects/Quicksilver/public_pdfs/SWIM.pdf',
            'SWIM membership',
          ),
          ref(
            'HashiCorp Consul: Gossip protocol (Serf/SWIM in practice)',
            'https://developer.hashicorp.com/consul/docs/architecture/gossip',
            'SWIM membership',
          ),
          ref(
            'Apache Cassandra: Hints',
            'https://cassandra.apache.org/doc/latest/cassandra/managing/operating/hints.html',
            'Hinted handoff and read repair',
          ),
          ref(
            'Apache Cassandra: Read repair',
            'https://cassandra.apache.org/doc/latest/cassandra/managing/operating/read_repair.html',
            'Hinted handoff and read repair',
          ),
          ref(
            "Dynamo: Amazon's highly available key-value store (paper)",
            'https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf',
            'Merkle trees',
          ),
        ],
      },
    ],
    exercise: {
      title: 'Break a replicated system on purpose',
      steps: [
        'Run PostgreSQL with one replica (Docker Compose is enough).',
        'Point reads at the replica and writes at the primary in a small NestJS app.',
        'Add replication delay and observe stale reads; fix it with read-your-writes.',
        'Write an SQS or BullMQ consumer that receives each message twice and make it idempotent.',
      ],
      lookFor: [
        'A reproducible stale read, and a fix that does not send every read to the primary',
        'A consumer that produces the same result when a message arrives twice',
        'A short note on what the user would have seen in each failure',
      ],
    },
    readyWhen: [
      'You can explain why a timeout does not tell you whether an operation happened.',
      'You can choose the consistency model a feature needs.',
      'You can pick a shard key and name the queries it makes expensive.',
    ],
  },
  {
    id: 'system-design-fundamentals',
    number: 5,
    title: 'System Design Fundamentals',
    shortTitle: 'SD Basics',
    icon: 'ti-sitemap',
    duration: '2–3 weeks',
    goal: 'Learn the process: turn a vague problem into requirements, numbers, an API, a data model and an architecture, then reason about trade-offs. This is where actual system design starts.',
    requires: ['distributed-fundamentals'],
    topics: [
      {
        id: 'requirements',
        title: 'Functional and non-functional requirements',
        depth: 'must',
        why: 'Most failed designs solve the wrong problem. Requirements drive every later choice.',
        learn: [
          'High-level design (components, data flow, failure) vs low-level design (classes, interfaces): know which one you are being asked for',
          'Functional requirements: what the system does (register, search products, place orders, pay, notify)',
          'Non-functional requirements: availability, scalability, reliability, fault tolerance, performance, durability, consistency, security, maintainability, observability',
          'Clarifying questions and scoping down',
          'Turning vague NFRs into numbers ("fast" → P99 under 300 ms)',
        ],
        howDeep: 'Deep. Practise asking the right questions in the first five minutes of a design.',
        example:
          'For checkout: functional = place order, pay, get confirmation. Non-functional = 99.99% available, no double charges (consistency), P99 under 500 ms, orders never lost (durability), PCI scope minimized (security).',
        dependsOn: [],
        references: [
          ref(
            'Hello Interview: System design delivery framework',
            'https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery',
          ),
          ref(
            'ByteByteGo: A framework for system design interviews',
            'https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews',
            'Functional and non-functional requirements',
          ),
          ref(
            'AWS Well-Architected Framework: the six pillars',
            'https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html',
            'Non-functional requirements',
          ),
        ],
      },
      {
        id: 'sla-slo-sli',
        title: 'Availability numbers, SLA, SLO, SLI and latency percentiles',
        depth: 'must',
        why: 'Quality attributes are only useful when they are measurable.',
        learn: [
          'Nines: 99% ≈ 3.65 days, 99.9% ≈ 8.8 hours, 99.99% ≈ 53 minutes, 99.999% ≈ 5 minutes of downtime a year',
          'Serial dependencies multiply: three services at 99.9% give about 99.7%',
          'Redundant copies in parallel add up: 1 − (1 − A)ⁿ, so two independent 99.9% replicas give about 99.9999%',
          'SLI (what you measure), SLO (your target), SLA (the contract)',
          'Error budgets',
          'Latency vs throughput; P50, P95, P99 and why averages hide problems',
        ],
        howDeep: 'Deep. Do the availability math quickly and explain why P99 matters.',
        example:
          'Your NestJS API depends on RDS, ElastiCache and a payment provider, each 99.95%. Calling all three on every request caps you near 99.85%. Removing Redis from the critical path (fallback to the database) raises it.',
        dependsOn: ['requirements', 'estimation-math'],
        references: [
          primer('Availability in numbers', 'availability-in-numbers', 'Nines'),
          ref('uptime.is: SLA and uptime calculator', 'https://uptime.is/', 'Nines'),
          ref(
            'Google SRE book: Service level objectives',
            'https://sre.google/sre-book/service-level-objectives/',
            'SLI, SLO and SLA',
          ),
          ref(
            'Google SRE workbook: Implementing SLOs',
            'https://sre.google/workbook/implementing-slos/',
            'SLI, SLO and SLA',
          ),
          ref(
            'Google SRE workbook: Error budget policy',
            'https://sre.google/workbook/error-budget-policy/',
            'Error budgets',
          ),
          ref(
            'How NOT to measure latency (Gil Tene, talk)',
            'https://www.youtube.com/watch?v=lJ8ydIuPFeU',
            'Percentiles',
          ),
          ref(
            'Everything you know about latency is wrong (Tyler Treat)',
            'https://bravenewgeek.com/everything-you-know-about-latency-is-wrong/',
            'Percentiles',
          ),
        ],
      },
      {
        id: 'building-blocks',
        title: 'The building blocks',
        depth: 'must',
        why: 'System design is composing a small set of components; know what each one is for.',
        learn: [
          'DNS, CDN, load balancer, API gateway',
          'Application servers and workers',
          'Cache, message queue, event stream',
          'Relational and NoSQL databases, search index, object storage',
          'What each one solves and what it costs to run',
        ],
        howDeep: 'Medium. One sentence on purpose and one on the main trade-off for each.',
        example:
          'A typical AWS stack: Route 53 → CloudFront (Angular from S3) → ALB → NestJS on ECS → ElastiCache + RDS PostgreSQL, with SQS + Lambda for background work and S3 for files.',
        dependsOn: ['request-lifecycle', 'choosing-database'],
        study: [
          concept('How load balancers work', 'how-load-balancers-work'),
          concept('How caching works', 'how-caching-works'),
          concept('How message queues work', 'how-message-queues-work'),
        ],
        references: [
          ref(
            'Hello Interview: Key technologies',
            'https://www.hellointerview.com/learn/system-design/in-a-hurry/key-technologies',
          ),
          ref(
            'ByteByteGo: System design 101 (GitHub)',
            'https://github.com/ByteByteGoHq/system-design-101',
          ),
          primer('Index of system design topics', 'index-of-system-design-topics'),
          ref(
            'AWS: What is object storage?',
            'https://aws.amazon.com/what-is/object-storage/',
            'Object storage',
          ),
        ],
      },
      {
        id: 'architecture-styles',
        title: 'Monolith, modular monolith and microservices',
        depth: 'must',
        why: 'The most common senior interview question: "Would you use microservices here?"',
        learn: [
          'Monolith: simple to build, test and deploy, until team and code size grow',
          'Modular monolith: enforced module boundaries, one deployment',
          'Microservices: independent deploys and scaling, at a large operational cost',
          'Client-server, layered and event-driven styles',
        ],
        howDeep: 'Deep. Argue for the modular monolith as a default and say when you would split.',
        example:
          'A NestJS modular monolith with users, catalog, orders and payments modules, each owning its own tables and talking through service interfaces. Later, payments can be extracted because its boundary is already clean.',
        dependsOn: ['solid-separation', 'sync-vs-async'],
        references: [
          ref(
            'Microsoft: Architecture styles',
            'https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/',
          ),
          ref(
            'MonolithFirst (Martin Fowler)',
            'https://martinfowler.com/bliki/MonolithFirst.html',
            'Monolith',
          ),
          ref(
            'Shopify: Deconstructing the monolith',
            'https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity',
            'Modular monolith',
          ),
          ref(
            'Modular monolith: a primer (Kamil Grzybek)',
            'https://www.kamilgrzybek.com/blog/posts/modular-monolith-primer',
            'Modular monolith',
          ),
          ref(
            'Microservices (James Lewis and Martin Fowler)',
            'https://martinfowler.com/articles/microservices.html',
            'Microservices',
          ),
        ],
      },
      {
        id: 'frontend-architecture',
        title: 'Frontend architecture: rendering, state and performance',
        depth: 'should',
        why: 'In a full-stack role half of the system runs in the browser, and frontend design rounds are common.',
        learn: [
          'Rendering strategies: CSR, SSR, SSG and hydration, and when each fits',
          'Server state vs UI state, and where each lives',
          'Bundle size, lazy loading and code splitting',
          'Core Web Vitals: LCP, INP, CLS',
          'Micro-frontends, and when they are worth the cost (advanced)',
        ],
        howDeep:
          'Medium. Choose a rendering strategy and explain how the app loads fast on a slow phone.',
        example:
          'A public product page needs SEO and a fast first paint, so it uses Angular SSR with hydration and is cached at CloudFront. The logged-in dashboard is client-rendered and lazy-loads each feature route.',
        dependsOn: ['request-lifecycle', 'http-caching-cdn'],
        study: [
          concept('How the browser works', 'how-browser-works'),
          practice('Frontend system design questions', 'frontend-system-design'),
          practice('Web performance questions', 'web-performance'),
        ],
        references: [
          ref(
            'web.dev: Rendering on the web',
            'https://web.dev/articles/rendering-on-the-web',
            'Rendering strategies',
          ),
          ref(
            'Angular docs: Server-side and hybrid rendering',
            'https://angular.dev/guide/ssr',
            'Rendering strategies',
          ),
          ref(
            'TanStack Query: Does this replace client state?',
            'https://tanstack.com/query/latest/docs/framework/react/guides/does-this-replace-client-state',
            'Server state vs UI state',
          ),
          ref(
            'Angular docs: Signals',
            'https://angular.dev/guide/signals',
            'Server state vs UI state',
          ),
          ref(
            'Angular docs: Deferrable views (@defer)',
            'https://angular.dev/guide/templates/defer',
            'Bundle size and lazy loading',
          ),
          ref(
            'web.dev: Reduce JavaScript payloads with code splitting',
            'https://web.dev/articles/reduce-javascript-payloads-with-code-splitting',
            'Bundle size and lazy loading',
          ),
          ref('web.dev: Web Vitals', 'https://web.dev/articles/vitals', 'Core Web Vitals'),
          ref(
            'Micro frontends (Cam Jackson, martinfowler.com)',
            'https://martinfowler.com/articles/micro-frontends.html',
            'Micro-frontends',
          ),
        ],
      },
      {
        id: 'ddd',
        title: 'Domain-Driven Design essentials',
        depth: 'must',
        why: 'DDD gives you the tools to find service boundaries before you need microservices.',
        learn: [
          'Ubiquitous language',
          'Bounded contexts and context maps',
          'Entities, value objects and aggregates',
          'Domain events',
        ],
        howDeep:
          'Medium. Strategic DDD (bounded contexts) matters most; tactical patterns are optional.',
        example:
          '"Product" means different things in Catalog (description, images), Inventory (stock per warehouse) and Orders (price at purchase). These are three bounded contexts, each with its own model.',
        dependsOn: ['architecture-styles'],
        references: [
          ref(
            'Domain-Driven Design quickly (free InfoQ book)',
            'https://www.infoq.com/minibooks/domain-driven-design-quickly/',
          ),
          ref(
            'DDD reference (Eric Evans, PDF)',
            'https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf',
          ),
          ref(
            'UbiquitousLanguage (Martin Fowler)',
            'https://martinfowler.com/bliki/UbiquitousLanguage.html',
            'Ubiquitous language',
          ),
          ref(
            'BoundedContext (Martin Fowler)',
            'https://martinfowler.com/bliki/BoundedContext.html',
            'Bounded contexts',
          ),
          ref(
            'DDD Crew: Context mapping',
            'https://github.com/ddd-crew/context-mapping',
            'Bounded contexts',
          ),
          ref(
            'DDD aggregate (Martin Fowler)',
            'https://martinfowler.com/bliki/DDD_Aggregate.html',
            'Aggregates',
          ),
          ref(
            'Effective aggregate design (Vaughn Vernon, PDF)',
            'https://www.dddcommunity.org/wp-content/uploads/files/pdf_articles/Vernon_2011_1.pdf',
            'Aggregates',
          ),
          ref(
            'Domain event (Martin Fowler)',
            'https://martinfowler.com/eaaDev/DomainEvent.html',
            'Domain events',
          ),
        ],
      },
      {
        id: 'design-framework',
        title: 'The system design interview framework',
        depth: 'must',
        why: 'Structure stops you from jumping to Kafka in minute two.',
        learn: [
          '1. Requirements and scope (5 min)',
          '2. Estimates (5 min)',
          '3. API design (5 min)',
          '4. Data model (5 min)',
          '5. High-level design (10 min)',
          '6. Deep dives, bottlenecks and failure handling (15 min)',
          'Scaling iteratively: find the current bottleneck, fix it (load balancer, cache, replicas, shards, queues), then look for the next one',
          'Talking through trade-offs and stating assumptions out loud',
        ],
        howDeep: 'Deep. Practise it until the structure is automatic.',
        example:
          'For a URL shortener: clarify read-heavy ratio, estimate 100:1 reads, define POST /urls and GET /:code, choose a key-value model, draw LB + service + cache + DB, then deep-dive into ID generation and cache hit rate.',
        dependsOn: ['requirements', 'sla-slo-sli', 'building-blocks'],
        study: [practice('System design questions', 'nodejs-system-design')],
        references: [
          primer(
            'How to approach a system design interview',
            'how-to-approach-a-system-design-interview-question',
          ),
          ref(
            'ByteByteGo: A framework for system design interviews',
            'https://bytebytego.com/courses/system-design-interview/a-framework-for-system-design-interviews',
          ),
          ref(
            'Hello Interview: System design delivery framework',
            'https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery',
          ),
          ref(
            'ByteByteGo: Scale from zero to millions of users',
            'https://bytebytego.com/courses/system-design-interview/scale-from-zero-to-millions-of-users',
            'Scaling iteratively',
          ),
        ],
      },
      {
        id: 'trade-offs',
        title: 'Thinking in trade-offs',
        depth: 'must',
        why: 'Seniority is judged by the trade-offs you name, not the technologies you list.',
        learn: [
          'Consistency vs availability vs latency',
          'Cost vs resilience',
          'Simplicity vs flexibility; build vs buy',
          'Writing an architecture decision record',
        ],
        howDeep: 'Deep. For every choice in a design, say what you are giving up.',
        example:
          '"I am caching product prices in Redis for 60 seconds. The trade-off is that a price change can take a minute to appear; checkout always reads the price from PostgreSQL, so customers are never charged a stale price."',
        dependsOn: ['cap-pacelc', 'architecture-styles'],
        references: [
          primer(
            'Availability vs consistency',
            'availability-vs-consistency',
            'Consistency vs availability vs latency',
          ),
          ref(
            'AWS Well-Architected Framework',
            'https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html',
            'Cost vs resilience',
          ),
          ref(
            'Choose boring technology (Dan McKinley)',
            'https://mcfunley.com/choose-boring-technology',
            'Simplicity and build vs buy',
          ),
          ref(
            'Utility vs strategic dichotomy (Martin Fowler)',
            'https://martinfowler.com/bliki/UtilityVsStrategicDichotomy.html',
            'Simplicity and build vs buy',
          ),
          ref(
            'Documenting architecture decisions (Michael Nygard)',
            'https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions',
            'Architecture decision records',
          ),
          ref(
            'ADR GitHub organization: templates and tooling',
            'https://adr.github.io/',
            'Architecture decision records',
          ),
        ],
      },
      {
        id: 'low-level-design',
        title: 'Low-level design',
        depth: 'should',
        why: 'Many companies run a separate LLD or machine-coding round for senior roles.',
        learn: [
          'Class diagrams and interfaces',
          'Applying SOLID and patterns to a concrete problem',
          'Common LLD problems: parking lot, rate limiter, LRU cache, elevator, splitwise',
          'Classic object-oriented design prompts: hash map, call center, deck of cards, chat server',
        ],
        howDeep: 'Medium. Solve one LLD problem a week in TypeScript.',
        example:
          'A rate limiter in TypeScript: a RateLimiter interface with TokenBucket and SlidingWindow strategies, a storage interface with in-memory and Redis implementations, and a NestJS guard that uses it.',
        dependsOn: ['design-patterns'],
        study: [practice('LLD questions', 'lld-design')],
        references: [
          ref(
            'Awesome low-level design (GitHub)',
            'https://github.com/ashishps1/awesome-low-level-design',
          ),
          ref(
            'UML class diagram tutorial (Visual Paradigm)',
            'https://www.visual-paradigm.com/guide/uml-unified-modeling-language/uml-class-diagram-tutorial/',
            'Class diagrams',
          ),
          ref(
            'Refactoring.Guru: Design patterns',
            'https://refactoring.guru/design-patterns',
            'Applying patterns',
          ),
          primer(
            'Object-oriented design questions',
            'object-oriented-design-interview-questions-with-solutions',
            'Object-oriented design prompts',
          ),
        ],
      },
    ],
    exercise: {
      title: 'Design an e-commerce application from scratch',
      steps: [
        'Write functional and non-functional requirements with numbers.',
        'Estimate users, QPS, storage and peak traffic.',
        'Design the REST API and the data model.',
        'Draw a modular monolith on AWS and explain each component.',
        'List the three biggest risks and how the design handles them.',
      ],
      lookFor: [
        'Requirements have numbers: users, QPS, latency and availability targets',
        'Every component in the diagram has a stated reason to exist',
        'At least three trade-offs, each with what was given up',
        'A modular monolith, with a note on what would make you split it',
      ],
    },
    readyWhen: [
      'You can run the full design framework in 45 minutes.',
      'You can turn "should be fast and reliable" into SLOs with numbers.',
      'You can argue for or against microservices for a given team and product.',
    ],
    unlocks: ['cs-url-shortener'],
  },
  {
    id: 'scale-availability',
    number: 6,
    title: 'Scalability, Availability and Fault Tolerance',
    shortTitle: 'Scale & HA',
    icon: 'ti-shield-check',
    duration: '3–4 weeks',
    goal: 'Make a design survive more traffic and keep working when parts fail. This is where senior candidates are separated: the happy path is easy, the failure path is the interview.',
    requires: ['system-design-fundamentals'],
    topics: [
      {
        id: 'scaling-strategies',
        title: 'Vertical vs horizontal scaling and auto scaling',
        depth: 'must',
        why: 'Knowing when a bigger machine is enough saves a lot of complexity.',
        learn: [
          'Performance problem (slow for a single user) vs scalability problem (fast for one user, slow under load)',
          'Vertical scaling and its limits',
          'Horizontal scaling and the stateless requirement',
          'Auto scaling policies: target tracking on CPU, request count or queue depth',
          'Scaling the stateless tier vs scaling the data tier',
        ],
        howDeep: 'Medium.',
        example:
          'NestJS on ECS Fargate scales on ALB request count per target. Workers that read from SQS scale on queue depth (ApproximateNumberOfMessagesVisible), not CPU.',
        dependsOn: ['stateless-services', 'building-blocks'],
        study: [
          concept('How scaling works', 'how-scaling-works'),
          practice('Clustering and scaling questions', 'nodejs-clustering'),
        ],
        references: [
          primer(
            'Performance vs scalability',
            'performance-vs-scalability',
            'Performance vs scalability',
          ),
          primer('Horizontal scaling', 'horizontal-scaling', 'Horizontal scaling'),
          ref(
            'EC2 Auto Scaling: Target tracking scaling policies',
            'https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html',
            'Auto scaling policies',
          ),
          ref(
            'Amazon ECS: Service auto scaling',
            'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html',
            'Auto scaling policies',
          ),
          ref(
            'EC2 Auto Scaling: Scaling based on SQS queue depth',
            'https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html',
            'Auto scaling policies',
          ),
        ],
      },
      {
        id: 'load-balancing',
        title: 'Load balancing',
        depth: 'must',
        why: 'The load balancer decides who gets traffic and who is taken out when unhealthy.',
        learn: [
          'L4 vs L7 load balancing (NLB vs ALB)',
          'Algorithms: round robin, least connections, weighted, consistent hashing',
          'Health checks and connection draining',
          'Load balancers as a single point of failure, and how managed ones avoid it',
        ],
        howDeep: 'Medium.',
        example:
          'An ALB health check on /health that also queries PostgreSQL marks every task unhealthy during a short database blip and takes the whole API down. Use a shallow liveness check for the load balancer and a deeper readiness check elsewhere.',
        dependsOn: ['scaling-strategies'],
        study: [
          concept('How load balancers work', 'how-load-balancers-work'),
          design('Distributed load balancer', 'load-balancer'),
        ],
        references: [
          primer('Load balancer', 'load-balancer'),
          ref(
            'Load balancing, an interactive explainer (Sam Rose)',
            'https://samwho.dev/load-balancing/',
          ),
          ref(
            'Introduction to modern network load balancing and proxying (Matt Klein)',
            'https://blog.envoyproxy.io/introduction-to-modern-network-load-balancing-and-proxying-a57f6ff80236',
            'L4 vs L7',
          ),
          ref(
            'AWS: Elastic Load Balancing features (ALB vs NLB)',
            'https://aws.amazon.com/elasticloadbalancing/features/',
            'L4 vs L7',
          ),
          ref(
            'AWS ALB: Target group health checks',
            'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html',
            'Health checks and draining',
          ),
          ref(
            "AWS Builders' Library: Implementing health checks",
            'https://aws.amazon.com/builders-library/implementing-health-checks/',
            'Health checks and draining',
          ),
        ],
      },
      {
        id: 'caching-strategies',
        title: 'Caching strategies',
        depth: 'must',
        why: 'Caching is the biggest single lever for read-heavy systems, and the biggest source of stale data.',
        learn: [
          'Cache layers: browser, CDN, reverse proxy, application, database',
          'Cache-aside, read-through, write-through and write-behind',
          'Refresh-ahead: reload hot keys before they expire, if you can predict which ones will be read',
          'Caching query results vs caching assembled objects, and why objects are easier to invalidate',
          'TTL and invalidation strategies',
          'Eviction policies: LRU, LFU',
          'Measuring hit rate',
        ],
        howDeep: 'Deep. Choose a pattern and invalidation strategy per data type.',
        example:
          'Product details: cache-aside in ElastiCache with a 5-minute TTL, deleted on update. Product price in checkout: never cached. Category pages: cached at CloudFront for 60 seconds.',
        dependsOn: ['redis-fundamentals', 'http-caching-cdn', 'consistency-models'],
        study: [
          concept('How caching works', 'how-caching-works'),
          practice('Caching questions', 'nodejs-caching'),
        ],
        references: [
          primer('Cache', 'cache'),
          ref('AWS: Caching best practices', 'https://aws.amazon.com/caching/best-practices/'),
          primer('Cache-aside', 'cache-aside', 'Cache-aside, write-through, write-behind'),
          ref(
            'Amazon ElastiCache: Caching strategies',
            'https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html',
            'Cache-aside, write-through, write-behind',
          ),
          primer('Refresh-ahead', 'refresh-ahead', 'Refresh-ahead'),
          ref(
            'Redis docs: Key eviction (LRU and LFU)',
            'https://redis.io/docs/latest/develop/reference/eviction/',
            'Eviction policies',
          ),
          ref(
            'NestJS docs: Caching',
            'https://docs.nestjs.com/techniques/caching',
            'Application cache in NestJS',
          ),
        ],
      },
      {
        id: 'cache-failure-modes',
        title: 'Cache failure modes',
        depth: 'must',
        why: 'A cache that fails badly can take the database down with it.',
        learn: [
          'Cache stampede (thundering herd): request coalescing, locks, early refresh',
          'Cache penetration: caching misses, Bloom filters',
          'Cache avalanche: TTL jitter',
          'Hot keys: local in-process cache, key replication',
          'Keeping cache and database consistent',
        ],
        howDeep: 'Deep. Expect a follow-up question on each.',
        example:
          'The home page cache key expires at peak and 5,000 concurrent requests all hit PostgreSQL. Fix: a short Redis lock so one request rebuilds the value while others serve the stale copy, plus random jitter on TTLs.',
        dependsOn: ['caching-strategies'],
        references: [
          ref(
            'Scaling Memcache at Facebook (paper)',
            'https://www.usenix.org/system/files/conference/nsdi13/nsdi13-final170_update.pdf',
          ),
          ref(
            'Instagram engineering: Thundering herds and promises',
            'https://instagram-engineering.com/thundering-herds-promises-82191c8af57d',
            'Cache stampede',
          ),
          ref(
            'Optimal probabilistic cache stampede prevention (paper)',
            'https://cseweb.ucsd.edu/~avattani/papers/cache_stampede.pdf',
            'Cache stampede',
          ),
          ref(
            'Bloom filters by example (interactive)',
            'https://llimllib.github.io/bloomfilter-tutorial/',
            'Cache penetration',
          ),
          ref(
            'Meta engineering: Cache made consistent',
            'https://engineering.fb.com/2022/06/08/core-infra/cache-made-consistent/',
            'Cache and database consistency',
          ),
        ],
      },
      {
        id: 'database-scaling',
        title: 'Scaling the database',
        depth: 'must',
        why: 'The database is usually the last bottleneck and the hardest to scale.',
        learn: [
          'Query and index tuning first',
          'Read replicas and read/write splitting',
          'Connection pooling',
          'Federation (functional partitioning): separate databases per domain, such as users, orders and catalog',
          'Partitioning, then sharding',
          'Separate read models (CQRS) and denormalized views',
          'Archiving old data',
        ],
        howDeep: 'Deep. Give the order you would try these in, and why.',
        example:
          'An order history page is slow. Order of attack: add the missing index, cache the first page in Redis, move reads to an RDS replica, partition the orders table by month, and only then consider sharding.',
        dependsOn: ['partitioning-sharding', 'replication'],
        references: [
          primer('SQL tuning', 'sql-tuning', 'Query and index tuning'),
          ref(
            'Amazon RDS: Read replicas',
            'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html',
            'Read replicas',
          ),
          ref(
            'Prisma: Read replicas extension',
            'https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/read-replicas',
            'Read replicas',
          ),
          primer('Federation', 'federation', 'Federation'),
          ref(
            "Figma: How Figma's databases team lived to tell the scale",
            'https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/',
            'Partitioning then sharding',
          ),
          ref(
            'Discord: How Discord stores trillions of messages',
            'https://discord.com/blog/how-discord-stores-trillions-of-messages',
            'Partitioning then sharding',
          ),
          ref(
            'PostgreSQL docs: Partition maintenance (detach and drop)',
            'https://www.postgresql.org/docs/current/ddl-partitioning.html#DDL-PARTITIONING-DECLARATIVE-MAINTENANCE',
            'Archiving old data',
          ),
        ],
      },
      {
        id: 'search-indexes',
        title: 'Search and inverted indexes',
        depth: 'should',
        why: 'Full-text search, filters and autocomplete do not scale on a transactional database.',
        learn: [
          "Why LIKE '%term%' cannot use a B-tree index",
          'Inverted indexes, tokenization and relevance scoring',
          'PostgreSQL full-text search, and when it is enough',
          'Elasticsearch / OpenSearch as a secondary store, kept in sync with the source of truth',
          'Autocomplete: prefix indexes and tries',
        ],
        howDeep: 'Light to medium. Know when to add a search engine and how data gets into it.',
        example:
          'Product search starts with PostgreSQL full-text search and a GIN index. When facets, typo tolerance and ranking are needed, products are indexed into OpenSearch from change events, and PostgreSQL stays the source of truth.',
        dependsOn: ['indexing-queries', 'data-structures-systems'],
        study: [design('Search autocomplete', 'search-autocomplete')],
        references: [
          ref(
            'Use The Index, Luke: LIKE performance',
            'https://use-the-index-luke.com/sql/where-clause/searching-for-ranges/like-performance-tuning',
            'Why LIKE cannot use a B-tree',
          ),
          ref(
            'PostgreSQL docs: pg_trgm trigram indexes',
            'https://www.postgresql.org/docs/current/pgtrgm.html',
            'Why LIKE cannot use a B-tree',
          ),
          ref(
            'Elastic: Practical BM25, the algorithm and its variables',
            'https://www.elastic.co/blog/practical-bm25-part-2-the-bm25-algorithm-and-its-variables',
            'Inverted indexes and relevance',
          ),
          ref(
            'PostgreSQL docs: Full text search',
            'https://www.postgresql.org/docs/current/textsearch-intro.html',
            'PostgreSQL full-text search',
          ),
          ref(
            'OpenSearch: Intro to OpenSearch',
            'https://docs.opensearch.org/latest/getting-started/intro/',
            'Elasticsearch / OpenSearch',
          ),
        ],
      },
      {
        id: 'async-load-leveling',
        title: 'Queues for load leveling and backpressure',
        depth: 'must',
        why: 'Queues absorb spikes; backpressure and rate limits stop a spike from becoming an outage.',
        learn: [
          'Queue-based load leveling',
          'Backpressure: refusing or slowing work you cannot handle',
          'Scaling workers on queue depth',
          'Rate limiting at the edge as protection (the algorithms are in the rate limiter case study)',
        ],
        howDeep: 'Medium to deep.',
        example:
          'A flash sale sends 50× normal traffic. Orders are accepted quickly into SQS and processed by workers at a steady rate; the API returns 429 with Retry-After when a user exceeds their limit, enforced with a Redis sliding window.',
        dependsOn: ['message-queue-fundamentals'],
        references: [
          ref(
            'Azure patterns: Queue-based load leveling',
            'https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling',
            'Queue-based load leveling',
          ),
          ref(
            'Backpressure explained (Jay Phelps)',
            'https://medium.com/@jayphelps/backpressure-explained-the-flow-of-data-through-software-2350b3e77ce7',
            'Backpressure',
          ),
          ref(
            "AWS Builders' Library: Avoiding insurmountable queue backlogs",
            'https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/',
            'Backpressure',
          ),
          ref(
            'KEDA: Event-driven autoscaling for Kubernetes',
            'https://keda.sh/',
            'Scaling workers on queue depth',
          ),
          ref(
            'Stripe: Scaling your API with rate limiters',
            'https://stripe.com/blog/rate-limiters',
            'Rate limiting at the edge',
          ),
        ],
      },
      {
        id: 'resilience-patterns',
        title: 'Timeouts, retries, circuit breakers and bulkheads',
        depth: 'must',
        why: 'These stop one slow dependency from taking down everything that calls it.',
        learn: [
          'Timeouts on every network call',
          'Retries with exponential backoff and jitter, and retry budgets',
          'Circuit breaker states: closed, open, half-open',
          'Bulkheads: separate pools per dependency',
          'Cascading failures and retry storms',
        ],
        howDeep: 'Deep. Configure each one for a real dependency.',
        example:
          'Node.js calls a shipping-rates API with AbortSignal.timeout(800), retries twice with jittered backoff only on 503 and timeouts, and wraps it in an opossum circuit breaker. When the breaker is open, checkout uses a flat shipping rate.',
        dependsOn: ['why-distributed-hard', 'idempotency'],
        references: [
          ref(
            "AWS Builders' Library: Timeouts, retries and backoff with jitter",
            'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/',
            'Timeouts',
          ),
          ref(
            'AWS Architecture blog: Exponential backoff and jitter',
            'https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/',
            'Retries with backoff and jitter',
          ),
          ref(
            'Google SRE book: Handling overload (retry budgets)',
            'https://sre.google/sre-book/handling-overload/',
            'Retries with backoff and jitter',
          ),
          ref(
            'CircuitBreaker (Martin Fowler)',
            'https://martinfowler.com/bliki/CircuitBreaker.html',
            'Circuit breakers',
          ),
          ref(
            'Opossum: circuit breaker for Node.js',
            'https://nodeshift.dev/opossum/',
            'Circuit breakers',
          ),
          ref(
            'Azure patterns: Bulkhead',
            'https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead',
            'Bulkheads',
          ),
          ref(
            'Google SRE book: Addressing cascading failures',
            'https://sre.google/sre-book/addressing-cascading-failures/',
            'Cascading failures',
          ),
          ref(
            'Cockatiel: resilience policies for Node.js (retry, breaker, bulkhead, timeout)',
            'https://github.com/connor4312/cockatiel',
          ),
        ],
      },
      {
        id: 'observability',
        title: 'Observability: logs, metrics and traces',
        depth: 'must',
        why: 'You cannot meet an SLO, tune a timeout or debug a failure in a system you cannot see into.',
        learn: [
          'Structured logs, log levels and centralized logging',
          'Metrics: RED (rate, errors, duration) for services, USE for resources',
          'Distributed tracing and correlation IDs',
          'What to alert on: SLO burn, not every metric',
        ],
        howDeep:
          'Deep on the concepts. Explain how you would find which service made one request slow. Tooling comes in Phase 8.',
        example:
          'An Angular interceptor sends an x-request-id header; NestJS logs it with pino in every line and passes it on. OpenTelemetry traces show that 1.8 s of a 2 s checkout was spent waiting on the Inventory service.',
        dependsOn: ['sla-slo-sli', 'why-distributed-hard'],
        study: [practice('Backend operations questions', 'nodejs-backend-operations')],
        references: [
          ref(
            'OpenTelemetry: Observability primer',
            'https://opentelemetry.io/docs/concepts/observability-primer/',
          ),
          ref(
            'Pino: fast structured JSON logging for Node.js',
            'https://getpino.io/',
            'Structured logs',
          ),
          ref(
            'The RED method (Tom Wilkie, Grafana)',
            'https://grafana.com/blog/the-red-method-how-to-instrument-your-services/',
            'RED and USE',
          ),
          ref(
            'The USE method (Brendan Gregg)',
            'https://www.brendangregg.com/usemethod.html',
            'RED and USE',
          ),
          ref(
            'OpenTelemetry: Traces',
            'https://opentelemetry.io/docs/concepts/signals/traces/',
            'Distributed tracing',
          ),
          ref(
            'Google SRE book: Monitoring distributed systems',
            'https://sre.google/sre-book/monitoring-distributed-systems/',
            'What to alert on',
          ),
          ref(
            'Google SRE workbook: Alerting on SLOs',
            'https://sre.google/workbook/alerting-on-slos/',
            'What to alert on',
          ),
        ],
      },
      {
        id: 'high-availability',
        title: 'High availability: redundancy and failover',
        depth: 'must',
        why: 'Availability targets are met by removing single points of failure.',
        learn: [
          'Finding single points of failure',
          'Redundancy at every tier',
          'Active-active vs active-passive',
          'Health checks, heartbeats and automatic failover',
          'Multi-AZ deployment',
        ],
        howDeep: 'Deep. Walk a diagram and point out every single point of failure.',
        example:
          'ECS tasks spread across three availability zones, RDS Multi-AZ with automatic failover (about a minute), ElastiCache with a replica in another zone. The NestJS app reconnects to the new primary through the same endpoint.',
        dependsOn: ['load-balancing', 'replication'],
        references: [
          primer('Availability patterns', 'availability-patterns'),
          ref(
            'AWS Well-Architected: Reliability pillar',
            'https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html',
          ),
          primer('Fail-over', 'fail-over', 'Active-active vs active-passive'),
          ref(
            "AWS Builders' Library: Static stability using Availability Zones",
            'https://aws.amazon.com/builders-library/static-stability-using-availability-zones/',
            'Multi-AZ',
          ),
          ref(
            'Amazon RDS: Multi-AZ deployments',
            'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html',
            'Multi-AZ',
          ),
        ],
      },
      {
        id: 'graceful-degradation',
        title: 'Graceful degradation and fallbacks',
        depth: 'must',
        why: 'A system that does less when something fails beats one that does nothing.',
        learn: [
          'Classifying features as critical and non-critical',
          'Fallbacks: cached data, defaults, hiding features',
          'Feature flags as kill switches',
          'Load shedding',
        ],
        howDeep: 'Deep. For each dependency, say what the user sees when it is down.',
        example:
          'If the recommendation service is down, the Angular product page hides the "You may also like" section instead of showing an error. If Redis is down, the API reads from PostgreSQL with a concurrency limit so it does not overload the database.',
        dependsOn: ['resilience-patterns'],
        references: [
          ref(
            'AWS Well-Architected: Implement graceful degradation',
            'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_graceful_degradation.html',
            'Critical vs non-critical features',
          ),
          ref(
            "AWS Builders' Library: Avoiding fallback in distributed systems",
            'https://aws.amazon.com/builders-library/avoiding-fallback-in-distributed-systems/',
            'Fallbacks',
          ),
          ref(
            'Feature toggles (Pete Hodgson, martinfowler.com)',
            'https://martinfowler.com/articles/feature-toggles.html',
            'Feature flags as kill switches',
          ),
          ref(
            "AWS Builders' Library: Using load shedding to avoid overload",
            'https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/',
            'Load shedding',
          ),
          ref(
            'Netflix: Keeping Netflix reliable using prioritized load shedding',
            'https://netflixtechblog.com/keeping-netflix-reliable-using-prioritized-load-shedding-6cc827b02f94',
            'Load shedding',
          ),
        ],
      },
      {
        id: 'disaster-recovery',
        title: 'Disaster recovery: RTO, RPO and multi-region',
        depth: 'should',
        why: 'Availability covers small failures; disaster recovery covers losing a region or your data.',
        learn: [
          'RTO (how long until you are back) and RPO (how much data you can lose)',
          'Backups, point-in-time recovery and testing restores',
          'Strategies: backup and restore, pilot light, warm standby, active-active',
          'Multi-region data replication and its consistency cost',
        ],
        howDeep: 'Medium. Match a DR strategy to an RTO and RPO and estimate its cost.',
        example:
          'RDS point-in-time recovery gives an RPO of about 5 minutes. An Aurora Global Database replica in a second region with infrastructure ready to scale (warm standby) gives an RTO of minutes, at roughly double the database cost.',
        dependsOn: ['high-availability'],
        references: [
          ref(
            'AWS whitepaper: Disaster recovery of workloads on AWS',
            'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html',
            'RTO and RPO',
          ),
          ref(
            'PostgreSQL docs: Continuous archiving and point-in-time recovery',
            'https://www.postgresql.org/docs/current/continuous-archiving.html',
            'Backups and point-in-time recovery',
          ),
          ref(
            'GitLab: Postmortem of database outage of January 31 (why you test restores)',
            'https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/',
            'Backups and point-in-time recovery',
          ),
          ref(
            'AWS Architecture blog: DR strategies for recovery in the cloud',
            'https://aws.amazon.com/blogs/architecture/disaster-recovery-dr-architecture-on-aws-part-i-strategies-for-recovery-in-the-cloud/',
            'DR strategies',
          ),
          ref(
            'Amazon Aurora global databases',
            'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html',
            'Multi-region replication',
          ),
        ],
      },
      {
        id: 'performance-testing',
        title: 'Performance profiling and load testing',
        depth: 'should',
        why: 'Capacity numbers should come from measurements, not guesses.',
        learn: [
          'Load, stress, spike and soak tests',
          'Tools: k6, autocannon, Artillery',
          'Profiling Node.js: clinic.js, flame graphs, --inspect',
          'Finding the bottleneck before adding servers',
        ],
        howDeep: 'Medium. Run one load test against your own project.',
        example:
          'A k6 test shows the API saturating at 800 requests per second with CPU at 30%. The flame graph shows time waiting on the pg pool, so the fix is pool size and queries, not more tasks.',
        dependsOn: ['scaling-strategies'],
        study: [practice('Performance questions', 'nodejs-performance')],
        references: [
          ref(
            'Grafana k6: Load test types',
            'https://grafana.com/docs/k6/latest/testing-guides/test-types/',
            'Load, stress, spike and soak',
          ),
          ref(
            'autocannon: HTTP benchmarking for Node.js',
            'https://github.com/mcollina/autocannon',
            'Tools',
          ),
          ref('Artillery documentation', 'https://www.artillery.io/docs', 'Tools'),
          ref(
            'Node.js docs: Profiling Node.js applications',
            'https://nodejs.org/learn/getting-started/profiling',
            'Profiling Node.js',
          ),
          ref(
            'Node.js docs: Flame graphs',
            'https://nodejs.org/learn/diagnostics/flame-graphs',
            'Profiling Node.js',
          ),
          ref(
            'Flame graphs (Brendan Gregg)',
            'https://www.brendangregg.com/flamegraphs.html',
            'Profiling Node.js',
          ),
        ],
      },
      {
        id: 'chaos-engineering',
        title: 'Chaos engineering',
        depth: 'advanced',
        why: 'The only way to know your fallbacks work is to break things on purpose.',
        learn: [
          'Steady state, hypothesis, experiment, blast radius',
          'Game days',
          'AWS Fault Injection Service',
        ],
        howDeep: 'Light. Know the idea and be able to describe one experiment.',
        example:
          'In staging, stop the ElastiCache primary and check that the API stays up, latency rises within the SLO, and alerts fire.',
        dependsOn: ['graceful-degradation'],
        references: [
          ref(
            'Principles of chaos engineering',
            'https://principlesofchaos.org/',
            'Steady state and hypothesis',
          ),
          ref(
            'AWS Well-Architected: Conduct game days regularly',
            'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_testing_resiliency_game_days_resiliency.html',
            'Game days',
          ),
          ref(
            'AWS FIS: What is AWS Fault Injection Service?',
            'https://docs.aws.amazon.com/fis/latest/userguide/what-is.html',
            'AWS Fault Injection Service',
          ),
          ref('Netflix Chaos Monkey', 'https://netflix.github.io/chaosmonkey/'),
        ],
      },
    ],
    exercise: {
      title: 'Payment system at 99.99% and a failure drill',
      steps: [
        'Design a payment flow with a 99.99% availability target and an RTO and RPO.',
        'Design a product listing API for 100,000 requests a minute with Redis; handle stampedes and hot keys.',
        'For each dependency, write what happens when it fails: Redis down, PostgreSQL primary failing over, payment provider timing out.',
        'Do the availability math for the critical path.',
      ],
      lookFor: [
        'Availability math for the critical path, with each dependency named',
        'A stated user experience for each failure, not just "it retries"',
        'Timeouts and retry limits given as numbers',
        'A stampede and hot-key plan for the listing API',
      ],
    },
    readyWhen: [
      'You can find every single point of failure in a diagram.',
      'You can explain stampede, penetration and avalanche, and fix each.',
      'You can say what the user sees when each dependency fails.',
    ],
    unlocks: [
      'cs-scale-to-millions',
      'cs-rate-limiter',
      'cs-search-autocomplete',
      'cs-ticket-booking',
      'cs-web-crawler',
      'cs-collaborative-editing',
    ],
  },
  {
    id: 'microservices-architecture',
    number: 7,
    title: 'Microservices and Advanced Architecture',
    shortTitle: 'Microservices',
    icon: 'ti-hierarchy-3',
    duration: '3 weeks',
    goal: 'Split a system into services correctly and keep data consistent across them. Learn the patterns, but also when not to use them.',
    requires: ['scale-availability'],
    topics: [
      {
        id: 'microservices-why',
        title: 'Microservices: why, when and when not',
        depth: 'must',
        why: 'Splitting too early is a common and expensive mistake.',
        learn: [
          'Benefits: independent deploy, scale and ownership',
          'Costs: network calls, distributed data, operations, debugging',
          'Conway’s law and team topology',
          'Signs you are ready to split',
        ],
        howDeep: 'Deep. Make the case both ways.',
        example:
          'A five-person team with one NestJS monolith deploying daily should not split. Ten teams blocking each other on releases, with payments needing different scaling and compliance, is a good reason to extract services.',
        dependsOn: ['architecture-styles'],
        study: [practice('Microservices questions', 'nodejs-microservices')],
        references: [
          ref(
            'microservices.io: Microservice architecture pattern',
            'https://microservices.io/patterns/microservices.html',
            'Benefits',
          ),
          ref(
            'Microservice trade-offs (Martin Fowler)',
            'https://martinfowler.com/articles/microservice-trade-offs.html',
            'Costs',
          ),
          ref(
            "Conway's law (Martin Fowler)",
            'https://martinfowler.com/bliki/ConwaysLaw.html',
            "Conway's law",
          ),
          ref(
            'Team Topologies: Key concepts',
            'https://teamtopologies.com/key-concepts',
            "Conway's law",
          ),
          ref(
            'Microservice prerequisites (Martin Fowler)',
            'https://martinfowler.com/bliki/MicroservicePrerequisites.html',
            'Signs you are ready',
          ),
        ],
      },
      {
        id: 'service-boundaries',
        title: 'Service boundaries and database per service',
        depth: 'must',
        why: 'Wrong boundaries create a distributed monolith: all the cost, none of the benefit.',
        learn: [
          'Drawing boundaries around bounded contexts and business capabilities',
          'Database per service and data ownership',
          'Why a shared database couples services',
          'Getting data you do not own: API calls, events, replicated read models',
        ],
        howDeep: 'Deep.',
        example:
          'Order Service needs a product name for the order history page. Instead of querying the Catalog database, it stores the name and price on the order when it is placed, and listens to ProductUpdated events if it needs current data.',
        dependsOn: ['microservices-why', 'ddd'],
        references: [
          ref(
            'Microsoft: Identify microservice boundaries',
            'https://learn.microsoft.com/en-us/azure/architecture/microservices/model/microservice-boundaries',
            'Drawing boundaries',
          ),
          ref(
            'microservices.io: Decompose by business capability',
            'https://microservices.io/patterns/decomposition/decompose-by-business-capability.html',
            'Drawing boundaries',
          ),
          ref(
            'microservices.io: Database per service',
            'https://microservices.io/patterns/data/database-per-service.html',
            'Database per service',
          ),
          ref(
            'microservices.io: Shared database',
            'https://microservices.io/patterns/data/shared-database.html',
            'Shared database coupling',
          ),
          ref(
            'Microsoft: Data considerations for microservices',
            'https://learn.microsoft.com/en-us/azure/architecture/microservices/design/data-considerations',
            'Getting data you do not own',
          ),
          ref(
            'microservices.io: API composition',
            'https://microservices.io/patterns/data/api-composition.html',
            'Getting data you do not own',
          ),
        ],
      },
      {
        id: 'protocol-selection',
        title: 'Choosing protocols: REST, GraphQL, gRPC, WebSockets, SSE and messaging',
        depth: 'must',
        why: '"When would you choose gRPC over REST, or Kafka over HTTP?" is a standard senior question.',
        learn: [
          'REST: public APIs and CRUD, cacheable, universally supported',
          'GraphQL: client-driven fetching for varied UIs; watch for N+1 and caching',
          'RPC vs REST as a design choice: RPC exposes actions and couples client to server; REST exposes resources and suits public, cacheable APIs',
          'gRPC: fast typed service-to-service calls with streaming; browsers need gRPC-Web or Connect through a proxy',
          'WebSockets and SSE: real-time to clients',
          'AMQP (RabbitMQ), Kafka, SQS: asynchronous messaging',
          'MQTT: only for IoT and constrained devices',
        ],
        howDeep:
          'Deep. For each, name a case where it is the right choice and a case where it is wrong.',
        example:
          'Angular talks to a BFF over REST. Internal NestJS services call each other with gRPC (@nestjs/microservices). Order events go through Kafka or SNS+SQS so new consumers can subscribe without changing the Order Service.',
        dependsOn: ['rest-api-design', 'realtime-communication', 'sync-vs-async'],
        references: [
          ref('GraphQL: Learn', 'https://graphql.org/learn/', 'GraphQL'),
          ref(
            'DataLoader: batching to fix N+1 in GraphQL',
            'https://github.com/graphql/dataloader',
            'GraphQL',
          ),
          primer('Remote procedure call (RPC)', 'remote-procedure-call-rpc', 'RPC vs REST'),
          ref(
            'Google Cloud: REST vs RPC, what problems are you trying to solve?',
            'https://cloud.google.com/blog/products/application-development/rest-vs-rpc-what-problems-are-you-trying-to-solve-with-your-apis',
            'RPC vs REST',
          ),
          ref('gRPC: Core concepts', 'https://grpc.io/docs/what-is-grpc/core-concepts/', 'gRPC'),
          ref(
            'Connect: gRPC-compatible APIs that work in browsers',
            'https://connectrpc.com/docs/introduction',
            'gRPC',
          ),
          ref(
            'RabbitMQ: AMQP 0-9-1 model explained',
            'https://www.rabbitmq.com/tutorials/amqp-concepts',
            'AMQP',
          ),
          ref('MQTT: The standard for IoT messaging', 'https://mqtt.org/', 'MQTT'),
        ],
      },
      {
        id: 'api-gateway-bff',
        title: 'API gateway, BFF and service discovery',
        depth: 'must',
        why: 'Clients should not know your internal service layout.',
        learn: [
          'API gateway: routing, authentication, rate limiting, request shaping',
          'BFF: an API tailored to one client (web, mobile)',
          'Aggregating several service calls into one response',
          'Avoiding a gateway that holds business logic',
          'Service discovery: DNS-based (Kubernetes services, ECS Service Connect, AWS Cloud Map)',
          'Sidecars and service mesh: mTLS, retries and traffic shifting outside your code (overview)',
        ],
        howDeep: 'Medium.',
        example:
          'The Angular dashboard needs user, orders and recommendations in one call. A NestJS BFF calls three services in parallel and returns one shaped response, with a timeout per call so a slow recommendation does not delay the page.',
        dependsOn: ['service-boundaries', 'protocol-selection', 'load-balancing'],
        references: [
          ref(
            'microservices.io: API gateway and BFF',
            'https://microservices.io/patterns/apigateway.html',
            'API gateway',
          ),
          ref(
            'Backends for frontends (Sam Newman)',
            'https://samnewman.io/patterns/architectural/bff/',
            'BFF',
          ),
          ref(
            'Azure patterns: Gateway aggregation',
            'https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-aggregation',
            'Aggregating calls',
          ),
          ref(
            'Kubernetes: DNS for services and pods',
            'https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/',
            'Service discovery',
          ),
          ref(
            'Amazon ECS: Service Connect',
            'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html',
            'Service discovery',
          ),
          ref(
            'Istio: What is a service mesh?',
            'https://istio.io/latest/about/service-mesh/',
            'Service mesh',
          ),
        ],
      },
      {
        id: 'message-brokers',
        title: 'Choosing a message broker: Kafka, RabbitMQ, SQS/SNS, Redis Streams',
        depth: 'must',
        why: 'The right broker depends on ordering, replay, throughput and how much you want to operate.',
        learn: [
          'Queue vs topic vs log, and what replay makes possible',
          'Consumer groups and partitions',
          'Ordering guarantees: Kafka partitions, SQS FIFO message groups',
          'Throughput, retention and operational cost of each',
          'When to choose each: SQS/SNS for simple AWS work queues and fan-out, RabbitMQ for routing, Kafka for high-throughput streams and replay, Redis Streams for lightweight use',
        ],
        howDeep:
          'Medium to deep. Know one well (SQS or Kafka) and the others well enough to compare.',
        example:
          'OrderPlaced is published to SNS and fanned out to SQS queues for Inventory, Notifications and Analytics. Each queue has a DLQ after 5 failed attempts, with a CloudWatch alarm on DLQ depth.',
        dependsOn: ['message-queue-fundamentals', 'delivery-semantics'],
        references: [
          ref(
            'Apache Kafka: Introduction',
            'https://kafka.apache.org/intro/',
            'Consumer groups and partitions',
          ),
          ref(
            'Confluent: Kafka consumers (free course)',
            'https://developer.confluent.io/courses/apache-kafka/consumers/',
            'Consumer groups and partitions',
          ),
          ref(
            'AWS: RabbitMQ vs Kafka',
            'https://aws.amazon.com/compare/the-difference-between-rabbitmq-and-kafka/',
            'When to choose each',
          ),
          ref(
            'AWS decision guide: SQS, SNS or EventBridge?',
            'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/sns-or-sqs-or-eventbridge.html',
            'When to choose each',
          ),
          ref(
            'RabbitMQ tutorial: Routing (JavaScript)',
            'https://www.rabbitmq.com/tutorials/tutorial-four-javascript',
            'Routing with RabbitMQ',
          ),
          ref('KafkaJS documentation', 'https://kafka.js.org/', 'Kafka from Node.js'),
        ],
      },
      {
        id: 'event-driven',
        title: 'Event-driven architecture',
        depth: 'must',
        why: 'Events decouple services but make flows harder to see and debug.',
        learn: [
          'Events vs commands',
          'Choreography vs orchestration',
          'Event schema design and versioning',
          'Duplicate and out-of-order events',
        ],
        howDeep: 'Deep.',
        example:
          'OrderPlaced (event, past tense) lets any service react. ReserveStock (command) is sent to Inventory specifically. Adding a loyalty-points feature means adding a new subscriber without touching the Order Service.',
        dependsOn: ['message-brokers'],
        references: [
          ref(
            'What do you mean by "event-driven"? (Martin Fowler)',
            'https://martinfowler.com/articles/201701-event-driven.html',
          ),
          ref(
            'Serverless Land: Event-driven architecture',
            'https://serverlessland.com/event-driven-architecture/intro',
          ),
          ref(
            'Serverless Land: Choreography and orchestration',
            'https://serverlessland.com/event-driven-architecture/choreography-and-orchestration',
            'Choreography vs orchestration',
          ),
          ref(
            'CloudEvents specification',
            'https://cloudevents.io/',
            'Event schema and versioning',
          ),
          ref(
            'Confluent: Schema evolution and compatibility',
            'https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html',
            'Event schema and versioning',
          ),
          ref(
            'microservices.io: Idempotent consumer',
            'https://microservices.io/patterns/communication-style/idempotent-consumer.html',
            'Duplicate and out-of-order events',
          ),
        ],
      },
      {
        id: 'saga-outbox',
        title: 'Distributed transactions: Saga and Outbox',
        depth: 'must',
        why: 'Without a database transaction across services, you need another way to stay consistent.',
        learn: [
          'Why two-phase commit is avoided in microservices',
          'Saga: a sequence of local transactions with compensating actions',
          'Orchestrated vs choreographed sagas',
          'Transactional outbox: write the event in the same transaction as the data',
          'Inbox / deduplication on the consumer side',
        ],
        howDeep: 'Deep. Walk through a failure in the middle of a saga.',
        example:
          'Checkout saga: create order (pending) → reserve stock → charge payment → confirm order. If payment fails, compensate by releasing stock and cancelling the order. Order Service writes the order and an outbox row in one PostgreSQL transaction; a relay publishes outbox rows to SNS.',
        dependsOn: ['event-driven', 'transactions-isolation'],
        study: [design('Payment system', 'payment-system')],
        references: [
          ref(
            'Patterns of distributed systems: Two-phase commit',
            'https://martinfowler.com/articles/patterns-of-distributed-systems/two-phase-commit.html',
            'Why 2PC is avoided',
          ),
          ref('microservices.io: Saga', 'https://microservices.io/patterns/data/saga.html', 'Saga'),
          ref(
            'Azure patterns: Saga distributed transactions',
            'https://learn.microsoft.com/en-us/azure/architecture/patterns/saga',
            'Saga',
          ),
          ref(
            'Distributed sagas (Caitie McCaffrey, talk)',
            'https://www.youtube.com/watch?v=0UTOLRTwOX0',
            'Saga',
          ),
          ref(
            'microservices.io: Transactional outbox',
            'https://microservices.io/patterns/data/transactional-outbox.html',
            'Transactional outbox',
          ),
          ref(
            'Debezium: Outbox event router',
            'https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html',
            'Transactional outbox',
          ),
          ref(
            'microservices.io: Idempotent consumer',
            'https://microservices.io/patterns/communication-style/idempotent-consumer.html',
            'Inbox and deduplication',
          ),
        ],
      },
      {
        id: 'cdc-data-pipelines',
        title: 'OLTP vs OLAP, change data capture and data pipelines',
        depth: 'should',
        why: 'Running reports and analytics on the production database is a common cause of outages.',
        learn: [
          'OLTP (many small transactions) vs OLAP (large scans and aggregates)',
          'Why analytics belongs in a separate store (Redshift, BigQuery, ClickHouse, Athena on S3)',
          'Change data capture from the database log (Debezium, AWS DMS, DynamoDB Streams)',
          'Batch vs stream processing',
          'CDC as another way to publish outbox events',
        ],
        howDeep: 'Light to medium. Know why the split exists and how data moves across it.',
        example:
          'The admin dashboard runs "revenue by category this year" on the orders table and slows down checkout. Stream changes with AWS DMS into S3 or Redshift and run the report there; a few minutes of delay is fine for reporting.',
        dependsOn: ['saga-outbox', 'replication'],
        references: [
          ref(
            'AWS: OLAP vs OLTP',
            'https://aws.amazon.com/compare/the-difference-between-olap-and-oltp/',
            'OLTP vs OLAP',
          ),
          ref(
            'ClickHouse: What is OLAP?',
            'https://clickhouse.com/resources/engineering/what-is-olap',
            'Analytics stores',
          ),
          ref(
            'Debezium: Architecture',
            'https://debezium.io/documentation/reference/stable/architecture.html',
            'Change data capture',
          ),
          ref(
            'DynamoDB Streams',
            'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html',
            'Change data capture',
          ),
          ref(
            "Shopify: Capturing every change from Shopify's sharded monolith",
            'https://shopify.engineering/capturing-every-change-shopify-sharded-monolith',
            'Change data capture',
          ),
          ref(
            'Turning the database inside-out (Martin Kleppmann)',
            'https://martin.kleppmann.com/2015/03/04/turning-the-database-inside-out.html',
            'Batch vs stream',
          ),
        ],
      },
      {
        id: 'batch-stream-processing',
        title: 'Batch and stream processing: MapReduce, scatter-gather and windowing',
        depth: 'should',
        why: 'Rankings, trends, reports and search indexes are computed from large data sets, not inside a request.',
        learn: [
          'MapReduce: map, shuffle by key, reduce, and why the idea outlived Hadoop (Spark, EMR, Glue)',
          'Scatter-gather: send a query to many shards in parallel and merge the answers; the slowest shard sets the latency',
          'Batch (bounded data, run on a schedule) vs stream (unbounded data, processed continuously)',
          'Windows in stream processing: tumbling, sliding and session; event time vs processing time; late events',
          'Stream processors: Kafka Streams, Apache Flink, Kinesis Data Analytics, and when a simple consumer is enough',
          'Lambda vs Kappa architecture, at a high level',
        ],
        howDeep:
          'Light to medium. Explain how a nightly batch job and a streaming job would each compute the same metric, and what each costs in freshness and complexity.',
        example:
          '"Top products per category in the last hour": order events go from Kafka into a Flink job with a one-hour sliding window that writes results to a Redis sorted set per category. A nightly Spark job on S3 recomputes exact daily rankings and corrects any drift.',
        dependsOn: ['cdc-data-pipelines', 'message-brokers'],
        references: [
          ref(
            'MapReduce paper (Google, 2004)',
            'https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/',
            'MapReduce',
          ),
          ref(
            'The tail at scale (Google, paper)',
            'https://research.google/pubs/the-tail-at-scale/',
            'Scatter-gather',
          ),
          ref(
            'Streaming 101: the world beyond batch (Tyler Akidau)',
            'https://www.oreilly.com/radar/the-world-beyond-batch-streaming-101/',
            'Batch vs stream',
          ),
          ref(
            'Streaming 102 (Tyler Akidau)',
            'https://www.oreilly.com/radar/the-world-beyond-batch-streaming-102/',
            'Windows and event time',
          ),
          ref(
            'Apache Flink docs: Windows',
            'https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/',
            'Windows and event time',
          ),
          ref(
            'Questioning the Lambda architecture (Jay Kreps)',
            'https://www.oreilly.com/radar/questioning-the-lambda-architecture/',
            'Lambda vs Kappa',
          ),
        ],
      },
      {
        id: 'cqrs-event-sourcing',
        title: 'CQRS and Event Sourcing',
        depth: 'advanced',
        why: 'Powerful for audit-heavy and read-heavy domains, and overkill for most others.',
        learn: [
          'CQRS: separate write and read models',
          'Projections and eventually consistent read models',
          'Event sourcing: storing events instead of current state',
          'Snapshots, replay and schema evolution',
          'When not to use them',
        ],
        howDeep: 'Medium for CQRS, light for event sourcing.',
        example:
          'Orders are written to PostgreSQL, and an OrderPlaced consumer builds a denormalized MongoDB view for the admin search page. That is CQRS without event sourcing, and is the most common practical use.',
        dependsOn: ['event-driven', 'consistency-models'],
        references: [
          ref('CQRS (Martin Fowler)', 'https://martinfowler.com/bliki/CQRS.html', 'CQRS'),
          ref(
            'Azure patterns: CQRS',
            'https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs',
            'CQRS',
          ),
          ref(
            'Event sourcing (Martin Fowler)',
            'https://martinfowler.com/eaaDev/EventSourcing.html',
            'Event sourcing',
          ),
          ref(
            'Azure patterns: Event sourcing',
            'https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing',
            'Event sourcing',
          ),
          ref(
            'NestJS docs: CQRS',
            'https://docs.nestjs.com/recipes/cqrs',
            'Projections and read models',
          ),
          ref(
            'When not to use event sourcing (Oskar Dudycz)',
            'https://event-driven.io/en/when_not_to_use_event_sourcing/',
            'When not to use them',
          ),
        ],
      },
      {
        id: 'strangler-migration',
        title: 'Migration patterns: Strangler Fig',
        depth: 'should',
        why: 'Real work is usually migrating an existing system, not designing a new one.',
        learn: [
          'Strangler Fig: route traffic piece by piece to new services',
          'Anti-corruption layer',
          'Running old and new in parallel and comparing results',
        ],
        howDeep: 'Medium. Be ready to describe a migration plan in steps.',
        example:
          'An Express monolith is migrated by putting an ALB with path-based rules in front: /api/payments/* goes to the new NestJS payments service, everything else still hits the monolith, until it can be removed.',
        dependsOn: ['service-boundaries'],
        references: [
          ref(
            'StranglerFigApplication (Martin Fowler)',
            'https://martinfowler.com/bliki/StranglerFigApplication.html',
            'Strangler Fig',
          ),
          ref(
            'Azure patterns: Strangler Fig',
            'https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig',
            'Strangler Fig',
          ),
          ref(
            'Azure patterns: Anti-corruption layer',
            'https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer',
            'Anti-corruption layer',
          ),
          ref(
            'GitHub: Move fast and fix things (Scientist)',
            'https://github.blog/engineering/engineering-principles/move-fast-and-fix-things/',
            'Running old and new in parallel',
          ),
          ref(
            'Patterns of legacy displacement (martinfowler.com)',
            'https://martinfowler.com/articles/patterns-legacy-displacement/',
          ),
        ],
      },
      {
        id: 'multi-tenancy',
        title: 'Multi-tenancy',
        depth: 'should',
        why: 'Most B2B products are multi-tenant, and isolation mistakes leak one customer’s data to another.',
        learn: [
          'Models: shared tables with a tenant id, schema per tenant, database per tenant',
          'Enforcing isolation: row-level security, tenant-scoped repositories',
          'Noisy neighbours and per-tenant rate limits',
          'Per-tenant configuration, migrations and backups',
        ],
        howDeep: 'Medium if you work on SaaS, light otherwise.',
        example:
          'A NestJS SaaS app keeps all tenants in shared PostgreSQL tables with a tenant_id column. One forgotten WHERE clause would expose another tenant’s rows, so row-level security policies enforce the filter in the database, with the tenant id set per request from the token.',
        dependsOn: ['authorization', 'partitioning-sharding'],
        references: [
          ref(
            'AWS SaaS architecture fundamentals: Tenant isolation',
            'https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/tenant-isolation.html',
            'Tenancy models',
          ),
          ref(
            'Microsoft: Multitenant storage and data approaches',
            'https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/storage-data',
            'Tenancy models',
          ),
          ref(
            'AWS Database blog: Multi-tenant data isolation with PostgreSQL row-level security',
            'https://aws.amazon.com/blogs/database/multi-tenant-data-isolation-with-postgresql-row-level-security/',
            'Enforcing isolation',
          ),
          ref(
            'Microsoft: Noisy neighbor antipattern',
            'https://learn.microsoft.com/en-us/azure/architecture/antipatterns/noisy-neighbor/noisy-neighbor',
            'Noisy neighbours',
          ),
        ],
      },
      {
        id: 'microservices-challenges',
        title: 'Microservices failure modes and compatibility',
        depth: 'should',
        why: 'Interviewers probe what goes wrong after the split.',
        learn: [
          'Cascading failures and dependency chains',
          'Backward-compatible API and event changes',
          'Contract testing (Pact)',
          'Debugging across services with traces and correlation IDs',
          'Deployment ordering and version skew',
        ],
        howDeep: 'Medium to deep.',
        example:
          'Renaming a field in an event breaks consumers deployed by other teams. Add the new field alongside the old one, migrate consumers, then remove the old field: expand, migrate, contract.',
        dependsOn: ['event-driven', 'resilience-patterns'],
        references: [
          ref(
            'Google SRE book: Addressing cascading failures',
            'https://sre.google/sre-book/addressing-cascading-failures/',
            'Cascading failures',
          ),
          ref(
            'ParallelChange (expand and contract, Martin Fowler)',
            'https://martinfowler.com/bliki/ParallelChange.html',
            'Backward-compatible changes',
          ),
          ref(
            'TolerantReader (Martin Fowler)',
            'https://martinfowler.com/bliki/TolerantReader.html',
            'Backward-compatible changes',
          ),
          ref('Pact documentation', 'https://docs.pact.io/', 'Contract testing'),
          ref(
            'OpenTelemetry: Context propagation',
            'https://opentelemetry.io/docs/concepts/context-propagation/',
            'Debugging across services',
          ),
        ],
      },
      {
        id: 'testing-distributed-systems',
        title: 'Testing strategy for backend and distributed systems',
        depth: 'should',
        isNew: true,
        why: 'Mocks pass while real databases, brokers and other services fail; a senior engineer chooses which tests catch which bugs.',
        learn: [
          'The test pyramid: unit, integration, contract and end-to-end tests, and what each one catches',
          'Integration tests against real PostgreSQL, Redis and Kafka in containers (Testcontainers) instead of mocks',
          'Consumer-driven contract tests between services as a cheaper alternative to shared end-to-end environments',
          'Testing failure paths: timeouts, retries, duplicate messages and idempotency',
          'Fault injection with a proxy (Toxiproxy) to simulate latency and dropped connections',
          'Keeping tests fast and isolated: per-test data, parallel runs, no shared state',
        ],
        howDeep:
          'Medium. You should be able to say which tests you would write for a checkout service that calls a payment provider and publishes events, and why.',
        example:
          'An order service passes every unit test with a mocked repository, but fails in staging because a unique index rejects a duplicate SQS delivery with an unhandled error. A Jest + Testcontainers test that starts PostgreSQL, delivers the same message twice and asserts that one order exists would have caught it in CI.',
        dependsOn: ['microservices-challenges', 'delivery-semantics', 'idempotency'],
        references: [
          ref(
            'The practical test pyramid (Ham Vocke, martinfowler.com)',
            'https://martinfowler.com/articles/practical-test-pyramid.html',
            'Test pyramid',
          ),
          ref(
            'Testing strategies in a microservice architecture (Toby Clemson)',
            'https://martinfowler.com/articles/microservice-testing/',
            'Test pyramid',
          ),
          ref(
            'Testcontainers for Node.js',
            'https://node.testcontainers.org/',
            'Integration tests with real dependencies',
          ),
          ref(
            'Node.js testing best practices (Yoni Goldberg, GitHub)',
            'https://github.com/goldbergyoni/nodejs-testing-best-practices',
            'Integration tests with real dependencies',
          ),
          ref(
            'Consumer-driven contracts (Ian Robinson, martinfowler.com)',
            'https://martinfowler.com/articles/consumerDrivenContracts.html',
            'Contract testing',
          ),
          ref('Pact documentation', 'https://docs.pact.io/', 'Contract testing'),
          ref(
            'Toxiproxy: simulate network failures in tests (Shopify)',
            'https://github.com/Shopify/toxiproxy',
            'Testing failures, retries and idempotency',
          ),
          ref('NestJS docs: Testing', 'https://docs.nestjs.com/fundamentals/testing'),
        ],
      },
    ],
    exercise: {
      title: 'E-commerce as services',
      steps: [
        'Split the Phase 5 design into User, Product, Order, Payment, Inventory and Notification services.',
        'Choose the protocol for every arrow on the diagram and justify it.',
        'Design the checkout saga with compensations and an outbox.',
        'Describe what happens when Payment is down, when an event is delivered twice, and when Inventory is slow.',
      ],
      lookFor: [
        'Each service owns its data; no shared tables',
        'A protocol for every arrow, with a one-line reason',
        'A compensation for every saga step that can fail',
        'Consumers that are safe against duplicate and out-of-order events',
      ],
    },
    readyWhen: [
      'You can explain when not to use microservices.',
      'You can choose between REST, gRPC and a message broker for each interaction.',
      'You can walk through a saga failure with compensations.',
    ],
    unlocks: ['cs-ecommerce', 'cs-payment', 'cs-notifications', 'cs-chat', 'cs-top-k'],
  },
  {
    id: 'production-cloud',
    number: 8,
    title: 'Production, Cloud and Infrastructure',
    shortTitle: 'Production',
    icon: 'ti-cloud',
    duration: '3 weeks',
    goal: 'Know how a design actually runs: where it is deployed, how it is secured, how it is released and how you find out it is broken.',
    requires: ['microservices-architecture'],
    topics: [
      {
        id: 'containers',
        title: 'Docker and containers',
        depth: 'must',
        why: 'Containers are the unit of deployment for almost every modern backend.',
        learn: [
          'Images, layers and caching',
          'Multi-stage builds',
          'Container networking and environment configuration',
          'Running as non-root, small base images',
        ],
        howDeep: 'Medium. Write a production Dockerfile for a NestJS app.',
        example:
          'A multi-stage Dockerfile: install and build in node:22, copy dist and production node_modules into a slim image, run as the node user. The Angular app is built once and served from S3 + CloudFront, not from a container.',
        dependsOn: ['backend-architecture'],
        references: [
          ref(
            'Docker docs: What is a container?',
            'https://docs.docker.com/learn/content/what-is-a-container/',
          ),
          ref(
            'Docker docs: Build cache',
            'https://docs.docker.com/build/cache/',
            'Images, layers and caching',
          ),
          ref(
            'Docker docs: Multi-stage builds',
            'https://docs.docker.com/build/building/multi-stage/',
            'Multi-stage builds',
          ),
          ref(
            'Docker docs: Networking overview',
            'https://docs.docker.com/engine/network/',
            'Networking and configuration',
          ),
          ref(
            'Docker docs: Building best practices',
            'https://docs.docker.com/build/building/best-practices/',
            'Non-root and small images',
          ),
          ref(
            'Node.js Docker best practices (official docker-node)',
            'https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md',
            'Non-root and small images',
          ),
          ref(
            'Snyk: 10 best practices to containerize Node.js apps',
            'https://snyk.io/blog/10-best-practices-to-containerize-nodejs-web-applications-with-docker/',
            'Non-root and small images',
          ),
        ],
      },
      {
        id: 'aws-compute',
        title: 'Choosing compute: EC2, ECS, EKS and Lambda',
        depth: 'should',
        why: 'Where the code runs decides scaling behaviour, cold starts, cost and how you deploy.',
        learn: [
          'EC2: full control, and you manage the servers',
          'ECS on Fargate: containers without servers; a good default for APIs',
          'EKS: Kubernetes, when you need its ecosystem',
          'Lambda: event-driven and spiky work; cold starts, the 15-minute limit, connection limits',
          'Cost model of each: always-on vs per-request',
        ],
        howDeep: 'Medium. Choose one for a workload and defend it.',
        example:
          'Steady API traffic runs well on ECS Fargate. Spiky, short tasks such as image resizing on S3 upload fit Lambda. A key-value lookup at very high scale with simple access patterns fits DynamoDB.',
        dependsOn: ['containers', 'scaling-strategies'],
        references: [
          ref(
            'AWS decision guide: Choosing an AWS compute service',
            'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-compute-service.html',
          ),
          ref(
            'AWS decision guide: Choosing an AWS container service',
            'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html',
            'ECS and EKS',
          ),
          ref(
            'Amazon ECS: AWS Fargate',
            'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html',
            'ECS on Fargate',
          ),
          ref(
            'AWS Lambda: Quotas',
            'https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html',
            'Lambda limits and cold starts',
          ),
          ref(
            'AWS Compute blog: Understanding and remediating cold starts',
            'https://aws.amazon.com/blogs/compute/understanding-and-remediating-cold-starts-an-aws-lambda-perspective/',
            'Lambda limits and cold starts',
          ),
          ref('AWS Lambda pricing', 'https://aws.amazon.com/lambda/pricing/', 'Cost model'),
          ref('AWS Fargate pricing', 'https://aws.amazon.com/fargate/pricing/', 'Cost model'),
        ],
      },
      {
        id: 'aws-managed-services',
        title: 'AWS managed services map and cost',
        depth: 'should',
        why: 'Every box in a design should map to a real service, and to a line on the bill.',
        learn: [
          'Storage: S3 (storage classes and lifecycle rules), EBS',
          'Databases: RDS / Aurora, DynamoDB',
          'Caching: ElastiCache',
          'Messaging: SQS, SNS, EventBridge',
          'Edge and load balancing: CloudFront, Route 53, ALB, NLB',
          'Main cost drivers: compute, data transfer, NAT gateway, managed databases',
        ],
        howDeep:
          'Light to medium. Purpose and main limits of each; mention cost when you compare options.',
        example:
          'Lambdas in a VPC pulling large files from S3 through a NAT gateway pay data processing on every byte. A VPC gateway endpoint for S3 removes that cost.',
        dependsOn: ['building-blocks'],
        study: [practice('AWS and cloud questions', 'nodejs-aws-cloud')],
        references: [
          ref('Amazon S3 storage classes', 'https://aws.amazon.com/s3/storage-classes/', 'Storage'),
          ref(
            'Amazon S3: Managing the lifecycle of objects',
            'https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html',
            'Storage',
          ),
          ref(
            'AWS: Choosing an AWS database service',
            'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html',
            'Databases',
          ),
          ref(
            'Amazon ElastiCache: What is ElastiCache?',
            'https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html',
            'Caching',
          ),
          ref(
            'AWS decision guide: SQS, SNS or EventBridge?',
            'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/sns-or-sqs-or-eventbridge.html',
            'Messaging',
          ),
          ref(
            'AWS Architecture blog: Data transfer costs for common architectures',
            'https://aws.amazon.com/blogs/architecture/overview-of-data-transfer-costs-for-common-architectures/',
            'Cost drivers',
          ),
          ref(
            'AWS Well-Architected: Cost optimization pillar',
            'https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html',
            'Cost drivers',
          ),
        ],
      },
      {
        id: 'aws-networking',
        title: 'VPC networking',
        depth: 'should',
        why: 'Network layout is a security and availability decision.',
        learn: [
          'VPC, public and private subnets across availability zones',
          'Internet gateway and NAT gateway',
          'Security groups vs network ACLs',
          'VPC endpoints for S3 and other AWS services',
        ],
        howDeep: 'Medium. Draw a standard three-tier VPC from memory.',
        example:
          'ALB in public subnets, NestJS tasks in private subnets with outbound access through a NAT gateway, RDS and ElastiCache in isolated subnets that only accept traffic from the app security group.',
        dependsOn: ['ip-tcp-udp', 'aws-managed-services'],
        references: [
          ref(
            'Amazon VPC: How Amazon VPC works',
            'https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html',
          ),
          ref(
            'Amazon VPC: Internet gateways',
            'https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html',
            'Internet and NAT gateways',
          ),
          ref(
            'Amazon VPC: NAT gateways',
            'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html',
            'Internet and NAT gateways',
          ),
          ref(
            'Amazon VPC: Security groups',
            'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html',
            'Security groups vs NACLs',
          ),
          ref(
            'Amazon VPC: Network ACLs',
            'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html',
            'Security groups vs NACLs',
          ),
          ref(
            'AWS PrivateLink: Gateway endpoints for S3 and DynamoDB',
            'https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html',
            'VPC endpoints',
          ),
        ],
      },
      {
        id: 'kubernetes',
        title: 'Kubernetes fundamentals',
        depth: 'should',
        why: 'Many companies run on Kubernetes, and its concepts appear in interviews even if you use ECS.',
        learn: [
          'Pods, deployments, services, ingress',
          'ConfigMaps and secrets',
          'Liveness and readiness probes',
          'Horizontal Pod Autoscaler',
          'Resource requests and limits',
        ],
        howDeep: 'Light to medium unless your target company uses it.',
        example:
          'A NestJS pod with no memory limit leaks and takes down its node. With requests and limits set, Kubernetes restarts only that pod, and the Horizontal Pod Autoscaler adds replicas when CPU stays above 70%.',
        dependsOn: ['containers'],
        references: [
          ref(
            'Kubernetes basics tutorial',
            'https://kubernetes.io/docs/tutorials/kubernetes-basics/',
          ),
          ref(
            'Kubernetes: Deployments',
            'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/',
            'Pods, deployments, services, ingress',
          ),
          ref(
            'Kubernetes: Service',
            'https://kubernetes.io/docs/concepts/services-networking/service/',
            'Pods, deployments, services, ingress',
          ),
          ref(
            'Kubernetes: Ingress',
            'https://kubernetes.io/docs/concepts/services-networking/ingress/',
            'Pods, deployments, services, ingress',
          ),
          ref(
            'Kubernetes: ConfigMaps',
            'https://kubernetes.io/docs/concepts/configuration/configmap/',
            'ConfigMaps and secrets',
          ),
          ref(
            'Kubernetes: Secrets',
            'https://kubernetes.io/docs/concepts/configuration/secret/',
            'ConfigMaps and secrets',
          ),
          ref(
            'Kubernetes: Configure liveness, readiness and startup probes',
            'https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/',
            'Probes',
          ),
          ref(
            'Kubernetes: Horizontal Pod Autoscaling',
            'https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/',
            'Horizontal Pod Autoscaler',
          ),
          ref(
            'Kubernetes: Resource management for pods and containers',
            'https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
            'Requests and limits',
          ),
        ],
      },
      {
        id: 'infrastructure-as-code',
        title: 'Infrastructure as Code',
        depth: 'should',
        why: 'Reproducible infrastructure is what makes disaster recovery and multiple environments possible.',
        learn: [
          'Declarative infrastructure and state',
          'Terraform, AWS CDK or CloudFormation',
          'Environments and modules',
          'GitOps (overview)',
        ],
        howDeep: 'Light to medium. Read and change existing IaC confidently.',
        example:
          'An AWS CDK stack in TypeScript defines the VPC, ECS service, RDS and CloudFront distribution, so staging and production are identical except for sizes.',
        dependsOn: ['aws-networking'],
        references: [
          ref(
            'InfrastructureAsCode (Martin Fowler)',
            'https://martinfowler.com/bliki/InfrastructureAsCode.html',
          ),
          ref(
            'Terraform: State',
            'https://developer.hashicorp.com/terraform/language/state',
            'Declarative infrastructure and state',
          ),
          ref(
            'Terraform: What is Terraform?',
            'https://developer.hashicorp.com/terraform/intro',
            'Terraform, CDK, CloudFormation',
          ),
          ref(
            'AWS CDK developer guide',
            'https://docs.aws.amazon.com/cdk/v2/guide/home.html',
            'Terraform, CDK, CloudFormation',
          ),
          ref(
            'Terraform: Modules',
            'https://developer.hashicorp.com/terraform/language/modules',
            'Environments and modules',
          ),
          ref('OpenGitOps: GitOps principles', 'https://opengitops.dev/', 'GitOps'),
          ref('Argo CD documentation', 'https://argo-cd.readthedocs.io/en/stable/', 'GitOps'),
        ],
      },
      {
        id: 'cicd-deployments',
        title: 'CI/CD and deployment strategies',
        depth: 'must',
        why: 'How you release decides how often you can ship and how fast you can undo a bad release.',
        learn: [
          'CI pipeline: lint, test, build, scan, publish',
          'Rolling, blue-green and canary deployments',
          'Feature flags',
          'Rollback strategies',
          'Zero-downtime database migrations (expand and contract)',
        ],
        howDeep: 'Medium to deep. Explain how you would rename a column without downtime.',
        example:
          'Renaming users.name to full_name: add full_name, write to both, backfill, switch reads, deploy, stop writing name, then drop it in a later release. Each step works with both the old and new NestJS versions running during a rolling deploy.',
        dependsOn: ['containers'],
        study: [practice('DevOps questions', 'nodejs-devops')],
        references: [
          ref(
            'Continuous integration (Martin Fowler)',
            'https://martinfowler.com/articles/continuousIntegration.html',
            'CI pipeline',
          ),
          ref(
            'GitHub Actions: Building and testing Node.js',
            'https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs',
            'CI pipeline',
          ),
          ref(
            'AWS whitepaper: Deployment strategies',
            'https://docs.aws.amazon.com/whitepapers/latest/overview-deployment-options/deployment-strategies.html',
            'Rolling, blue-green and canary',
          ),
          ref(
            'CanaryRelease (Martin Fowler)',
            'https://martinfowler.com/bliki/CanaryRelease.html',
            'Rolling, blue-green and canary',
          ),
          ref(
            'Feature toggles (Pete Hodgson, martinfowler.com)',
            'https://martinfowler.com/articles/feature-toggles.html',
            'Feature flags',
          ),
          ref(
            "AWS Builders' Library: Ensuring rollback safety during deployments",
            'https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/',
            'Rollback strategies',
          ),
          ref(
            'ParallelChange (expand and contract, Martin Fowler)',
            'https://martinfowler.com/bliki/ParallelChange.html',
            'Zero-downtime migrations',
          ),
          ref(
            'Evolutionary database design (martinfowler.com)',
            'https://martinfowler.com/articles/evodb.html',
            'Zero-downtime migrations',
          ),
        ],
      },
      {
        id: 'graceful-shutdown',
        title: 'Graceful shutdown',
        depth: 'must',
        why: 'Every deploy, scale-in and node replacement kills processes; done badly, each one drops requests and half-finished jobs.',
        learn: [
          'Signals: SIGTERM asks the process to stop, SIGKILL ends it with no cleanup',
          'Shutdown order: fail readiness, stop accepting new connections, finish in-flight requests, close the database, Redis and queue clients, exit',
          'A hard deadline: force exit before the platform sends SIGKILL',
          'Keep-alive connections: close idle sockets and send Connection: close on the last responses',
          'Background workers: stop pulling new messages and let in-flight ones finish or return to the queue',
          'Why PID 1 matters in a container: npm and shell-form CMD do not forward signals',
        ],
        howDeep:
          'Medium to deep. Write the shutdown sequence for a NestJS API and a queue worker, with timings.',
        example:
          'A NestJS app calls app.enableShutdownHooks(). On SIGTERM it flips /health/ready to 503, waits a few seconds for the ALB to stop routing, lets app.close() finish in-flight requests, closes the Prisma or TypeORM pool and the Redis client in onApplicationShutdown, then exits before the 30-second stop timeout. An SQS worker stops polling and lets the visibility timeout return unfinished messages.',
        dependsOn: ['containers', 'load-balancing'],
        study: [practice('Node.js error handling questions', 'nodejs-error-handling')],
        references: [
          ref(
            'Graceful shutdown in Kubernetes (LearnKube)',
            'https://learnkube.com/graceful-shutdown',
          ),
          ref(
            'Node.js API: Signal events',
            'https://nodejs.org/api/process.html#signal-events',
            'Signals',
          ),
          ref(
            'NestJS docs: Application shutdown hooks',
            'https://docs.nestjs.com/fundamentals/lifecycle-events#application-shutdown',
            'Shutdown order',
          ),
          ref(
            'Node.js API: server.closeIdleConnections()',
            'https://nodejs.org/api/http.html#servercloseidleconnections',
            'Keep-alive connections',
          ),
          ref(
            'Kubernetes: Pod termination',
            'https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-termination',
            'Hard deadline',
          ),
          ref(
            'Node.js Docker best practices: Handling kernel signals',
            'https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md#handling-kernel-signals',
            'PID 1 in containers',
          ),
        ],
      },
      {
        id: 'health-checks',
        title: 'Liveness vs readiness health checks',
        depth: 'must',
        why: 'A health check decides whether a process is restarted or taken out of traffic. Mixing the two turns a small blip into a full outage.',
        learn: [
          'Liveness: is the process stuck? Failing it restarts the process. Keep it shallow, with no dependency calls',
          'Readiness: can it serve traffic now? Failing it removes the instance from the load balancer without restarting it',
          'Startup probes for slow boots, so liveness does not kill an app that is still warming up',
          'Which dependencies belong in readiness: only the ones without which every request fails',
          'Thresholds, intervals and timeouts, and how they add up to detection time',
          'Cascading failure: a shared dependency in every check can fail the whole fleet at once',
        ],
        howDeep: 'Medium. Define both endpoints for a service and justify every check in them.',
        example:
          'GET /health/live returns 200 as long as the event loop responds. GET /health/ready, built with @nestjs/terminus, checks the PostgreSQL pool and returns 503 while shutting down. If Redis is only a cache, it is left out of readiness so a Redis restart degrades latency instead of removing every task from the ALB.',
        dependsOn: ['load-balancing', 'containers'],
        study: [
          concept('How load balancers work', 'how-load-balancers-work'),
          practice('DevOps questions', 'nodejs-devops'),
        ],
        references: [
          ref(
            "AWS Builders' Library: Implementing health checks",
            'https://aws.amazon.com/builders-library/implementing-health-checks/',
          ),
          ref(
            'Kubernetes: Configure liveness, readiness and startup probes',
            'https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/',
            'Liveness, readiness and startup',
          ),
          ref(
            'Kubernetes liveness and readiness probes: how to avoid shooting yourself in the foot (Colin Breck)',
            'https://blog.colinbreck.com/kubernetes-liveness-and-readiness-probes-how-to-avoid-shooting-yourself-in-the-foot/',
            'Which dependencies belong in readiness',
          ),
          ref(
            'NestJS docs: Health checks (Terminus)',
            'https://docs.nestjs.com/recipes/terminus',
            'Health endpoints in NestJS',
          ),
          ref(
            'AWS ALB: Target group health checks',
            'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html',
            'Thresholds and intervals',
          ),
        ],
      },
      {
        id: 'traffic-draining',
        title: 'Load balancer and traffic draining',
        depth: 'must',
        why: 'Removing an instance safely needs the load balancer and the process to agree on timing; otherwise clients get 502s.',
        learn: [
          'Connection draining (ALB deregistration delay): the target stops getting new requests while existing ones finish',
          'The race: the process gets SIGTERM before every load balancer node has stopped routing to it, so wait briefly before closing the server',
          'Matching timeouts: deregistration delay < app shutdown deadline < container stop timeout',
          'Keep-alive timeouts: the app idle timeout must be longer than the load balancer idle timeout, or the server closes sockets the load balancer is still using',
          'Long-lived connections (WebSockets, SSE): ask clients to reconnect elsewhere instead of waiting forever',
          'Slow start for new targets, so a cold instance is not flooded',
        ],
        howDeep: 'Medium. Draw the timeline of one ECS task being replaced, second by second.',
        example:
          'The ALB idle timeout is 60 seconds, so Node.js sets server.keepAliveTimeout to 65 seconds and headersTimeout a little higher. Deregistration delay is 20 seconds, the NestJS shutdown deadline 25 seconds and the ECS stopTimeout 30 seconds. Deploys then show no 502s.',
        dependsOn: ['graceful-shutdown', 'health-checks'],
        references: [
          ref(
            'AWS: ALB target group deregistration delay',
            'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#deregistration-delay',
            'Connection draining',
          ),
          ref(
            'Graceful shutdown in Kubernetes (LearnKube)',
            'https://learnkube.com/graceful-shutdown',
            'The SIGTERM race',
          ),
          ref(
            'AWS ALB: Connection idle timeout',
            'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html#connection-idle-timeout',
            'Keep-alive timeouts',
          ),
          ref(
            'Node.js API: server.keepAliveTimeout',
            'https://nodejs.org/api/http.html#serverkeepalivetimeout',
            'Keep-alive timeouts',
          ),
          ref(
            'AWS ALB: Slow start mode',
            'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#slow-start-mode',
            'Slow start',
          ),
        ],
      },
      {
        id: 'docker-health-stop',
        title: 'Docker health checks and stop timeout',
        depth: 'should',
        why: 'The container runtime sends the signals and enforces the deadlines; the app has to be built to receive them.',
        learn: [
          'HEALTHCHECK in a Dockerfile vs health checks in ECS task definitions, Compose and Kubernetes',
          'Exec-form CMD ["node", "dist/main.js"] so Node.js is PID 1 and gets SIGTERM; or use tini / docker run --init',
          'docker stop: SIGTERM, wait the stop timeout (10 seconds by default), then SIGKILL',
          'Setting the timeout: --stop-timeout, ECS stopTimeout, Kubernetes terminationGracePeriodSeconds',
          'Kubernetes preStop hooks to wait for endpoints to update before shutdown',
          'depends_on with condition: service_healthy in Docker Compose',
        ],
        howDeep:
          'Medium. Prove that docker stop triggers your shutdown logs instead of exiting after 10 seconds.',
        example:
          'A Dockerfile ending in CMD npm run start:prod never forwards SIGTERM to Node.js, so every deploy waits 10 seconds and kills open requests. Switching to CMD ["node", "dist/main.js"], adding a HEALTHCHECK that calls /health/live, and setting stopTimeout to 30 seconds in the ECS task definition fixes both.',
        dependsOn: ['containers', 'graceful-shutdown', 'health-checks'],
        references: [
          ref(
            'Docker: HEALTHCHECK instruction',
            'https://docs.docker.com/reference/dockerfile/#healthcheck',
            'HEALTHCHECK',
          ),
          ref(
            'tini: a tiny init for containers',
            'https://github.com/krallin/tini',
            'Exec-form CMD and PID 1',
          ),
          ref(
            'Docker CLI: docker container stop',
            'https://docs.docker.com/reference/cli/docker/container/stop/',
            'docker stop',
          ),
          ref(
            'Amazon ECS: Task definition parameters (healthCheck, stopTimeout)',
            'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html',
            'Stop timeouts',
          ),
          ref(
            'Kubernetes: Container lifecycle hooks',
            'https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/',
            'preStop hooks',
          ),
          ref(
            'Docker Compose: Control startup order',
            'https://docs.docker.com/compose/how-tos/startup-order/',
            'Compose depends_on',
          ),
        ],
      },
      {
        id: 'blue-green-deployment',
        title: 'Blue-green deployment',
        depth: 'should',
        why: 'Two full environments make release and rollback a traffic switch instead of a redeploy.',
        learn: [
          'Blue serves production, green gets the new version, then traffic switches all at once or in weighted steps',
          'Switching at the load balancer (listener or weighted target groups) vs at DNS, and why DNS caching makes DNS slow to switch back',
          'Smoke tests against green through a test listener before the switch',
          'The shared database: schema changes must work with both versions (expand and contract)',
          'Cost of running two environments, and when canary or rolling is a better fit',
          'Sessions, caches and background workers during the switch',
        ],
        howDeep: 'Medium. Compare blue-green with rolling and canary for a given service.',
        example:
          'ECS with CodeDeploy starts the green task set behind a second target group, runs smoke tests on a test listener on port 8443, then shifts the ALB listener 10% and then 100% to green. Blue stays up for 30 minutes so a rollback is one listener change.',
        dependsOn: ['cicd-deployments', 'traffic-draining'],
        study: [practice('DevOps questions', 'nodejs-devops')],
        references: [
          ref(
            'BlueGreenDeployment (Martin Fowler)',
            'https://martinfowler.com/bliki/BlueGreenDeployment.html',
          ),
          ref(
            'AWS whitepaper: Blue/green deployments on AWS',
            'https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/welcome.html',
          ),
          ref(
            'AWS: Blue/green deployments with CodeDeploy on ECS',
            'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html',
            'Switching at the load balancer',
          ),
          ref(
            'AWS ALB: Weighted forward actions',
            'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html#forward-actions',
            'Switching at the load balancer',
          ),
          ref(
            'ParallelChange (expand and contract, Martin Fowler)',
            'https://martinfowler.com/bliki/ParallelChange.html',
            'The shared database',
          ),
        ],
      },
      {
        id: 'automated-rollback',
        title: 'Automated rollback',
        depth: 'should',
        why: 'People are slow to notice a bad deploy at night; automatic rollback brings recovery time from tens of minutes down to a few.',
        learn: [
          'Rollback triggers: failing health checks, alarms on error rate and latency, SLO burn rate',
          'Bake time: watch each step for a fixed period before going further',
          'ECS deployment circuit breaker, CodeDeploy alarms, Argo Rollouts analysis',
          'What cannot be rolled back automatically: destructive migrations, sent emails, published events',
          'Roll back vs roll forward, and why immutable, versioned images make rollback safe',
          'Feature flags as an instant rollback for one feature without a deploy',
        ],
        howDeep:
          'Medium. Name the exact metrics and thresholds that would roll back your service, and what they would miss.',
        example:
          'The ECS deployment circuit breaker rolls back when new tasks keep failing health checks. CodeDeploy watches CloudWatch alarms for 5xx rate above 1% and p99 latency above 800 ms during a 10-minute bake; if either fires it moves the ALB back to blue and the pipeline is marked failed.',
        dependsOn: ['blue-green-deployment', 'observability', 'sla-slo-sli'],
        study: [practice('DevOps questions', 'nodejs-devops')],
        references: [
          ref(
            "AWS Builders' Library: Automating safe, hands-off deployments",
            'https://aws.amazon.com/builders-library/automating-safe-hands-off-deployments/',
            'Bake time and triggers',
          ),
          ref(
            'Google SRE workbook: Canarying releases',
            'https://sre.google/workbook/canarying-releases/',
            'Bake time and triggers',
          ),
          ref(
            'Amazon ECS: Deployment circuit breaker',
            'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html',
            'ECS, CodeDeploy, Argo Rollouts',
          ),
          ref(
            'AWS CodeDeploy: Redeploy and roll back a deployment',
            'https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html',
            'ECS, CodeDeploy, Argo Rollouts',
          ),
          ref(
            'Argo Rollouts: Analysis and progressive delivery',
            'https://argo-rollouts.readthedocs.io/en/stable/features/analysis/',
            'ECS, CodeDeploy, Argo Rollouts',
          ),
          ref(
            "AWS Builders' Library: Ensuring rollback safety during deployments",
            'https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/',
            'What cannot be rolled back',
          ),
        ],
      },
      {
        id: 'data-protection',
        title: 'Data protection: encryption, secrets and privacy',
        depth: 'must',
        why: 'Leaked credentials and unencrypted personal data are the failures that make the news.',
        learn: [
          'Encryption in transit and at rest; KMS and envelope encryption',
          'Secrets management (Secrets Manager, Parameter Store) instead of .env files in images',
          'Password hashing with bcrypt or Argon2',
          'Personal data: collect less, mask it in logs, support deletion (GDPR)',
          'Reducing PCI scope by never handling card numbers',
          'Audit logging',
        ],
        howDeep: 'Medium. Add a data protection note to every design you practise.',
        example:
          'Card details go straight from the Angular app to the payment provider’s hosted fields, so the NestJS API stores only a token and stays out of most PCI scope. Database credentials are rotated by Secrets Manager, and email addresses are masked in logs.',
        dependsOn: ['authentication', 'tls-https'],
        references: [
          ref(
            'AWS KMS: Envelope encryption',
            'https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html#enveloping',
            'Encryption and KMS',
          ),
          ref(
            'OWASP: Secrets management cheat sheet',
            'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html',
            'Secrets management',
          ),
          ref(
            'AWS Secrets Manager: What is Secrets Manager?',
            'https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html',
            'Secrets management',
          ),
          ref(
            'OWASP: Password storage cheat sheet',
            'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html',
            'Password hashing',
          ),
          ref(
            'OWASP: Logging cheat sheet',
            'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html',
            'Personal data and audit logs',
          ),
          ref(
            'Stripe: Integration security guide (PCI compliance)',
            'https://docs.stripe.com/security/guide',
            'PCI scope',
          ),
        ],
      },
      {
        id: 'infrastructure-security',
        title: 'Infrastructure security: IAM, network and edge',
        depth: 'should',
        why: 'Assume one component will be compromised; the design decides how far the attacker gets.',
        learn: [
          'IAM roles and least privilege',
          'Network segmentation with subnets and security groups',
          'WAF, DDoS protection (Shield) and rate limiting at the edge',
          'Zero trust: authenticate every call, even inside the network',
          'Service-to-service authentication: IAM, mTLS, signed tokens',
        ],
        howDeep: 'Medium.',
        example:
          'The NestJS task role can read only its own secrets and write only to its own S3 prefix, so a compromised service cannot read another service’s data. AWS WAF in front of CloudFront blocks common attacks and rate-limits login attempts per IP.',
        dependsOn: ['aws-networking', 'web-security', 'authorization'],
        references: [
          ref(
            'AWS IAM: Security best practices',
            'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html',
            'IAM and least privilege',
          ),
          ref(
            'AWS WAF developer guide',
            'https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html',
            'WAF and DDoS',
          ),
          ref(
            'AWS whitepaper: Best practices for DDoS resiliency',
            'https://docs.aws.amazon.com/whitepapers/latest/aws-best-practices-ddos-resiliency/welcome.html',
            'WAF and DDoS',
          ),
          ref(
            'NIST SP 800-207: Zero trust architecture',
            'https://csrc.nist.gov/pubs/sp/800/207/final',
            'Zero trust',
          ),
          ref(
            'BeyondCorp: a new approach to enterprise security (Google)',
            'https://research.google/pubs/beyondcorp-a-new-approach-to-enterprise-security/',
            'Zero trust',
          ),
          ref(
            'SPIFFE: Overview of workload identity',
            'https://spiffe.io/docs/latest/spiffe-about/overview/',
            'Service-to-service authentication',
          ),
        ],
      },
      {
        id: 'observability-tooling',
        title: 'Observability tooling and alerting',
        depth: 'should',
        why: 'Knowing the concepts is not enough; you need a working stack and alerts people trust.',
        learn: [
          'OpenTelemetry for traces, metrics and logs',
          'AWS: CloudWatch Logs, metrics and alarms, X-Ray',
          'Open source: Prometheus, Grafana, Loki or ELK / OpenSearch, Jaeger',
          'A dashboard per service',
          'Alert fatigue, and routing each alert to an owner',
        ],
        howDeep: 'Light to medium. Set up one stack end to end once.',
        example:
          'A NestJS service exports traces with the OpenTelemetry SDK to X-Ray or Jaeger, pino logs go to CloudWatch with the trace id on every line, and one alarm pages when the checkout error rate is burning the monthly error budget too fast.',
        dependsOn: ['observability'],
        references: [
          ref(
            'OpenTelemetry: Getting started with Node.js',
            'https://opentelemetry.io/docs/languages/js/getting-started/nodejs/',
            'OpenTelemetry',
          ),
          ref(
            'Amazon CloudWatch: What is CloudWatch?',
            'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html',
            'AWS tooling',
          ),
          ref(
            'AWS X-Ray developer guide',
            'https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html',
            'AWS tooling',
          ),
          ref(
            'Prometheus: Overview',
            'https://prometheus.io/docs/introduction/overview/',
            'Open source stack',
          ),
          ref(
            'prom-client: Prometheus metrics for Node.js',
            'https://github.com/prometheus/client_js',
            'Open source stack',
          ),
          ref(
            'Jaeger documentation',
            'https://www.jaegertracing.io/docs/latest/',
            'Open source stack',
          ),
          ref(
            'Grafana: Dashboard best practices',
            'https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/best-practices/',
            'Dashboards',
          ),
          ref(
            'Google SRE book: Practical alerting',
            'https://sre.google/sre-book/practical-alerting/',
            'Alert fatigue',
          ),
        ],
      },
      {
        id: 'incident-response',
        title: 'Incident response and on-call',
        depth: 'should',
        why: 'Senior engineers are expected to lead incidents and learn from them.',
        learn: [
          'Error tracking (Sentry) on frontend and backend',
          'Runbooks and dashboards per service',
          'Blameless postmortems',
          'Mitigate first, then find the root cause',
        ],
        howDeep: 'Light to medium. Prepare one real incident story for behavioral rounds.',
        example:
          'A deploy raises 5xx errors. Roll back first (minutes), then compare traces and logs between versions to find the cause, then write a postmortem with an action item such as a canary step.',
        dependsOn: ['observability', 'cicd-deployments'],
        references: [
          ref(
            'Sentry for Node.js',
            'https://docs.sentry.io/platforms/javascript/guides/node/',
            'Error tracking',
          ),
          ref(
            'Sentry for Angular',
            'https://docs.sentry.io/platforms/javascript/guides/angular/',
            'Error tracking',
          ),
          ref(
            'PagerDuty incident response guide',
            'https://docs.pagerduty.com/ops-guides/incident-response-guide',
            'Runbooks and on-call',
          ),
          ref(
            'Google SRE book: Managing incidents',
            'https://sre.google/sre-book/managing-incidents/',
            'Mitigate first',
          ),
          ref(
            'Google SRE book: Postmortem culture',
            'https://sre.google/sre-book/postmortem-culture/',
            'Blameless postmortems',
          ),
          ref(
            'A collection of public postmortems (Dan Luu)',
            'https://github.com/danluu/post-mortems',
            'Blameless postmortems',
          ),
        ],
      },
    ],
    exercise: {
      title: 'Ship it on AWS',
      steps: [
        'Set a billing alarm first. A NAT gateway, Multi-AZ RDS and ElastiCache are billed by the hour; use the smallest sizes and delete everything when you finish.',
        'Deploy an Angular + NestJS app: Angular on S3 + CloudFront, NestJS on ECS Fargate behind an ALB in private subnets.',
        'Use RDS PostgreSQL (Multi-AZ) and ElastiCache, with credentials in Secrets Manager.',
        'Add a GitHub Actions pipeline with a rolling or blue-green deploy.',
        'Add liveness and readiness endpoints and graceful shutdown, then deploy while a load test runs.',
        'Make a deploy fail on purpose (a crashing build, or a forced 5xx) and confirm it rolls back on its own.',
        'Add structured logs, a request ID, OpenTelemetry traces and one SLO-based alarm.',
      ],
      lookFor: [
        'Only CloudFront and the load balancer are reachable from the internet',
        'No secrets in the image or the repository',
        'A deploy and a rollback that need no manual steps',
        'Zero 5xx errors during a deploy under load',
        'Deregistration delay, shutdown deadline and stop timeout set in increasing order',
        'One request can be followed across logs and traces by its id',
      ],
    },
    readyWhen: [
      'You can map every box in a design to an AWS service and a subnet.',
      'You can release a breaking database change with zero downtime.',
      'You can explain, second by second, what happens to in-flight requests when a container is replaced.',
      'You can find which service made a request slow.',
    ],
  },
  {
    id: 'case-studies',
    number: 9,
    title: 'Real-World System Design Case Studies',
    shortTitle: 'Case studies',
    icon: 'ti-building-skyscraper',
    duration: 'Ongoing: 2 designs a week',
    goal: 'Apply everything to full designs under time pressure. Each case study is chosen for the concepts it forces you to use. Do each one out loud in 45 minutes before reading a solution.',
    requires: ['system-design-fundamentals', 'scale-availability', 'microservices-architecture'],
    topics: [
      {
        id: 'cs-url-shortener',
        title: 'URL shortener',
        depth: 'must',
        why: 'The best first design: small scope, read-heavy, and every building block appears.',
        learn: [
          'ID generation and collisions',
          'Read-heavy caching',
          'Redirect codes (301 vs 302) and analytics',
        ],
        howDeep:
          'Do it right after Phase 5, then repeat it after Phase 6 with a caching deep dive.',
        example:
          'NestJS + Redis cache-aside + PostgreSQL or DynamoDB, with CloudFront caching popular redirects at the edge.',
        dependsOn: ['design-framework', 'building-blocks'],
        study: [design('URL shortener', 'url-shortener')],
        references: [
          primerSolution('Pastebin / bit.ly', 'pastebin'),
          ref(
            'ByteByteGo: Design a URL shortener',
            'https://bytebytego.com/courses/system-design-interview/design-a-url-shortener',
          ),
          ref(
            'Hello Interview: Design a URL shortener like Bit.ly',
            'https://www.hellointerview.com/learn/system-design/problem-breakdowns/bitly',
          ),
          ref(
            'MDN: Redirections in HTTP (301 vs 302)',
            'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections',
            'Redirect codes',
          ),
        ],
      },
      {
        id: 'cs-scale-to-millions',
        title: 'Scale from one server to millions of users on AWS',
        depth: 'must',
        why: 'Interviewers often ask you to grow one design step by step. This case study is every Phase 6 technique applied in the order you would really need them.',
        learn: [
          'Start with one box: app and database on a single instance, and what breaks first',
          'Separate the database, add a load balancer and stateless app servers, move static files to S3 and a CDN',
          'Add a cache, then read replicas; measure before each step',
          'Federation and sharding once a single primary cannot keep up with writes',
          'Queues for slow work, auto scaling, multi-AZ and finally multi-region',
          'Which metric tells you each step is needed (CPU, connections, replica lag, P99)',
        ],
        howDeep:
          'Deep. Given a user count (1K, 100K, 1M, 10M), say what the architecture looks like at that size and which bottleneck forced the last change.',
        example:
          'A NestJS app and PostgreSQL on one EC2 instance → RDS Multi-AZ + ALB + ECS tasks → CloudFront for the Angular build and images → ElastiCache for sessions and hot reads → RDS read replicas → SQS workers for emails and reports → federated databases for orders and catalog → a second region for disaster recovery.',
        dependsOn: [
          'design-framework',
          'load-balancing',
          'caching-strategies',
          'database-scaling',
          'high-availability',
        ],
        study: [
          concept('How scaling works', 'how-scaling-works'),
          concept('Back-of-the-envelope estimation', 'back-of-the-envelope-estimation'),
        ],
        references: [
          primerSolution('Scaling to millions of users on AWS', 'scaling_aws'),
          ref(
            'ByteByteGo: Scale from zero to millions of users',
            'https://bytebytego.com/courses/system-design-interview/scale-from-zero-to-millions-of-users',
          ),
        ],
      },
      {
        id: 'cs-rate-limiter',
        title: 'Distributed rate limiter',
        depth: 'must',
        why: 'Tests algorithms, Redis atomicity and failure handling in one problem.',
        learn: [
          'Token bucket, leaky bucket, fixed window and sliding window',
          'Atomic updates with Lua',
          'Failing open vs failing closed',
          'Where to enforce: edge, gateway or service',
        ],
        howDeep: 'Design and implement a small version.',
        example:
          'A NestJS guard calling a Redis Lua script for a sliding window, failing open if Redis is unreachable for non-sensitive endpoints and closed for login.',
        dependsOn: ['async-load-leveling', 'redis-fundamentals'],
        study: [design('Rate limiter', 'rate-limiter')],
        references: [
          ref(
            'ByteByteGo: Design a rate limiter',
            'https://bytebytego.com/courses/system-design-interview/design-a-rate-limiter',
          ),
          ref(
            'Stripe: Scaling your API with rate limiters',
            'https://stripe.com/blog/rate-limiters',
          ),
          ref(
            'Cloudflare: How we built rate limiting capable of scaling to millions of domains',
            'https://blog.cloudflare.com/counting-things-a-lot-of-different-things/',
            'Algorithms',
          ),
          ref(
            'Redis docs: Scripting with Lua',
            'https://redis.io/docs/latest/develop/programmability/eval-intro/',
            'Atomic updates with Lua',
          ),
          ref(
            'NestJS docs: Rate limiting',
            'https://docs.nestjs.com/security/rate-limiting',
            'Where to enforce',
          ),
        ],
      },
      {
        id: 'cs-search-autocomplete',
        title: 'Search autocomplete',
        depth: 'should',
        why: 'Read-heavy and latency-critical, and a good test of data structure choices.',
        learn: [
          'Tries and prefix indexes',
          'Precomputing top suggestions',
          'Updating rankings without slowing reads',
        ],
        howDeep:
          'Medium. Explain how suggestions stay under about 100 ms and how a new trending query reaches the suggestions within minutes.',
        example:
          'Top suggestions per prefix are precomputed by a batch job into Redis or OpenSearch and served through a CDN-cached API, with debounced requests from the Angular input.',
        dependsOn: ['search-indexes', 'caching-strategies'],
        study: [design('Search autocomplete', 'search-autocomplete')],
        references: [
          ref(
            'Elasticsearch: Completion suggester',
            'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
            'Precomputing top suggestions',
          ),
          ref(
            'Redis docs: Autocomplete with Redis Query Engine',
            'https://redis.io/docs/latest/develop/interact/search-and-query/advanced-concepts/autocomplete/',
            'Tries and prefix indexes',
          ),
        ],
      },
      {
        id: 'cs-ecommerce',
        title: 'E-commerce platform with flash sales',
        depth: 'must',
        why: 'Closest to real full-stack work: catalog, cart, checkout, inventory and payments.',
        learn: [
          'Inventory correctness under concurrency',
          'Checkout saga',
          'Catalog search and caching',
          'Flash-sale load leveling',
        ],
        howDeep: 'Deep. This is your signature design; know every part.',
        example:
          'Angular storefront, NestJS services, PostgreSQL for orders and stock, OpenSearch for search, Redis for carts and hot products, SQS for order processing.',
        dependsOn: ['saga-outbox', 'cache-failure-modes'],
        references: [
          ref(
            'PostgreSQL docs: SELECT … FOR UPDATE / SKIP LOCKED',
            'https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE',
            'Inventory correctness',
          ),
          ref(
            'microservices.io: Saga',
            'https://microservices.io/patterns/data/saga.html',
            'Checkout saga',
          ),
          ref(
            'Shopify: Surviving flashes of high-write traffic using scriptable load balancers',
            'https://shopify.engineering/surviving-flashes-of-high-write-traffic-using-scriptable-load-balancers-part-i',
            'Flash-sale load leveling',
          ),
          ref(
            'Azure patterns: Queue-based load leveling',
            'https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling',
            'Flash-sale load leveling',
          ),
        ],
      },
      {
        id: 'cs-payment',
        title: 'Payment system',
        depth: 'must',
        why: 'Correctness over speed: idempotency, reconciliation and audit trails.',
        learn: [
          'Idempotency end to end',
          'Double-entry ledger',
          'Webhooks and reconciliation with the provider',
        ],
        howDeep:
          'Deep. Walk through a payment that times out halfway and show that the customer is charged exactly once and the ledger still balances.',
        example:
          'A ledger table in PostgreSQL with immutable entries, idempotency keys, a webhook consumer that deduplicates provider events, and a nightly reconciliation job.',
        dependsOn: ['idempotency', 'saga-outbox', 'high-availability'],
        study: [design('Payment system', 'payment-system')],
        references: [
          ref(
            'Airbnb: Avoiding double payments in a distributed payments system',
            'https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb',
            'Idempotency end to end',
          ),
          ref(
            'Stripe: Designing robust and predictable APIs with idempotency',
            'https://stripe.com/blog/idempotency',
            'Idempotency end to end',
          ),
          ref(
            'Modern Treasury: Accounting for developers',
            'https://www.moderntreasury.com/journal/accounting-for-developers-part-i',
            'Double-entry ledger',
          ),
          ref(
            'Square: Books, an immutable double-entry accounting database service',
            'https://developer.squareup.com/blog/books-an-immutable-double-entry-accounting-database-service/',
            'Double-entry ledger',
          ),
          ref(
            'Stripe docs: Receive and verify webhook events',
            'https://docs.stripe.com/webhooks',
            'Webhooks and reconciliation',
          ),
        ],
      },
      {
        id: 'cs-notifications',
        title: 'Notification system',
        depth: 'should',
        why: 'Fan-out, retries, user preferences and third-party providers.',
        learn: ['Fan-out per channel', 'Retries and DLQs', 'Rate limits per provider'],
        howDeep:
          'Medium. Show what happens when the email provider is down for an hour, and how a user who opted out never gets a message.',
        example:
          'SNS fans out to email, SMS and push queues, each with its own worker and provider circuit breaker.',
        dependsOn: ['message-brokers', 'resilience-patterns'],
        study: [design('Notification system', 'notification-system')],
        references: [
          ref(
            'Netflix: Rapid event notification system at Netflix',
            'https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1',
            'Fan-out per channel',
          ),
          ref(
            'Amazon SQS: Dead-letter queues',
            'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html',
            'Retries and DLQs',
          ),
          ref(
            'Firebase Cloud Messaging: Throttling and quotas',
            'https://firebase.google.com/docs/cloud-messaging/throttling-and-quotas',
            'Rate limits per provider',
          ),
          ref(
            'Novu: open-source notification infrastructure (Node.js)',
            'https://github.com/novuhq/novu',
          ),
        ],
      },
      {
        id: 'cs-chat',
        title: 'Chat system',
        depth: 'should',
        why: 'Stateful connections, ordering and presence at scale.',
        learn: ['WebSocket scaling', 'Message ordering and storage', 'Online presence'],
        howDeep:
          'Medium to deep. Deliver a message between users connected to different gateways, keep per-conversation order, and sync history to a device that was offline.',
        example:
          'NestJS WebSocket gateways behind an NLB, Redis pub/sub between gateways, messages in a partitioned store keyed by conversation.',
        dependsOn: ['realtime-communication', 'partitioning-sharding'],
        study: [design('Chat system', 'chat-system')],
        references: [
          ref(
            'ByteByteGo: Design a chat system',
            'https://bytebytego.com/courses/system-design-interview/design-a-chat-system',
          ),
          ref(
            'Hello Interview: Design WhatsApp',
            'https://www.hellointerview.com/learn/system-design/problem-breakdowns/whatsapp',
          ),
          ref(
            'Discord: How Discord scaled Elixir to 5,000,000 concurrent users',
            'https://discord.com/blog/how-discord-scaled-elixir-to-5-000-000-concurrent-users',
            'WebSocket scaling',
          ),
          ref(
            'Slack engineering: Real-time messaging',
            'https://slack.engineering/real-time-messaging/',
            'WebSocket scaling',
          ),
          ref(
            'Discord: How Discord stores trillions of messages',
            'https://discord.com/blog/how-discord-stores-trillions-of-messages',
            'Message storage',
          ),
        ],
      },
      {
        id: 'cs-news-feed',
        title: 'News feed',
        depth: 'should',
        why: 'Fan-out on write vs fan-out on read, and the celebrity problem.',
        learn: [
          'Fan-out strategies',
          'Feed caching',
          'Ranking (overview)',
          'Timeline search: indexing new posts into a search engine and querying across shards',
        ],
        howDeep:
          'Medium. Compare fan-out on write and on read with numbers, and handle an account with 50 million followers.',
        example:
          'Precomputed feeds in Redis lists for normal users, merged at read time with posts from accounts that have millions of followers.',
        dependsOn: ['caching-strategies', 'message-brokers'],
        study: [design('News feed', 'news-feed')],
        references: [
          primerSolution('Twitter timeline and search', 'twitter'),
          ref(
            'ByteByteGo: Design a news feed system',
            'https://bytebytego.com/courses/system-design-interview/design-a-news-feed-system',
          ),
          ref(
            'Timelines at scale (Raffi Krikorian, Twitter, InfoQ talk)',
            'https://www.infoq.com/presentations/Twitter-Timeline-Scalability/',
            'Fan-out strategies',
          ),
        ],
      },
      {
        id: 'cs-web-crawler',
        title: 'Web crawler',
        depth: 'should',
        why: 'A pure back-end pipeline: huge scale, politeness rules, duplicate detection and work spread across many machines.',
        learn: [
          'The URL frontier: priority and per-host queues',
          'Politeness: robots.txt and per-domain rate limits',
          'Duplicate URLs and near-duplicate pages (Bloom filters, content hashes)',
          'Partitioning work by host so one worker owns each domain',
          'Recrawl scheduling and storing pages in object storage',
        ],
        howDeep:
          'Medium. Estimate pages per second for a billion pages a month, and show how the crawler avoids overloading any single site.',
        example:
          'Node.js fetch workers on ECS read per-host SQS queues, check robots.txt rules cached in Redis, skip URLs a Redis Bloom filter has already seen, store raw HTML in S3 and publish "page fetched" events for the indexer.',
        dependsOn: [
          'async-load-leveling',
          'data-structures-systems',
          'partitioning-sharding',
          'consistent-hashing',
        ],
        references: [
          primerSolution('Web crawler', 'web_crawler'),
          ref(
            'ByteByteGo: Design a web crawler',
            'https://bytebytego.com/courses/system-design-interview/design-a-web-crawler',
          ),
          ref(
            'Google Search Central: Introduction to robots.txt',
            'https://developers.google.com/search/docs/crawling-indexing/robots/intro',
            'Politeness and robots.txt',
          ),
          ref(
            'RFC 9309: Robots exclusion protocol',
            'https://www.rfc-editor.org/rfc/rfc9309.html',
            'Politeness and robots.txt',
          ),
        ],
      },
      {
        id: 'cs-top-k',
        title: 'Top-K, trending and sales ranking',
        depth: 'should',
        why: 'Counting at scale is a classic question, as in "top 10 products per category", "trending hashtags" or "top K requests in the last 5 minutes".',
        learn: [
          'Exact counting vs approximate counting (Count-Min sketch, heap of size K)',
          'Time windows: last hour, last day, all time',
          'Batch recomputation vs streaming updates, and combining the two',
          'Serving results from a precomputed store',
        ],
        howDeep:
          'Medium. Say where exactness matters (sales rank shown to sellers) and where an approximation is fine (trending topics).',
        example:
          'Order events flow from Kafka into a streaming job that keeps per-category counts in one-hour windows and writes the top 100 to Redis sorted sets (ZINCRBY, ZRANGE … REV). A nightly job recomputes exact rankings from S3 with Athena.',
        dependsOn: ['batch-stream-processing', 'data-structures-systems', 'redis-fundamentals'],
        references: [
          primerSolution('Sales rank by category', 'sales_rank'),
          ref(
            'Redis docs: Count-min sketch',
            'https://redis.io/docs/latest/develop/data-types/probabilistic/count-min-sketch/',
            'Approximate counting',
          ),
          ref(
            'Redis docs: Top-K',
            'https://redis.io/docs/latest/develop/data-types/probabilistic/top-k/',
            'Approximate counting',
          ),
          ref(
            'Redis docs: Sorted sets (leaderboards)',
            'https://redis.io/docs/latest/develop/data-types/sorted-sets/',
            'Serving precomputed results',
          ),
        ],
      },
      {
        id: 'cs-ticket-booking',
        title: 'Ticket booking',
        depth: 'should',
        why: 'Contention on a small set of rows, seat holds and fairness.',
        learn: ['Seat holds with expiry', 'Locking strategies', 'Virtual waiting rooms'],
        howDeep:
          'Medium. Prove that two users can never book the same seat, and show what happens when a hold expires during payment.',
        example:
          'Seat holds in Redis with a TTL, confirmed in PostgreSQL with a unique constraint on (event_id, seat_id), and a queue in front during big on-sales.',
        dependsOn: ['transactions-isolation', 'async-load-leveling', 'distributed-locks'],
        study: [design('Ticket booking', 'ticket-booking')],
        references: [
          ref(
            'Hello Interview: Design Ticketmaster',
            'https://www.hellointerview.com/learn/system-design/problem-breakdowns/ticketmaster',
          ),
          ref(
            'Redis docs: SET (NX, EX options)',
            'https://redis.io/docs/latest/commands/set/',
            'Seat holds with expiry',
          ),
          ref(
            'Cloudflare blog: Waiting Room',
            'https://blog.cloudflare.com/cloudflare-waiting-room/',
            'Virtual waiting rooms',
          ),
          ref(
            'AWS Solutions: Virtual Waiting Room on AWS',
            'https://aws.amazon.com/solutions/implementations/virtual-waiting-room-on-aws/',
            'Virtual waiting rooms',
          ),
        ],
      },
      {
        id: 'cs-file-video',
        title: 'File storage and video streaming',
        depth: 'should',
        why: 'Large objects, uploads, processing pipelines and CDNs.',
        learn: [
          'Pre-signed and multipart uploads',
          'Processing pipelines',
          'Adaptive bitrate streaming',
          'File sync (Dropbox-style): chunking, deduplication by content hash, and resolving edits made offline on two devices',
        ],
        howDeep:
          "Medium. Upload a 5 GB file over a flaky connection, and sync an edit to a user's other devices without re-uploading the whole file.",
        example:
          'Angular uploads directly to S3 with a pre-signed URL; an S3 event triggers transcoding; CloudFront serves HLS segments.',
        dependsOn: ['http-caching-cdn', 'message-brokers'],
        study: [
          concept('How files are uploaded and downloaded', 'how-files-work'),
          design('File storage', 'file-storage'),
          design('Video streaming', 'video-streaming'),
        ],
        references: [
          ref(
            'ByteByteGo: Design YouTube',
            'https://bytebytego.com/courses/system-design-interview/design-youtube',
          ),
          ref(
            'Amazon S3: Presigned URLs for uploads',
            'https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html',
            'Pre-signed and multipart uploads',
          ),
          ref(
            'Amazon S3: Multipart upload overview',
            'https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html',
            'Pre-signed and multipart uploads',
          ),
          ref(
            'Netflix: Rebuilding the video processing pipeline with microservices',
            'https://netflixtechblog.com/rebuilding-netflix-video-processing-pipeline-with-microservices-4e5e6310e359',
            'Processing pipelines',
          ),
          ref(
            'Cloudflare: What is HLS streaming?',
            'https://www.cloudflare.com/learning/video/what-is-http-live-streaming/',
            'Adaptive bitrate streaming',
          ),
          ref(
            'Dropbox: Rewriting the heart of our sync engine',
            'https://dropbox.tech/infrastructure/rewriting-the-heart-of-our-sync-engine',
            'File sync',
          ),
        ],
      },
      {
        id: 'cs-frontend-dashboard',
        title: 'Frontend system design: real-time dashboard',
        depth: 'should',
        why: 'Full-stack interviews increasingly include a frontend architecture round.',
        learn: [
          'Component and state architecture',
          'Data fetching, caching and real-time updates',
          'Rendering performance with large data sets',
          'Accessibility and error states',
        ],
        howDeep: 'Medium. Use the same framework: requirements, API, data flow, then deep dives.',
        example:
          'Angular with signals for state, SSE for live metrics, virtual scrolling for large tables, and a BFF endpoint that returns exactly what each widget needs.',
        dependsOn: ['realtime-communication', 'api-gateway-bff', 'frontend-architecture'],
        study: [practice('Frontend system design questions', 'frontend-system-design')],
        references: [
          ref(
            'GreatFrontEnd: Front end system design playbook',
            'https://www.greatfrontend.com/front-end-system-design-playbook',
          ),
          ref(
            'MDN: Using server-sent events',
            'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events',
            'Real-time updates',
          ),
          ref(
            'Angular CDK: Virtual scrolling',
            'https://material.angular.dev/cdk/scrolling/overview',
            'Large data sets',
          ),
          ref(
            'MDN: Using Web Workers',
            'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers',
            'Large data sets',
          ),
          ref(
            'MDN: ARIA live regions',
            'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions',
            'Accessibility and error states',
          ),
          ref(
            'Angular docs: Accessibility',
            'https://angular.dev/best-practices/a11y',
            'Accessibility and error states',
          ),
        ],
      },
      {
        id: 'cs-ai-assistant',
        title: 'AI chat assistant and RAG',
        depth: 'should',
        why: 'LLM features are part of many products now, and their design questions are showing up in senior interviews.',
        learn: [
          'Streaming responses to the client',
          'Retrieval-augmented generation: chunking, embeddings, vector search',
          'Cost, latency and rate limits of model calls',
          'Guardrails and evaluation',
        ],
        howDeep:
          'Medium. Treat the model as a slow, expensive, unreliable dependency and apply everything from Phase 6.',
        example:
          'Angular streams tokens over SSE from a NestJS endpoint, which retrieves context from a vector index (pgvector or OpenSearch), calls the model with a timeout and a fallback, and records token usage per tenant.',
        dependsOn: ['realtime-communication', 'resilience-patterns', 'search-indexes'],
        study: [
          concept('How LLMs work', 'how-llms-work'),
          concept('Prompt engineering', 'how-prompt-engineering-works'),
          concept('Embeddings and vector databases', 'how-vector-databases-work'),
          concept('How RAG works', 'how-rag-works'),
          concept('AI agents and MCP', 'how-ai-agents-and-mcp-work'),
          concept('Agentic workflows', 'how-agentic-workflows-work'),
          concept('AI evals and observability', 'how-ai-evals-and-observability-work'),
          concept('AI security and guardrails', 'how-ai-security-and-guardrails-work'),
          design('AI chat assistant', 'ai-chat-assistant'),
          design('RAG knowledge base', 'rag-knowledge-base'),
          design('AI agent platform', 'ai-agent-platform'),
        ],
        references: [
          ref(
            'Building effective agents (Anthropic)',
            'https://www.anthropic.com/research/building-effective-agents',
          ),
          ref(
            'Claude docs: Streaming messages',
            'https://platform.claude.com/docs/en/build-with-claude/streaming',
            'Streaming responses',
          ),
          ref(
            'Anthropic: Introducing contextual retrieval',
            'https://www.anthropic.com/research/contextual-retrieval',
            'RAG',
          ),
          ref(
            'pgvector: vector similarity search in PostgreSQL',
            'https://github.com/pgvector/pgvector',
            'RAG',
          ),
          ref(
            'Pinecone: Chunking strategies for LLM applications',
            'https://www.pinecone.io/learn/chunking-strategies/',
            'RAG',
          ),
          ref(
            'Claude docs: Prompt caching',
            'https://platform.claude.com/docs/en/build-with-claude/prompt-caching',
            'Cost and latency',
          ),
          ref(
            'Patterns for building LLM-based systems and products (Eugene Yan)',
            'https://eugeneyan.com/writing/llm-patterns/',
            'Guardrails and evaluation',
          ),
          ref(
            'Your AI product needs evals (Hamel Husain)',
            'https://hamel.dev/blog/posts/evals/',
            'Guardrails and evaluation',
          ),
        ],
      },
      {
        id: 'cs-ride-sharing',
        title: 'Ride sharing',
        depth: 'advanced',
        why: 'Geospatial indexing, high write rates of location updates and matching.',
        learn: [
          'Geohashing and geospatial indexes',
          'High-frequency writes',
          'Matching under contention',
        ],
        howDeep: 'Light to medium.',
        example:
          'Driver locations in Redis GEO sets updated every few seconds, trips in PostgreSQL, matching as a separate service.',
        dependsOn: ['partitioning-sharding', 'realtime-communication'],
        study: [design('Ride sharing', 'ride-sharing')],
        references: [
          ref(
            'Hello Interview: Design Uber',
            'https://www.hellointerview.com/learn/system-design/problem-breakdowns/uber',
          ),
          ref(
            'Uber engineering: H3, hexagonal hierarchical spatial index',
            'https://www.uber.com/blog/h3/',
            'Geospatial indexes',
          ),
          ref(
            'Redis docs: Geospatial',
            'https://redis.io/docs/latest/develop/data-types/geospatial/',
            'Geospatial indexes',
          ),
          ref('PostGIS documentation', 'https://postgis.net/documentation/', 'Geospatial indexes'),
        ],
      },
      {
        id: 'cs-collaborative-editing',
        title: 'Collaborative editing (Google Docs)',
        depth: 'advanced',
        why: 'Several people editing the same data at once is the hardest form of concurrency a user can see.',
        learn: [
          'Operational transformation (OT) vs CRDTs',
          'A central sequencing server vs peer-to-peer merging',
          'Presence and cursors over WebSockets',
          'Snapshots plus an operation log for history and recovery',
          'Working offline and merging on reconnect',
        ],
        howDeep:
          'Light to medium. Explain why two concurrent inserts at the same position must converge, and which approach you would pick and why.',
        example:
          'Angular sends edits as Yjs (CRDT) updates over a WebSocket to a NestJS gateway that owns each document, broadcasts them to other editors through Redis pub/sub, and persists snapshots and updates to PostgreSQL and S3.',
        dependsOn: [
          'realtime-communication',
          'time-ordering',
          'consistency-models',
          'design-framework',
        ],
        study: [design('Chat system (WebSocket scaling)', 'chat-system')],
        references: [
          ref(
            'Conflict-free replicated data types (crdt.tech)',
            'https://crdt.tech/',
            'OT vs CRDTs',
          ),
          ref(
            'CRDTs: the hard parts (Martin Kleppmann, talk)',
            'https://www.youtube.com/watch?v=x7drE24geUw',
            'OT vs CRDTs',
          ),
          ref(
            "Figma: How Figma's multiplayer technology works",
            'https://www.figma.com/blog/how-figmas-multiplayer-technology-works/',
            'Central server vs peer-to-peer',
          ),
          ref(
            'Yjs docs: Awareness and presence',
            'https://docs.yjs.dev/getting-started/adding-awareness',
            'Presence and cursors',
          ),
          ref(
            'Local-first software (Ink & Switch)',
            'https://www.inkandswitch.com/essay/local-first/',
            'Working offline',
          ),
        ],
      },
      {
        id: 'cs-distributed-infra',
        title: 'Distributed infrastructure: cache, key-value store, ID generator, load balancer',
        depth: 'advanced',
        why: 'Designing the building blocks themselves tests distributed systems depth.',
        learn: [
          'Consistent hashing and replication',
          'Time-ordered IDs',
          'Health checking and failover',
          'A Dynamo-style key-value store: quorum reads and writes, hinted handoff, Merkle-tree anti-entropy and LSM storage',
        ],
        howDeep: 'Light to medium, after the others.',
        example:
          'A Snowflake-style ID service with worker IDs assigned through a coordination store, and a distributed cache with a consistent hash ring.',
        dependsOn: ['consistent-hashing', 'consensus-coordination'],
        study: [
          design('Distributed cache', 'distributed-cache'),
          design('Unique ID generator', 'unique-id-generator'),
          design('Distributed load balancer', 'load-balancer'),
        ],
        references: [
          ref(
            'ByteByteGo: Design a key-value store',
            'https://bytebytego.com/courses/system-design-interview/design-a-key-value-store',
            'Key-value store',
          ),
          ref(
            'Dynamo paper (Amazon, 2007)',
            'https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf',
            'Key-value store',
          ),
          primerSolution('Key-value cache for search results', 'query_cache', 'Cache'),
          ref(
            'Discord API: Snowflake IDs',
            'https://docs.discord.com/developers/reference#snowflakes',
            'Time-ordered IDs',
          ),
          ref(
            'Introduction to modern network load balancing and proxying (Matt Klein)',
            'https://blog.envoyproxy.io/introduction-to-modern-network-load-balancing-and-proxying-a57f6ff80236',
            'Load balancer and health checks',
          ),
        ],
      },
      {
        id: 'real-world-architectures',
        title: 'Real-world architectures: papers and engineering blogs',
        depth: 'advanced',
        why: 'Most interview building blocks come from a few landmark systems. Knowing why they were built gives your trade-offs real evidence.',
        learn: [
          'Storage: Google File System, Bigtable, Dynamo, Spanner',
          'Processing: MapReduce and its successors (Spark, Flink)',
          'Coordination and logs: Chubby / ZooKeeper, Kafka',
          'For each one: the problem it solved, the key design choice, and what it gave up',
          'Reading engineering blogs from your target companies before an interview',
        ],
        howDeep:
          'Light. Read the abstract and design section of two or three papers; aim for "Dynamo chose availability and resolved conflicts on read", not the full details.',
        example:
          'When you propose DynamoDB for carts in an interview, cite the Dynamo paper: Amazon accepted occasional merged carts in exchange for always accepting "add to cart", even during failures.',
        dependsOn: [
          'consensus-coordination',
          'replication',
          'consistent-hashing',
          'message-brokers',
        ],
        references: [
          primer('Real-world architectures', 'real-world-architectures'),
          ref(
            'Google File System paper (2003)',
            'https://research.google/pubs/the-google-file-system/',
            'Storage',
          ),
          ref(
            'Bigtable paper (Google, 2006)',
            'https://research.google/pubs/bigtable-a-distributed-storage-system-for-structured-data/',
            'Storage',
          ),
          ref(
            'Dynamo paper (Amazon, 2007)',
            'https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf',
            'Storage',
          ),
          ref(
            'Spanner paper (Google, 2012)',
            'https://research.google/pubs/spanner-googles-globally-distributed-database-2/',
            'Storage',
          ),
          ref(
            'MapReduce paper (Google, 2004)',
            'https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/',
            'Processing',
          ),
          ref(
            'The Chubby lock service (Google, paper)',
            'https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/',
            'Coordination and logs',
          ),
          ref(
            'ZooKeeper: wait-free coordination (USENIX ATC 2010, paper)',
            'https://www.usenix.org/legacy/event/atc10/tech/full_papers/Hunt.pdf',
            'Coordination and logs',
          ),
          ref(
            'Engineering blogs list',
            'https://github.com/kilimchoi/engineering-blogs',
            'Engineering blogs',
          ),
          ref('Papers We Love (GitHub)', 'https://github.com/papers-we-love/papers-we-love'),
        ],
      },
    ],
    exercise: {
      title: 'Mock design interviews',
      steps: [
        'Pick a case study and set a 45-minute timer.',
        'Run the framework out loud or with a friend, drawing as you go.',
        'Compare with the PrepHub solution and list what you missed.',
        'Repeat the same problem two weeks later.',
        'Once the list above feels routine, try stretch prompts without a PrepHub solution: a stock exchange, an online multiplayer card game, a recommendation system, social-graph search, a personal-finance aggregator (Mint), and serving one product from several data centers.',
      ],
      lookFor: [
        'Requirements and estimates finished in the first ten minutes',
        'Trade-offs stated out loud without being asked',
        'A failure story for every component',
        'Time left for at least one deep dive',
      ],
    },
    readyWhen: [
      'You can complete any must-know case study in 45 minutes with clear trade-offs.',
      'You can handle "what if this component fails?" for every box you draw.',
      'You have one end-to-end design from your own work you can present in depth.',
    ],
  },
];

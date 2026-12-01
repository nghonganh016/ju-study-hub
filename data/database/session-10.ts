import type { Chapter } from "@/types/quiz";

export const session10: Chapter = {
  "id": "session-10",
  "title": "Session 10: NoSQL II: Key-Value (Redis) and Wide-Column (Cassandra)",
  "description": "83 câu hỏi lý thuyết về key-value store, Redis, wide-column store và Cassandra.",
  "revision": 1,
  "questions": [
    {
      "id": "db-s10-q001",
      "prompt": "What can a pure key-value store such as Redis do with a value, and how can data be queried?",
      "options": [
        {
          "id": "a",
          "text": "It parses every value, so you can filter on any inner field and JOIN two values through a secondary index."
        },
        {
          "id": "b",
          "text": "It finds data by key or by any field of the value, using a B-Tree index that is built automatically."
        },
        {
          "id": "c",
          "text": "It does not understand the value; data is found by key only, in O(1), with no WHERE, JOIN or secondary index."
        },
        {
          "id": "d",
          "text": "It requires every value to be a row with a fixed schema, so it can validate it and run GROUP BY in most cases."
        }
      ],
      "correctOptionId": "c",
      "explanation": "A key-value store is a giant persistent dictionary: the only query is the SQL-analogy SELECT value FROM kv WHERE key = ?. Examples: Redis, DynamoDB, Memcached, etcd, RocksDB.",
      "source": "/references/database-session-10-slides.pdf#page=6",
      "topic": "Key-value stores and Redis",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 6,
          "slideNumber": 5,
          "slideTitle": "1.1 The Key-Value Model"
        }
      ]
    },
    {
      "id": "db-s10-q002",
      "prompt": "Which list contains only key-value stores according to the lecture?",
      "options": [
        {
          "id": "a",
          "text": "Redis, Amazon DynamoDB, Memcached, etcd, RocksDB"
        },
        {
          "id": "b",
          "text": "Redis, MongoDB, Cassandra, Neo4j, etcd, Couchbase"
        },
        {
          "id": "c",
          "text": "Memcached, HBase, Couchbase, DynamoDB, Neo4j, Milvus"
        },
        {
          "id": "d",
          "text": "RocksDB, Pinecone, Milvus, Cassandra, Redis, HBase"
        }
      ],
      "correctOptionId": "a",
      "explanation": "Slide 1.1 names Redis, Amazon DynamoDB, Memcached, etcd and RocksDB as key-value examples. MongoDB/Couchbase are document stores, Cassandra/HBase wide-column, Neo4j graph.",
      "source": "/references/database-session-10-slides.pdf#page=6",
      "topic": "Key-value stores and Redis",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 6,
          "slideNumber": 5,
          "slideTitle": "1.1 The Key-Value Model"
        }
      ]
    },
    {
      "id": "db-s10-q003",
      "prompt": "Which ordering of access times, from fastest to slowest, matches the latency table in the lecture?",
      "options": [
        {
          "id": "a",
          "text": "SSD random read (100 µs), RAM read (100 ns), HDD seek (10 ms), network in the same data center (0.5 ms)"
        },
        {
          "id": "b",
          "text": "RAM read (100 ns), network in the same data center (0.5 ms), SSD random read (100 µs), HDD seek (10 ms)"
        },
        {
          "id": "c",
          "text": "HDD seek (10 ms), SSD random read (100 µs), network in the same data center (0.5 ms), RAM read (100 ns)"
        },
        {
          "id": "d",
          "text": "RAM read (100 ns), SSD random read (100 µs), network in the same data center (0.5 ms), HDD seek (10 ms)"
        }
      ],
      "correctOptionId": "d",
      "explanation": "RAM 100 ns < SSD 100 µs < network 0.5 ms < HDD 10 ms. This is why keeping all data in RAM makes Redis so fast.",
      "source": "/references/database-session-10-slides.pdf#page=7",
      "topic": "Key-value stores and Redis",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 7,
          "slideNumber": 6,
          "slideTitle": "1.2 Why is Redis So Fast?"
        }
      ]
    },
    {
      "id": "db-s10-q004",
      "prompt": "What is the price of keeping all Redis data in RAM, according to the lecture?",
      "options": [
        {
          "id": "a",
          "text": "Every write is lost at once, so each command must be repeated on a disk copy of the data as a rule."
        },
        {
          "id": "b",
          "text": "RAM costs 10-50 times more than SSD and is limited in size, so Redis holds the hot data only."
        },
        {
          "id": "c",
          "text": "RAM forces Redis to run many threads, so row locks make each command slower than on an SSD."
        },
        {
          "id": "d",
          "text": "RAM is cheaper than SSD but slower, so Redis can store more data than a disk-based database."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Cost and size are the trade-off: Redis is used for hot data, with the full data kept in a database such as PostgreSQL.",
      "source": "/references/database-session-10-slides.pdf#page=7",
      "topic": "Key-value stores and Redis",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 7,
          "slideNumber": 6,
          "slideTitle": "1.2 Why is Redis So Fast?"
        }
      ]
    },
    {
      "id": "db-s10-q005",
      "prompt": "Which combination best explains why Redis answers in under 1 millisecond?",
      "options": [
        {
          "id": "a",
          "text": "Each value is stored by column, so only the needed fields are ever read from disk."
        },
        {
          "id": "b",
          "text": "Data is compressed on SSD, and a cost-based query planner picks the best index."
        },
        {
          "id": "c",
          "text": "Many worker threads with fine-grained row locks execute all commands in parallel."
        },
        {
          "id": "d",
          "text": "Data lives in RAM, operations are simple key lookups, and one thread needs no locks."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Redis keeps all data in RAM, runs simple hash lookups (no planner) and uses a single-threaded event loop (no locks).",
      "source": "/references/database-session-10-slides.pdf#page=7",
      "topic": "Key-value stores and Redis",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 7,
          "slideNumber": 6,
          "slideTitle": "1.2 Why is Redis So Fast?"
        }
      ]
    },
    {
      "id": "db-s10-q006",
      "prompt": "Redis executes commands on a single thread. Which consequence is correct?",
      "options": [
        {
          "id": "a",
          "text": "Every command is atomic without locks, but one slow command blocks all clients."
        },
        {
          "id": "b",
          "text": "Redis can serve only one client connection at a time, so others must reconnect."
        },
        {
          "id": "c",
          "text": "Two clients running INCR at the same time may lose an update unless they lock."
        },
        {
          "id": "d",
          "text": "Slow commands are moved to a background thread automatically, so nothing blocks."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Single thread: each command is atomic for free (e.g. INCR), but one slow command such as KEYS * blocks every other client. Use SCAN.",
      "source": "/references/database-session-10-slides.pdf#page=7",
      "topic": "Key-value stores and Redis",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 7,
          "slideNumber": 6,
          "slideTitle": "1.2 Why is Redis So Fast?"
        }
      ]
    },
    {
      "id": "db-s10-q007",
      "prompt": "Which statement about Redis persistence (RDB and AOF) is correct?",
      "options": [
        {
          "id": "a",
          "text": "RDB writes every single command to a log, so it never loses data after a crash."
        },
        {
          "id": "b",
          "text": "Redis keeps data only in RAM and has no mechanism at all to survive a restart."
        },
        {
          "id": "c",
          "text": "AOF logs every write; with 'everysec' at most about 1 s is lost, RDB may lose minutes."
        },
        {
          "id": "d",
          "text": "AOF and RDB cannot be enabled at the same time, so you must choose only one of them."
        }
      ],
      "correctOptionId": "c",
      "explanation": "RDB = periodic snapshot (fast restart, may lose minutes). AOF = log of every write (like WAL); with everysec at most ~1 s is lost. Production usually uses both.",
      "source": "/references/database-session-10-slides.pdf#page=8",
      "topic": "Key-value stores and Redis",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 8,
          "slideNumber": 7,
          "slideTitle": "1.3 \"In-memory\" = \"Lost on restart\": RDB and AOF"
        }
      ]
    },
    {
      "id": "db-s10-q008",
      "prompt": "Why do production Redis deployments usually turn on both RDB and AOF?",
      "options": [
        {
          "id": "a",
          "text": "RDB guarantees that no data is ever lost, and AOF is only needed to compress the snapshot file on disk."
        },
        {
          "id": "b",
          "text": "RDB gives compact snapshots for fast restarts and backups; AOF limits the loss after a crash to about 1 second."
        },
        {
          "id": "c",
          "text": "AOF is required for the data to live in RAM, and RDB is required for the same data to be read back in most cases."
        },
        {
          "id": "d",
          "text": "The two files are always identical, so each one is just a safety copy in case the other is deleted."
        }
      ],
      "correctOptionId": "b",
      "explanation": "RDB: fast restart and backups, but may lose minutes. AOF: minimal loss (with appendfsync everysec at most ~1 s). Together they combine both benefits.",
      "source": "/references/database-session-10-slides.pdf#page=8",
      "topic": "Key-value stores and Redis",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 8,
          "slideNumber": 7,
          "slideTitle": "1.3 \"In-memory\" = \"Lost on restart\": RDB and AOF"
        }
      ]
    },
    {
      "id": "db-s10-q009",
      "prompt": "To which PostgreSQL mechanism from Session 6 is the Redis Append-Only File (AOF) compared?",
      "options": [
        {
          "id": "a",
          "text": "The buffer pool: hot pages are kept in memory and evicted from it with an LRU policy."
        },
        {
          "id": "b",
          "text": "The B-Tree index: keys are kept in sorted order so that range reads are fast and cheap."
        },
        {
          "id": "c",
          "text": "MVCC snapshots: each transaction reads the version of a row that was valid when it started."
        },
        {
          "id": "d",
          "text": "The write-ahead log (WAL): each write is appended to a log that is replayed after a restart."
        }
      ],
      "correctOptionId": "d",
      "explanation": "AOF appends every write command to a log and replays it on restart, the same idea as WAL.",
      "source": "/references/database-session-10-slides.pdf#page=8",
      "topic": "Key-value stores and Redis",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 8,
          "slideNumber": 7,
          "slideTitle": "1.3 \"In-memory\" = \"Lost on restart\": RDB and AOF"
        }
      ]
    },
    {
      "id": "db-s10-q010",
      "prompt": "Redis has no tables. What plays the role of the schema, and which naming convention does the lecture recommend?",
      "options": [
        {
          "id": "a",
          "text": "The key name is the schema; the convention is object:id:field with colons, for example film:103."
        },
        {
          "id": "b",
          "text": "A CREATE TABLE statement defines it, and the keys are plain numbers assigned by the server itself."
        },
        {
          "id": "c",
          "text": "A JSON schema is attached to each database, and the keys are random UUIDs generated by the client."
        },
        {
          "id": "d",
          "text": "The data type of the value defines it, and keys must be upper-case words without any separator."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Redis has no tables, so the key name carries the structure. Keep keys short but readable.",
      "source": "/references/database-session-10-slides.pdf#page=9",
      "topic": "Key-value stores and Redis",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 9,
          "slideNumber": 8,
          "slideTitle": "1.4 Designing Keys"
        }
      ]
    },
    {
      "id": "db-s10-q011",
      "prompt": "Why must KEYS pattern never be used in production, and what is the alternative?",
      "options": [
        {
          "id": "a",
          "text": "KEYS deletes all keys that match the pattern, so the safer alternative is to set an EXPIRE on them first."
        },
        {
          "id": "b",
          "text": "KEYS only works on String values, so the other four data types have to be listed with HGETALL instead."
        },
        {
          "id": "c",
          "text": "KEYS scans every key and blocks the single thread so other clients wait; SCAN iterates in small steps."
        },
        {
          "id": "d",
          "text": "KEYS is slower than SCAN only on disk-based databases, and on Redis the two commands behave identically."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Because Redis is single-threaded, a full scan of the keyspace blocks everybody. SCAN is the incremental alternative.",
      "source": "/references/database-session-10-slides.pdf#page=9",
      "topic": "Key-value stores and Redis",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 9,
          "slideNumber": 8,
          "slideTitle": "1.4 Designing Keys"
        }
      ]
    },
    {
      "id": "db-s10-q012",
      "prompt": "Which principle does the lecture give for designing Redis keys?",
      "options": [
        {
          "id": "a",
          "text": "Normalize the data to 3NF first, then create one key for every row of every table."
        },
        {
          "id": "b",
          "text": "Use one single key for the whole application and keep all the data inside its value."
        },
        {
          "id": "c",
          "text": "Pick key names at random, so that the data spreads evenly across the available CPU cores."
        },
        {
          "id": "d",
          "text": "Design keys from the access pattern: ask which key the application will request."
        }
      ],
      "correctOptionId": "d",
      "explanation": "As in Session 9: model for the questions the application asks. In Redis the question is 'which key will be asked for?'.",
      "source": "/references/database-session-10-slides.pdf#page=9",
      "topic": "Key-value stores and Redis",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 9,
          "slideNumber": 8,
          "slideTitle": "1.4 Designing Keys"
        }
      ]
    },
    {
      "id": "db-s10-q013",
      "prompt": "What does it mean that Redis is a 'data structure server'?",
      "options": [
        {
          "id": "a",
          "text": "Redis stores only plain strings, but it converts them into tables whenever a JOIN is requested."
        },
        {
          "id": "b",
          "text": "Redis knows structures such as Hash, List and Set and runs atomic operations on them, not just strings."
        },
        {
          "id": "c",
          "text": "Redis compiles every value into a B-Tree so that it can later be searched by any of its fields."
        },
        {
          "id": "d",
          "text": "Redis servers expose their internal structures to clients, who then modify them without any command."
        }
      ],
      "correctOptionId": "b",
      "explanation": "The five core types and their key commands: String (SET GET INCR), Hash (HSET HGET HGETALL), List (LPUSH LRANGE LTRIM), Set (SADD SISMEMBER SINTER), Sorted Set (ZADD ZINCRBY ZREVRANGE).",
      "source": "/references/database-session-10-slides.pdf#page=11",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 11,
          "slideNumber": 9,
          "slideTitle": "2.1 Redis is a \"Data Structure Server\""
        }
      ]
    },
    {
      "id": "db-s10-q014",
      "prompt": "Which mapping between a Redis data type and its typical use is correct?",
      "options": [
        {
          "id": "a",
          "text": "String: leaderboard; Hash: lock; List: set of unique tags; Set: ordered feed; Sorted Set: object with fields."
        },
        {
          "id": "b",
          "text": "String: object with fields; Hash: counter; List: leaderboard; Set: recent feed; Sorted Set: membership test."
        },
        {
          "id": "c",
          "text": "String: counter or lock; Hash: film fields; List: recent rentals; Set: films rented; Sorted Set: top films."
        },
        {
          "id": "d",
          "text": "String: films rented; Hash: leaderboard; List: lock; Set: counter; Sorted Set: feed of recent rentals."
        }
      ],
      "correctOptionId": "c",
      "explanation": "The table in 2.1: String ~ str/int, Hash ~ dict, List ~ deque, Set ~ set, Sorted Set ~ dict that is always sorted.",
      "source": "/references/database-session-10-slides.pdf#page=11",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 11,
          "slideNumber": 9,
          "slideTitle": "2.1 Redis is a \"Data Structure Server\""
        }
      ]
    },
    {
      "id": "db-s10-q015",
      "prompt": "What is the lecture's key message for choosing a Redis data type?",
      "options": [
        {
          "id": "a",
          "text": "Pick the type that makes your most frequent operation a single command."
        },
        {
          "id": "b",
          "text": "Always use a String that holds a JSON text, because every other type is slower to read."
        },
        {
          "id": "c",
          "text": "Pick the type that has the most commands, because it offers the most flexibility later."
        },
        {
          "id": "d",
          "text": "Pick the type that matches the table design that is already used in PostgreSQL."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Choosing the right structure lets Redis do the work atomically in one command.",
      "source": "/references/database-session-10-slides.pdf#page=11",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 11,
          "slideNumber": 9,
          "slideTitle": "2.1 Redis is a \"Data Structure Server\""
        }
      ]
    },
    {
      "id": "db-s10-q016",
      "prompt": "In SQL, UPDATE ... SET n = n + 1 needs a row lock to be safe. What is the situation with a Redis counter incremented by 1,000 clients at once?",
      "options": [
        {
          "id": "a",
          "text": "INCR is atomic: the single thread makes it safe for free, so no update is lost and no lock is needed."
        },
        {
          "id": "b",
          "text": "It is unsafe: some of the 1,000 increments are lost unless every client first takes a lock on the key."
        },
        {
          "id": "c",
          "text": "It is safe only when the counter is a Hash field and each client uses HINCRBY on a different field."
        },
        {
          "id": "d",
          "text": "It is safe only after AOF is enabled, because the append-only log serializes all of the clients."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Link to Session 5: in Redis the single-threaded execution makes each command atomic for free.",
      "source": "/references/database-session-10-slides.pdf#page=12",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 12,
          "slideNumber": 10,
          "slideTitle": "2.2 String: Values, Counters and Locks"
        }
      ]
    },
    {
      "id": "db-s10-q017",
      "prompt": "What does the pattern 'set the key only if it does not exist, with an expiry' achieve when used as a lock on a DVD?",
      "options": [
        {
          "id": "a",
          "text": "Every client gets the lock, but each one overwrites the value, so the last client is the holder."
        },
        {
          "id": "b",
          "text": "The lock stays forever until some client deletes it, so no expiry is needed for the lock at all."
        },
        {
          "id": "c",
          "text": "Only the first client gets the lock, and the expiry frees it if that client never returns."
        },
        {
          "id": "d",
          "text": "Redis queues the other clients until the lock is released, like a row lock in PostgreSQL does."
        }
      ],
      "correctOptionId": "c",
      "explanation": "SET key value NX EX 30: NX = only if Not eXists, EX = expire after 30 s. A second client gets (nil).",
      "source": "/references/database-session-10-slides.pdf#page=12",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 12,
          "slideNumber": 10,
          "slideTitle": "2.2 String: Values, Counters and Locks"
        }
      ]
    },
    {
      "id": "db-s10-q018",
      "prompt": "Which limitation of a Redis Hash is pointed out in the lecture?",
      "options": [
        {
          "id": "a",
          "text": "A Hash holds only one field, so an object with several attributes needs one separate key per field."
        },
        {
          "id": "b",
          "text": "A Hash is flat: its values are strings and it has no nested objects, unlike a MongoDB document."
        },
        {
          "id": "c",
          "text": "A Hash cannot be modified after creation, so every change needs the whole object to be rewritten."
        },
        {
          "id": "d",
          "text": "A Hash cannot store numbers, so counters must always be kept in a separate String value instead."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Hash = an object with fields; values are strings (numbers work with HINCRBY) and the structure is flat.",
      "source": "/references/database-session-10-slides.pdf#page=13",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 13,
          "slideNumber": 11,
          "slideTitle": "2.3 Hash: An Object with Fields"
        }
      ]
    },
    {
      "id": "db-s10-q019",
      "prompt": "A film object is stored in Redis. Why is a Hash usually better than one JSON String?",
      "options": [
        {
          "id": "a",
          "text": "A Hash can hold nested objects at any depth, exactly like a MongoDB document can."
        },
        {
          "id": "b",
          "text": "One field can be read or changed atomically, without rewriting the whole object."
        },
        {
          "id": "c",
          "text": "A Hash is indexed automatically, so films can be searched by any of its fields."
        },
        {
          "id": "d",
          "text": "Each field inside a Hash can have its own TTL, so fields expire independently."
        }
      ],
      "correctOptionId": "b",
      "explanation": "A Hash lets you read or change one field atomically (HGET, HINCRBY). A JSON String must be read, parsed and written back for every change. A Hash is flat, though.",
      "source": "/references/database-session-10-slides.pdf#page=13",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 13,
          "slideNumber": 11,
          "slideTitle": "2.3 Hash: An Object with Fields"
        }
      ]
    },
    {
      "id": "db-s10-q020",
      "prompt": "What are the properties of a Redis List, and what is it typically used for?",
      "options": [
        {
          "id": "a",
          "text": "An unordered group of unique members with O(1) membership tests; used for tags and recommendations."
        },
        {
          "id": "b",
          "text": "A collection sorted by a score that is kept for each member; used mostly for leaderboards and rankings."
        },
        {
          "id": "c",
          "text": "A single value of up to 512 MB that may hold text, numbers or an image; used for counters and locks."
        },
        {
          "id": "d",
          "text": "An ordered linked list with duplicates, O(1) push/pop at both ends; used for feeds and job queues."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Lists keep insertion order and allow duplicates (a customer can rent the same film twice on the same day).",
      "source": "/references/database-session-10-slides.pdf#page=14",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 14,
          "slideNumber": 12,
          "slideTitle": "2.4 List: Ordered, Allows Duplicates"
        }
      ]
    },
    {
      "id": "db-s10-q021",
      "prompt": "How can a Redis List be kept as a 'last N items' list for a customer's recent rentals?",
      "options": [
        {
          "id": "a",
          "text": "Store each rental under a separate key and delete the oldest keys with a job that runs every night."
        },
        {
          "id": "b",
          "text": "Use a Set instead, because a Set automatically keeps only the N newest members that were added to it."
        },
        {
          "id": "c",
          "text": "Push each new item on the left, then trim the list to N elements so that older items drop out."
        },
        {
          "id": "d",
          "text": "Use a String and append each rental to it, because a String drops old text when it reaches N bytes."
        }
      ],
      "correctOptionId": "c",
      "explanation": "LPUSH + LTRIM = a capped list ('last N items').",
      "source": "/references/database-session-10-slides.pdf#page=14",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 14,
          "slideNumber": 12,
          "slideTitle": "2.4 List: Ordered, Allows Duplicates"
        }
      ]
    },
    {
      "id": "db-s10-q022",
      "prompt": "Which statement about a Redis Set is correct?",
      "options": [
        {
          "id": "a",
          "text": "No order, no duplicates, O(1) membership tests; SINTER, SUNION, SDIFF match INTERSECT, UNION, EXCEPT."
        },
        {
          "id": "b",
          "text": "It keeps insertion order and allows duplicates, and a membership test has to scan all of the members."
        },
        {
          "id": "c",
          "text": "It stores a score for every member and is always sorted by that score when the members are listed."
        },
        {
          "id": "d",
          "text": "It can hold numbers only, and SINTER, SUNION, SDIFF correspond to JOIN, GROUP BY, HAVING in SQL."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Set algebra on Sets is the Redis counterpart of SQL set operators.",
      "source": "/references/database-session-10-slides.pdf#page=15",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 15,
          "slideNumber": 13,
          "slideTitle": "2.5 Set: Unique Members and Set Algebra"
        }
      ]
    },
    {
      "id": "db-s10-q023",
      "prompt": "Why does the lecture call the intersection of two customers' rented-film sets a 'recommendation signal'?",
      "options": [
        {
          "id": "a",
          "text": "Redis automatically trains a machine-learning model on every Set intersection that a client requests."
        },
        {
          "id": "b",
          "text": "The intersection always contains the single best film to recommend to the next customer in line."
        },
        {
          "id": "c",
          "text": "Sets are the only Redis type that can be shared between two different clients at the same time."
        },
        {
          "id": "d",
          "text": "Co-occurrence is the simplest signal: films that both customers rented hint at shared taste."
        }
      ],
      "correctOptionId": "d",
      "explanation": "'Customers who rented X also rented...' can be approximated with set intersections (co-occurrence).",
      "source": "/references/database-session-10-slides.pdf#page=15",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 15,
          "slideNumber": 13,
          "slideTitle": "2.5 Set: Unique Members and Set Algebra"
        }
      ]
    },
    {
      "id": "db-s10-q024",
      "prompt": "How does a Redis Sorted Set keep members sorted, and what is the cost of reading the top N?",
      "options": [
        {
          "id": "a",
          "text": "Members are kept in insertion order in a linked list, so reading the top N needs a scan of all members."
        },
        {
          "id": "b",
          "text": "Each member has a score and a skip list keeps them sorted, so the top N is read in O(log n + N)."
        },
        {
          "id": "c",
          "text": "Members are sorted by name in a B-Tree, so reading the top N needs a JOIN with the stored scores."
        },
        {
          "id": "d",
          "text": "Members are sorted only when a client calls an ORDER BY command, which takes quadratic time overall."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Sorted set = a dict that is always sorted by score (skip list); top-N in O(log n + N).",
      "source": "/references/database-session-10-slides.pdf#page=16",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 16,
          "slideNumber": 14,
          "slideTitle": "2.6 Sorted Set: The Leaderboard"
        }
      ]
    },
    {
      "id": "db-s10-q025",
      "prompt": "Why is a Sorted Set leaderboard cheaper than the equivalent SQL top-3 query on every request?",
      "options": [
        {
          "id": "a",
          "text": "Redis keeps the leaderboard on disk in a pre-compressed form, so it is smaller than the SQL table is."
        },
        {
          "id": "b",
          "text": "SQL scans, JOINs and groups all rentals each time; Redis updates one score per rental and reads the top."
        },
        {
          "id": "c",
          "text": "Redis runs the same GROUP BY as SQL but spreads it over many threads, so it finishes much faster."
        },
        {
          "id": "d",
          "text": "SQL cannot sort rows by a computed count, so the sorting has to be done later in the application."
        }
      ],
      "correctOptionId": "b",
      "explanation": "The SQL query scans 16,044 rentals each time; Redis updates the score once per rental and reads the top instantly.",
      "source": "/references/database-session-10-slides.pdf#page=16",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 16,
          "slideNumber": 14,
          "slideTitle": "2.6 Sorted Set: The Leaderboard"
        }
      ]
    },
    {
      "id": "db-s10-q026",
      "prompt": "Two members of a Sorted Set have the same score. How are they ordered?",
      "options": [
        {
          "id": "a",
          "text": "By the time they were inserted, with the member that was added first always returned first."
        },
        {
          "id": "b",
          "text": "Randomly, and the order may change from one read of the set to the next read of the same set as a rule."
        },
        {
          "id": "c",
          "text": "Redis refuses to store a second member with a score that is already used by another member."
        },
        {
          "id": "d",
          "text": "By member name, so the order is well defined; a reversed range returns them in reverse name order."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Equal scores are ordered by member name; always define the tie-break.",
      "source": "/references/database-session-10-slides.pdf#page=16",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 16,
          "slideNumber": 14,
          "slideTitle": "2.6 Sorted Set: The Leaderboard"
        }
      ]
    },
    {
      "id": "db-s10-q027",
      "prompt": "A site wants to count the page views of each film page. Which Redis type fits best?",
      "options": [
        {
          "id": "a",
          "text": "A String used as a counter, because INCR is atomic"
        },
        {
          "id": "b",
          "text": "A List that stores one separate entry for each page view"
        },
        {
          "id": "c",
          "text": "A Sorted Set that has one member for each single visitor"
        },
        {
          "id": "d",
          "text": "A Hash that stores the HTML text of the film page itself"
        }
      ],
      "correctOptionId": "a",
      "explanation": "Counters are a String use case: INCR is atomic.",
      "source": "/references/database-session-10-slides.pdf#page=17",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 17,
          "slideNumber": 15,
          "slideTitle": "2.7 Quick Check: Which Data Type?"
        }
      ]
    },
    {
      "id": "db-s10-q028",
      "prompt": "A customer profile must be stored, and only the email field is updated from time to time. Which Redis type fits best?",
      "options": [
        {
          "id": "a",
          "text": "A single JSON String that is read, parsed and rewritten on each update"
        },
        {
          "id": "b",
          "text": "A List that has one element for every field of the profile object"
        },
        {
          "id": "c",
          "text": "A Hash, so one field can change without rewriting the whole object"
        },
        {
          "id": "d",
          "text": "A Sorted Set that uses the email text as the score of its member"
        }
      ],
      "correctOptionId": "c",
      "explanation": "Hash = an object with fields; HSET/HGET touch a single field.",
      "source": "/references/database-session-10-slides.pdf#page=17",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 17,
          "slideNumber": 15,
          "slideTitle": "2.7 Quick Check: Which Data Type?"
        }
      ]
    },
    {
      "id": "db-s10-q029",
      "prompt": "An application must show the 10 most recent searches of each user. Which Redis type fits best?",
      "options": [
        {
          "id": "a",
          "text": "A Set, because it removes the oldest searches by itself over time"
        },
        {
          "id": "b",
          "text": "A String holding the 10 searches as one comma-separated text, rewritten each time"
        },
        {
          "id": "c",
          "text": "A Sorted Set that uses the user id as the score of each search"
        },
        {
          "id": "d",
          "text": "A List: push new searches on the left and keep only the first 10"
        }
      ],
      "correctOptionId": "d",
      "explanation": "Recent activity feeds are the typical use of a List (capped with LTRIM).",
      "source": "/references/database-session-10-slides.pdf#page=17",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 17,
          "slideNumber": 15,
          "slideTitle": "2.7 Quick Check: Which Data Type?"
        }
      ]
    },
    {
      "id": "db-s10-q030",
      "prompt": "Each film has a set of tags, and the application must find films that have both the tag 'comedy' and the tag 'family'. Which Redis type fits best?",
      "options": [
        {
          "id": "a",
          "text": "A List of film ids for each tag, scanning both lists in turn"
        },
        {
          "id": "b",
          "text": "A Set of film ids for each tag, combined with an intersection"
        },
        {
          "id": "c",
          "text": "A String for each film that contains all of its tags as text"
        },
        {
          "id": "d",
          "text": "A Sorted Set for each tag that uses the film id as the score"
        }
      ],
      "correctOptionId": "b",
      "explanation": "Intersections (SINTER) are the Set strength; this was the Quick Check requirement 4.",
      "source": "/references/database-session-10-slides.pdf#page=17",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 17,
          "slideNumber": 15,
          "slideTitle": "2.7 Quick Check: Which Data Type?"
        }
      ]
    },
    {
      "id": "db-s10-q031",
      "prompt": "How can Redis prevent two staff members from editing the same rental at once?",
      "options": [
        {
          "id": "a",
          "text": "With a Sorted Set that ranks the staff members by their numeric user id"
        },
        {
          "id": "b",
          "text": "With a List where each staff member pushes a name and the first one edits"
        },
        {
          "id": "c",
          "text": "With a String lock key that is created only if absent and has an expiry"
        },
        {
          "id": "d",
          "text": "With a Hash that has one field per staff member and no expiry at all"
        }
      ],
      "correctOptionId": "c",
      "explanation": "Quick Check requirement 6: String + NX (and an expiry).",
      "source": "/references/database-session-10-slides.pdf#page=17",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 17,
          "slideNumber": 15,
          "slideTitle": "2.7 Quick Check: Which Data Type?"
        }
      ]
    },
    {
      "id": "db-s10-q032",
      "prompt": "An online game must show the live top 100 players by score, while scores are updated thousands of times per second. Which solution fits best?",
      "options": [
        {
          "id": "a",
          "text": "A PostgreSQL query with ORDER BY score on every page view"
        },
        {
          "id": "b",
          "text": "A Redis Sorted Set with the score as the player's points"
        },
        {
          "id": "c",
          "text": "A Redis List, adding every new score to it with LPUSH"
        },
        {
          "id": "d",
          "text": "A Neo4j graph with one relationship per score update"
        }
      ],
      "correctOptionId": "b",
      "explanation": "A Redis Sorted Set keeps members sorted by score: ZINCRBY to update, ZREVRANGE for the top N in O(log n + N).",
      "source": "/references/database-session-10-slides.pdf#page=16",
      "topic": "Redis data types",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 16,
          "slideNumber": 14,
          "slideTitle": "2.6 Sorted Set: The Leaderboard"
        }
      ]
    },
    {
      "id": "db-s10-q033",
      "prompt": "What does the TTL of a key tell you?",
      "options": [
        {
          "id": "a",
          "text": "The seconds left before the key expires; -1 means no TTL is set, -2 means the key does not exist."
        },
        {
          "id": "b",
          "text": "The number of times the key has been read; -1 means never read and -2 means it was deleted."
        },
        {
          "id": "c",
          "text": "The size of the value in bytes; -1 means the value is empty and -2 means it is too large to store."
        },
        {
          "id": "d",
          "text": "The number of replicas that hold the key; -1 means none and -2 means a replica is down right now."
        }
      ],
      "correctOptionId": "a",
      "explanation": "TTL = Time To Live. EXPIRE adds a TTL, PERSIST removes it, SET ... EX sets value and TTL in one atomic command.",
      "source": "/references/database-session-10-slides.pdf#page=19",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 19,
          "slideNumber": 16,
          "slideTitle": "3.1 TTL: Keys That Delete Themselves"
        }
      ]
    },
    {
      "id": "db-s10-q034",
      "prompt": "How does Redis delete expired keys, and why does this matter for caches?",
      "options": [
        {
          "id": "a",
          "text": "Lazily on access plus a background sweep, so stale data vanishes by itself and memory does not fill up."
        },
        {
          "id": "b",
          "text": "Only when an administrator runs a cleanup command, which is why caches need regular manual maintenance."
        },
        {
          "id": "c",
          "text": "By rewriting the whole dataset every second, which is the reason Redis needs one more worker thread."
        },
        {
          "id": "d",
          "text": "Only when memory is completely full, because expired keys are never removed before that moment."
        }
      ],
      "correctOptionId": "a",
      "explanation": "TTL turns Redis into a cache: expiry is automatic.",
      "source": "/references/database-session-10-slides.pdf#page=19",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 19,
          "slideNumber": 16,
          "slideTitle": "3.1 TTL: Keys That Delete Themselves"
        }
      ]
    },
    {
      "id": "db-s10-q035",
      "prompt": "Which sequence correctly describes the cache-aside pattern?",
      "options": [
        {
          "id": "a",
          "text": "Run the SQL query first and store the result in Redis; ask Redis only when the query fails to run."
        },
        {
          "id": "b",
          "text": "Write each new row to Redis first, let Redis copy it to PostgreSQL later, and read only from PostgreSQL."
        },
        {
          "id": "c",
          "text": "Ask Redis first; on a miss run the SQL query, store the result in Redis with a TTL, then return it."
        },
        {
          "id": "d",
          "text": "Ask Redis first; on a miss Redis itself queries PostgreSQL and refreshes the cached key by itself."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Cache-aside: GET key (hit: < 1 ms) -> on miss SELECT on PostgreSQL (source of truth) -> SET key value EX 60.",
      "source": "/references/database-session-10-slides.pdf#page=20",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 20,
          "slideNumber": 17,
          "slideTitle": "3.2 The Cache-Aside Pattern"
        }
      ]
    },
    {
      "id": "db-s10-q036",
      "prompt": "In cache-aside, which component loads the data from PostgreSQL after a cache miss?",
      "options": [
        {
          "id": "a",
          "text": "Redis, through a built-in connector that fires whenever a miss happens."
        },
        {
          "id": "b",
          "text": "The application; Redis never talks to PostgreSQL."
        },
        {
          "id": "c",
          "text": "PostgreSQL, which pushes its changed rows into Redis on its own initiative."
        },
        {
          "id": "d",
          "text": "The load balancer, which copies the needed rows between the two servers."
        }
      ],
      "correctOptionId": "b",
      "explanation": "The application does the work: read Redis, on a miss read the database and SET ... EX.",
      "source": "/references/database-session-10-slides.pdf#page=20",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 20,
          "slideNumber": 17,
          "slideTitle": "3.2 The Cache-Aside Pattern"
        }
      ]
    },
    {
      "id": "db-s10-q037",
      "prompt": "The 'Top 10 most rented films' list is shown on every home page visit. It is computed by a slow SQL query on PostgreSQL and changes only slowly. What is the best solution?",
      "options": [
        {
          "id": "a",
          "text": "Move all rental data from PostgreSQL to Redis and delete it from PostgreSQL"
        },
        {
          "id": "b",
          "text": "Store the list in Neo4j and traverse the whole graph on every page visit"
        },
        {
          "id": "c",
          "text": "Keep running the slow SQL query on every visit, but on a bigger server"
        },
        {
          "id": "d",
          "text": "Cache the result in Redis with a short TTL, using the cache-aside pattern"
        }
      ],
      "correctOptionId": "d",
      "explanation": "Cache-aside: read Redis; on miss run SQL and SET ... EX 60. One SQL query per minute instead of one per visitor.",
      "source": "/references/database-session-10-slides.pdf#page=20",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 20,
          "slideNumber": 17,
          "slideTitle": "3.2 The Cache-Aside Pattern"
        }
      ]
    },
    {
      "id": "db-s10-q038",
      "prompt": "With cache-aside, a film's price is updated in PostgreSQL, but users still see the old price from Redis. What is a correct way to handle this?",
      "options": [
        {
          "id": "a",
          "text": "Move the price permanently into Redis and delete the column from PostgreSQL."
        },
        {
          "id": "b",
          "text": "Use a short TTL, or let the application delete the key when it updates the price."
        },
        {
          "id": "c",
          "text": "Remove the TTL from the key so that the cached price is kept in Redis forever."
        },
        {
          "id": "d",
          "text": "Nothing is needed: Redis watches PostgreSQL and refreshes the cached key itself."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Options: a short TTL (accept a few seconds of staleness) or invalidate the key (DEL) when the source row changes. Redis never talks to PostgreSQL itself; the application does.",
      "source": "/references/database-session-10-slides.pdf#page=21",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 21,
          "slideNumber": 18,
          "slideTitle": "3.3 The Hard Part: Stale Data and Full Memory"
        }
      ]
    },
    {
      "id": "db-s10-q039",
      "prompt": "Which pairing of Redis eviction policy and behavior (when maxmemory is reached) is correct?",
      "options": [
        {
          "id": "a",
          "text": "allkeys-lru refuses new writes; volatile-ttl drops the least recently used key; noeviction drops a random key."
        },
        {
          "id": "b",
          "text": "allkeys-lru drops keys nearest to expiry; volatile-ttl refuses new writes; noeviction drops the oldest key."
        },
        {
          "id": "c",
          "text": "allkeys-lru wipes the whole database; volatile-ttl removes keys without a TTL; noeviction compresses values."
        },
        {
          "id": "d",
          "text": "allkeys-lru drops the least recently used key; volatile-ttl drops keys nearest to expiry; noeviction refuses writes."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Full memory: set maxmemory and choose a policy. noeviction is for data you cannot lose.",
      "source": "/references/database-session-10-slides.pdf#page=21",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 21,
          "slideNumber": 18,
          "slideTitle": "3.3 The Hard Part: Stale Data and Full Memory"
        }
      ]
    },
    {
      "id": "db-s10-q040",
      "prompt": "Redis holds data that cannot be lost and memory is full. Which eviction policy fits?",
      "options": [
        {
          "id": "a",
          "text": "allkeys-lru, which drops the least recently used key to make room"
        },
        {
          "id": "b",
          "text": "volatile-ttl, which drops the keys that are closest to their expiry"
        },
        {
          "id": "c",
          "text": "noeviction, which refuses new writes instead of dropping any data"
        },
        {
          "id": "d",
          "text": "Any policy works, because Redis never evicts a key before its TTL ends"
        }
      ],
      "correctOptionId": "c",
      "explanation": "noeviction is meant for data you cannot lose; the cost is that writes fail when memory is full.",
      "source": "/references/database-session-10-slides.pdf#page=21",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 21,
          "slideNumber": 18,
          "slideTitle": "3.3 The Hard Part: Stale Data and Full Memory"
        }
      ]
    },
    {
      "id": "db-s10-q041",
      "prompt": "A web application runs on 10 servers behind a load balancer. Any server must be able to read the user's login session on every request, and sessions should expire after 30 minutes of inactivity. Losing a session only means the user logs in again. What fits best?",
      "options": [
        {
          "id": "a",
          "text": "Neo4j, one node per session connected to the user"
        },
        {
          "id": "b",
          "text": "Cassandra, one table per user with consistency level ALL"
        },
        {
          "id": "c",
          "text": "Keep the session in the RAM of the server that handled the login"
        },
        {
          "id": "d",
          "text": "Redis, one Hash per session with a TTL of 30 minutes"
        }
      ],
      "correctOptionId": "d",
      "explanation": "Session store: shared by all servers, read on every request (must be fast), loss acceptable. Redis Hash + EXPIRE (TTL is per key).",
      "source": "/references/database-session-10-slides.pdf#page=22",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 22,
          "slideNumber": 19,
          "slideTitle": "3.4 Session Store"
        }
      ]
    },
    {
      "id": "db-s10-q042",
      "prompt": "What does 'sliding expiry' of a session mean, and how is it done?",
      "options": [
        {
          "id": "a",
          "text": "Each request reads the session and renews its TTL, so it expires after 30 minutes of inactivity."
        },
        {
          "id": "b",
          "text": "The session expires exactly 30 minutes after the login, whatever the user does in the meantime."
        },
        {
          "id": "c",
          "text": "The session is moved from one Redis server to another every 30 minutes to balance the load."
        },
        {
          "id": "d",
          "text": "The session is copied into PostgreSQL at the moment when its TTL finally reaches zero by default."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Every request: read the session and EXPIRE again.",
      "source": "/references/database-session-10-slides.pdf#page=22",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 22,
          "slideNumber": 19,
          "slideTitle": "3.4 Session Store"
        }
      ]
    },
    {
      "id": "db-s10-q043",
      "prompt": "A session is stored as a Redis Hash with several fields. Which statement about its expiry is correct?",
      "options": [
        {
          "id": "a",
          "text": "Each field has its own TTL, so the cart field can expire before the customer name does."
        },
        {
          "id": "b",
          "text": "A Hash can never expire, because only String values are allowed to have a TTL attached."
        },
        {
          "id": "c",
          "text": "The TTL of every Hash is set automatically to 1800 seconds when the Hash is created."
        },
        {
          "id": "d",
          "text": "The TTL belongs to the key, not to a field, so the whole Hash expires together."
        }
      ],
      "correctOptionId": "d",
      "explanation": "For a Hash you need a separate EXPIRE command; the TTL belongs to the key.",
      "source": "/references/database-session-10-slides.pdf#page=43",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 43,
          "slideNumber": 38,
          "slideTitle": "5.8 Part B: Solutions (L6-L7)"
        }
      ]
    },
    {
      "id": "db-s10-q044",
      "prompt": "How do LLM chat applications use Redis and a document database together, according to the lecture?",
      "options": [
        {
          "id": "a",
          "text": "Redis keeps the full history forever, and the document database stores only the TTL values."
        },
        {
          "id": "b",
          "text": "Redis keeps recent conversations with a TTL; the full history goes to a document database."
        },
        {
          "id": "c",
          "text": "Redis stores the model weights, and the document database stores only the user questions."
        },
        {
          "id": "d",
          "text": "Both databases store the same messages with the same TTL, which gives double safety."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Polyglot persistence in an AI setting: Redis for recent context, a document store (Session 9) for the permanent history.",
      "source": "/references/database-session-10-slides.pdf#page=22",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 22,
          "slideNumber": 19,
          "slideTitle": "3.4 Session Store"
        }
      ]
    },
    {
      "id": "db-s10-q045",
      "prompt": "Which workloads are a good fit for Redis?",
      "options": [
        {
          "id": "a",
          "text": "The only copy of money and order data, complex relationships, and ad-hoc queries on any field."
        },
        {
          "id": "b",
          "text": "A cache in front of a slow database, sessions, counters, rate limiting, leaderboards, locks, queues."
        },
        {
          "id": "c",
          "text": "Data that is much larger than RAM, plus large reports that read every row of a big table."
        },
        {
          "id": "d",
          "text": "Multi-table transactions with foreign keys, and ad-hoc JOINs between several large tables by default."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Good fit: cache, sessions/carts/tokens, counters, rate limiting, leaderboards, locks, queues, feature store.",
      "source": "/references/database-session-10-slides.pdf#page=23",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 23,
          "slideNumber": 20,
          "slideTitle": "3.5 When to Choose Redis"
        }
      ]
    },
    {
      "id": "db-s10-q046",
      "prompt": "Which situations are a poor fit for Redis?",
      "options": [
        {
          "id": "a",
          "text": "Caching a slow query, storing user sessions, counting events and holding short-lived locks."
        },
        {
          "id": "b",
          "text": "A leaderboard that is updated thousands of times per second by many different players at once."
        },
        {
          "id": "c",
          "text": "A queue of jobs in which each job is read only once and then removed from the queue by a worker."
        },
        {
          "id": "d",
          "text": "Data larger than RAM, ad-hoc queries on any field, being the only copy of critical data."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Poor fit: larger than RAM, ad-hoc queries like 'customers in Japan who rented a PG film', critical sole copy (money, orders), complex relationships and transactions.",
      "source": "/references/database-session-10-slides.pdf#page=23",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 23,
          "slideNumber": 20,
          "slideTitle": "3.5 When to Choose Redis"
        }
      ]
    },
    {
      "id": "db-s10-q047",
      "prompt": "Where does Redis usually sit in an architecture, according to the key message of the lecture?",
      "options": [
        {
          "id": "a",
          "text": "Next to PostgreSQL or MongoDB, not instead of them: polyglot persistence."
        },
        {
          "id": "b",
          "text": "Instead of PostgreSQL, because it is faster and stores every kind of data well."
        },
        {
          "id": "c",
          "text": "Instead of MongoDB, because a Hash can fully replace a document with nested data."
        },
        {
          "id": "d",
          "text": "Inside PostgreSQL itself, where it is installed as a built-in type of index."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Redis holds the hot data (cache, sessions, leaderboards), while the system of record stays in another database.",
      "source": "/references/database-session-10-slides.pdf#page=23",
      "topic": "TTL, caching and sessions",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 23,
          "slideNumber": 20,
          "slideTitle": "3.5 When to Choose Redis"
        }
      ]
    },
    {
      "id": "db-s10-q048",
      "prompt": "Which problems does Cassandra solve?",
      "options": [
        {
          "id": "a",
          "text": "Microsecond latency for a small hot dataset that fits entirely in the RAM of one machine."
        },
        {
          "id": "b",
          "text": "Multi-table ACID transactions with foreign keys that run safely on a single database server with one writer."
        },
        {
          "id": "c",
          "text": "Data larger than one machine and RAM, huge write rates, and surviving server or data center failures."
        },
        {
          "id": "d",
          "text": "Traversals over relationships of unknown depth, such as friends of friends of friends in a social network."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Cassandra is for billions of events and petabytes, with high write throughput and availability.",
      "source": "/references/database-session-10-slides.pdf#page=25",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 25,
          "slideNumber": 21,
          "slideTitle": "4.1 The Problem Cassandra Solves"
        }
      ]
    },
    {
      "id": "db-s10-q049",
      "prompt": "Which comparison between Redis and Cassandra matches the lecture?",
      "options": [
        {
          "id": "a",
          "text": "Redis: disk, PBs, masterless ring. Cassandra: RAM, GBs, primary + replicas, microsecond latency as a rule."
        },
        {
          "id": "b",
          "text": "Both are in-memory stores with a few GBs of data; they differ only in the query language."
        },
        {
          "id": "c",
          "text": "Redis: masterless ring, CQL queries. Cassandra: one thread, commands that work by key only."
        },
        {
          "id": "d",
          "text": "Redis: RAM, GBs, microsecond latency, primary + replicas. Cassandra: disk, TBs-PBs, masterless ring."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Slide 4.1: Redis is the RAM, low-latency store; Cassandra the disk-based, write-heavy, always-up store. Redis: commands by key; Cassandra: CQL (SQL-like), by partition key.",
      "source": "/references/database-session-10-slides.pdf#page=25",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 25,
          "slideNumber": 21,
          "slideTitle": "4.1 The Problem Cassandra Solves"
        }
      ]
    },
    {
      "id": "db-s10-q050",
      "prompt": "How does the wide-column data model organize a table?",
      "options": [
        {
          "id": "a",
          "text": "A table is one large sorted file, and each of its columns is stored in a separate partition."
        },
        {
          "id": "b",
          "text": "Many partitions per table; a partition holds one partition key's rows, sorted by clustering key."
        },
        {
          "id": "c",
          "text": "A table is a set of documents; the partition key is the _id and the rows are never sorted."
        },
        {
          "id": "d",
          "text": "A table is a graph of nodes, and the clustering key is a relationship between two partitions."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Think of it as a key-value store whose value is a sorted table ('wide' = a partition can hold millions of rows).",
      "source": "/references/database-session-10-slides.pdf#page=26",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 26,
          "slideNumber": 22,
          "slideTitle": "4.2 The Wide-Column Data Model"
        }
      ]
    },
    {
      "id": "db-s10-q051",
      "prompt": "Why is a range read inside one Cassandra partition efficient?",
      "options": [
        {
          "id": "a",
          "text": "The range is computed from the hash of the clustering key on every node of the whole ring."
        },
        {
          "id": "b",
          "text": "Cassandra builds a temporary B-Tree for every range query before it starts reading rows."
        },
        {
          "id": "c",
          "text": "Rows in a partition are sorted by the clustering key, so a range read is one sequential read."
        },
        {
          "id": "d",
          "text": "All rows of the table are kept in RAM in sorted order, so the disk is never touched."
        }
      ],
      "correctOptionId": "c",
      "explanation": "The partition key decides the node; the clustering key gives the order inside the partition.",
      "source": "/references/database-session-10-slides.pdf#page=26",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 26,
          "slideNumber": 22,
          "slideTitle": "4.2 The Wide-Column Data Model"
        }
      ]
    },
    {
      "id": "db-s10-q052",
      "prompt": "In a Cassandra table, what are the roles of the partition key and the clustering key?",
      "options": [
        {
          "id": "a",
          "text": "Partition key chooses the nodes; clustering key sorts rows inside the partition."
        },
        {
          "id": "b",
          "text": "Partition key sorts rows inside the partition; clustering key chooses the nodes."
        },
        {
          "id": "c",
          "text": "Both keys only define secondary indexes and do not affect where data is stored."
        },
        {
          "id": "d",
          "text": "The clustering key is a foreign key to another table and is used to run JOINs."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Partition key -> which node(s) store the rows. Clustering key -> the sort order inside the partition (and row uniqueness).",
      "source": "/references/database-session-10-slides.pdf#page=26",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 26,
          "slideNumber": 22,
          "slideTitle": "4.2 The Wide-Column Data Model"
        }
      ]
    },
    {
      "id": "db-s10-q053",
      "prompt": "In a table whose primary key is a partition key followed by the clustering columns rental_date and rental_id, why is rental_id included?",
      "options": [
        {
          "id": "a",
          "text": "Clustering columns order the rows in a partition and make them unique, as many rentals share a date."
        },
        {
          "id": "b",
          "text": "It decides which node stores the partition, so that the data is spread evenly over the ring."
        },
        {
          "id": "c",
          "text": "It is a foreign key that lets Cassandra JOIN this table with the separate rentals table."
        },
        {
          "id": "d",
          "text": "It creates a secondary index, so that any other column of the table can be filtered without ALLOW FILTERING."
        }
      ],
      "correctOptionId": "a",
      "explanation": "In the CQL example PRIMARY KEY ((customer_id), rental_date, rental_id): the first part decides the node; the rest orders and identifies the rows.",
      "source": "/references/database-session-10-slides.pdf#page=29",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 29,
          "slideNumber": 25,
          "slideTitle": "4.5 Query-First Design in CQL"
        }
      ]
    },
    {
      "id": "db-s10-q054",
      "prompt": "Which statement about Cassandra (wide-column) and ClickHouse/Parquet (columnar) is correct?",
      "options": [
        {
          "id": "a",
          "text": "ClickHouse is built for single-row updates by key; Cassandra for full-table sums."
        },
        {
          "id": "b",
          "text": "Wide-column and columnar are simply two names for exactly the same storage format."
        },
        {
          "id": "c",
          "text": "Cassandra serves one partition's rows fast; full-table SUM suits a columnar store."
        },
        {
          "id": "d",
          "text": "Cassandra is a columnar store, so it is the best choice for SUM over billions of rows."
        }
      ],
      "correctOptionId": "c",
      "explanation": "'Column family' is a historical name. Cassandra stores partitions row by row (OLTP by key); columnar stores keep each column together (OLAP aggregates).",
      "source": "/references/database-session-10-slides.pdf#page=27",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 27,
          "slideNumber": 23,
          "slideTitle": "4.3 Misconception: Wide-Column = Columnar"
        }
      ]
    },
    {
      "id": "db-s10-q055",
      "prompt": "Where does the name 'column family' come from, and what does it say about Cassandra?",
      "options": [
        {
          "id": "a",
          "text": "A historical name from Google Bigtable; Cassandra is not a column store, so full-table SUM is slow."
        },
        {
          "id": "b",
          "text": "It means Cassandra stores every column in its own file, which makes a full-table SUM fast as a rule."
        },
        {
          "id": "c",
          "text": "It is the official name of the clustering key, which groups several columns into one family."
        },
        {
          "id": "d",
          "text": "It means Cassandra tables are tied to each other by foreign keys, like families of tables."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Wide-column (Cassandra, HBase): the unit is a partition of rows. Columnar (Parquet, ClickHouse): the unit is the column.",
      "source": "/references/database-session-10-slides.pdf#page=27",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 27,
          "slideNumber": 23,
          "slideTitle": "4.3 Misconception: Wide-Column = Columnar"
        }
      ]
    },
    {
      "id": "db-s10-q056",
      "prompt": "Which statement describes Cassandra's cluster architecture?",
      "options": [
        {
          "id": "a",
          "text": "All nodes are equal; any node can coordinate a request, so there is no failover."
        },
        {
          "id": "b",
          "text": "Data is split by ranges of the clustering key, managed by a central config server."
        },
        {
          "id": "c",
          "text": "Every node stores a full copy of all data, so the cluster cannot grow past one disk."
        },
        {
          "id": "d",
          "text": "One primary node accepts all writes, while the replicas only serve read requests."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Cassandra is a masterless ring: token = hash(partition key); every node is equal and can coordinate; adding a node moves little data (consistent hashing).",
      "source": "/references/database-session-10-slides.pdf#page=28",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 28,
          "slideNumber": 24,
          "slideTitle": "4.4 The Ring: No Master"
        }
      ]
    },
    {
      "id": "db-s10-q057",
      "prompt": "With replication factor RF = 3, how are the replicas of a partition placed on the ring?",
      "options": [
        {
          "id": "a",
          "text": "The clustering key picks the three nodes that currently have the most free disk space left."
        },
        {
          "id": "b",
          "text": "One primary node stores the data and two standby nodes copy it only after a failure occurs as a rule."
        },
        {
          "id": "c",
          "text": "Hash the partition key to a token; the first node clockwise owns it, the next RF - 1 are replicas."
        },
        {
          "id": "d",
          "text": "Each of the three nodes stores one third of the rows that belong to that one partition."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Slide 4.4: token = hash(partition key) (Murmur3, -2^63 to 2^63); first node clockwise owns it; next RF-1 nodes hold replicas.",
      "source": "/references/database-session-10-slides.pdf#page=28",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 28,
          "slideNumber": 24,
          "slideTitle": "4.4 The Ring: No Master"
        }
      ]
    },
    {
      "id": "db-s10-q058",
      "prompt": "What happens when a new node is added to a Cassandra ring?",
      "options": [
        {
          "id": "a",
          "text": "All data in the cluster is reshuffled, so the whole cluster is unavailable in the meantime."
        },
        {
          "id": "b",
          "text": "It takes over part of the ring, and little data moves thanks to consistent hashing."
        },
        {
          "id": "c",
          "text": "A primary node is elected, and it re-sorts all of the partitions by their clustering key."
        },
        {
          "id": "d",
          "text": "Nothing happens until an administrator rewrites every primary key in the existing tables."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Consistent hashing is what makes scaling out cheap.",
      "source": "/references/database-session-10-slides.pdf#page=28",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 28,
          "slideNumber": 24,
          "slideTitle": "4.4 The Ring: No Master"
        }
      ]
    },
    {
      "id": "db-s10-q059",
      "prompt": "How does the Cassandra ring connect to Session 8 (CAP and sharding)?",
      "options": [
        {
          "id": "a",
          "text": "It is range sharding with a single leader node, the CP design from the CAP slide."
        },
        {
          "id": "b",
          "text": "It is a single-node database that uses neither sharding nor any replication at all."
        },
        {
          "id": "c",
          "text": "It is a CA design, because a network partition can never occur inside a ring."
        },
        {
          "id": "d",
          "text": "It is hash sharding with leaderless replication, the AP design from the CAP slide."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Link to Session 8: no master, any node can coordinate, availability favored by default.",
      "source": "/references/database-session-10-slides.pdf#page=28",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 28,
          "slideNumber": 24,
          "slideTitle": "4.4 The Ring: No Master"
        }
      ]
    },
    {
      "id": "db-s10-q060",
      "prompt": "Which design recipe does the lecture give for Cassandra tables?",
      "options": [
        {
          "id": "a",
          "text": "Normalize the entities to 3NF first and let JOINs answer whatever query is asked later on."
        },
        {
          "id": "b",
          "text": "Make one table per entity and add a secondary index for each of the queries that are needed."
        },
        {
          "id": "c",
          "text": "Write the queries first, make one table per query, and use the WHERE column as the partition key."
        },
        {
          "id": "d",
          "text": "Make a single wide table and run every query on it with the ALLOW FILTERING option."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Query-first design: 'the name says the query'.",
      "source": "/references/database-session-10-slides.pdf#page=29",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 29,
          "slideNumber": 25,
          "slideTitle": "4.5 Query-First Design in CQL"
        }
      ]
    },
    {
      "id": "db-s10-q061",
      "prompt": "Why is film_title copied into a rentals-by-customer table in the Cassandra example?",
      "options": [
        {
          "id": "a",
          "text": "Cassandra has no JOINs, so data is denormalized to let one query read a single partition."
        },
        {
          "id": "b",
          "text": "The film table has no primary key, so its title cannot be referenced from another table."
        },
        {
          "id": "c",
          "text": "Cassandra compresses repeated titles very well, so copies take less disk space than keys."
        },
        {
          "id": "d",
          "text": "The clustering key of every table must be a text column, and the title is the only one."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Denormalization is intended: disk is cheap, scans are not.",
      "source": "/references/database-session-10-slides.pdf#page=29",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 29,
          "slideNumber": 25,
          "slideTitle": "4.5 Query-First Design in CQL"
        }
      ]
    },
    {
      "id": "db-s10-q062",
      "prompt": "Which kinds of queries work well in Cassandra?",
      "options": [
        {
          "id": "a",
          "text": "A filter on any non-key column, such as the film title of a table keyed by customer."
        },
        {
          "id": "b",
          "text": "A JOIN of two tables on a column that both of the tables have in common."
        },
        {
          "id": "c",
          "text": "A full-table SUM that visits every partition on every node of the cluster."
        },
        {
          "id": "d",
          "text": "A filter on the partition key, optionally with a range on the clustering key."
        }
      ],
      "correctOptionId": "d",
      "explanation": "A query on a column that is not the partition key is refused unless ALLOW FILTERING is used.",
      "source": "/references/database-session-10-slides.pdf#page=30",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 30,
          "slideNumber": 26,
          "slideTitle": "4.6 What Works and What Does Not"
        }
      ]
    },
    {
      "id": "db-s10-q063",
      "prompt": "What does ALLOW FILTERING do, and why should it be avoided?",
      "options": [
        {
          "id": "a",
          "text": "It builds a secondary index on the fly and so makes the query faster from then onwards."
        },
        {
          "id": "b",
          "text": "It forces a scan of every partition on every node, like a Seq Scan over the whole cluster."
        },
        {
          "id": "c",
          "text": "It filters the result only on the client side, so the cluster itself pays no cost at all."
        },
        {
          "id": "d",
          "text": "It makes Cassandra read from a single replica only, to save time on every read request."
        }
      ],
      "correctOptionId": "b",
      "explanation": "The error 'might involve data filtering' protects you from scanning the whole cluster.",
      "source": "/references/database-session-10-slides.pdf#page=30",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 30,
          "slideNumber": 26,
          "slideTitle": "4.6 What Works and What Does Not"
        }
      ]
    },
    {
      "id": "db-s10-q064",
      "prompt": "A new query 'who rented film X, newest first?' is needed in addition to 'a customer's rentals'. What does the lecture recommend?",
      "options": [
        {
          "id": "a",
          "text": "Add a secondary index on the first table and run the new query on it with ALLOW FILTERING."
        },
        {
          "id": "b",
          "text": "Create a new table for the new query, and let the application write each rental to both tables."
        },
        {
          "id": "c",
          "text": "Create a JOIN view in Cassandra that links the two tables on the film and customer columns."
        },
        {
          "id": "d",
          "text": "Keep one table only and sort the result in the application after reading all of its rows."
        }
      ],
      "correctOptionId": "b",
      "explanation": "New query = new table. Duplication is intended; an INSERT on an existing key overwrites it (upsert).",
      "source": "/references/database-session-10-slides.pdf#page=31",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 31,
          "slideNumber": 27,
          "slideTitle": "4.7 New Query = New Table"
        }
      ]
    },
    {
      "id": "db-s10-q065",
      "prompt": "How does the lecture compare the modelling styles of PostgreSQL and Cassandra?",
      "options": [
        {
          "id": "a",
          "text": "PostgreSQL: many tables, one for each query. Cassandra: one normalized model for many queries as a rule."
        },
        {
          "id": "b",
          "text": "Both use one normalized model for all queries; only the query language is different between them."
        },
        {
          "id": "c",
          "text": "Both keep one table for each query, but only PostgreSQL has no support for JOINs at all."
        },
        {
          "id": "d",
          "text": "PostgreSQL: one normalized model serves many queries. Cassandra: many tables, each serving one query."
        }
      ],
      "correctOptionId": "d",
      "explanation": "This is the Session 9 idea again: design for the queries you know.",
      "source": "/references/database-session-10-slides.pdf#page=31",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 31,
          "slideNumber": 27,
          "slideTitle": "4.7 New Query = New Table"
        }
      ]
    },
    {
      "id": "db-s10-q066",
      "prompt": "Why can Cassandra accept very high write rates?",
      "options": [
        {
          "id": "a",
          "text": "A write is appended to a commit log and a memtable, with no read or in-place update."
        },
        {
          "id": "b",
          "text": "Every write updates its B-Tree page on disk in place, which is very fast on SSD."
        },
        {
          "id": "c",
          "text": "Each write reads the old row first to check constraints, so no compaction is needed."
        },
        {
          "id": "d",
          "text": "Writes stay only in RAM and are never written to disk, so nothing slows them down."
        }
      ],
      "correctOptionId": "a",
      "explanation": "LSM write path: append to commit log + insert into memtable, then ack. Later flush to immutable SSTables and compaction. No read, no in-place update.",
      "source": "/references/database-session-10-slides.pdf#page=32",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 32,
          "slideNumber": 28,
          "slideTitle": "4.8 Why Writes Are Fast: The LSM Write Path"
        }
      ]
    },
    {
      "id": "db-s10-q067",
      "prompt": "Which order describes the LSM write path in Cassandra?",
      "options": [
        {
          "id": "a",
          "text": "Append to the commit log, insert into the memtable and ack, flush to an SSTable, compact later."
        },
        {
          "id": "b",
          "text": "Insert into an SSTable, update the B-Tree in place, then append to the commit log afterwards."
        },
        {
          "id": "c",
          "text": "Insert into the memtable, wait for the compaction to finish, then write to the commit log as a rule."
        },
        {
          "id": "d",
          "text": "Read the old row, update it in place on the disk, then flush the memtable to the commit log."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Commit log (sequential, durability like WAL) -> memtable (RAM, sorted) -> flush to SSTable -> compaction (merge, drop old).",
      "source": "/references/database-session-10-slides.pdf#page=32",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 32,
          "slideNumber": 28,
          "slideTitle": "4.8 Why Writes Are Fast: The LSM Write Path"
        }
      ]
    },
    {
      "id": "db-s10-q068",
      "prompt": "What is the cost of the LSM design for reads, and what helps?",
      "options": [
        {
          "id": "a",
          "text": "A read must always rewrite the SSTable it uses, so reads are slower than writes by design."
        },
        {
          "id": "b",
          "text": "A read is impossible until a compaction has finished merging every SSTable of the table as a rule."
        },
        {
          "id": "c",
          "text": "A read may check several SSTables, and Bloom filters help skip those that cannot hold the key."
        },
        {
          "id": "d",
          "text": "A read always goes through the commit log, which is the reason why reads are sequential."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Compaction merges SSTables and drops old values to keep the number of files small.",
      "source": "/references/database-session-10-slides.pdf#page=32",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 32,
          "slideNumber": 28,
          "slideTitle": "4.8 Why Writes Are Fast: The LSM Write Path"
        }
      ]
    },
    {
      "id": "db-s10-q069",
      "prompt": "With RF = 3, which description of the Cassandra consistency levels is correct?",
      "options": [
        {
          "id": "a",
          "text": "ONE needs 3 replicas (strongest), QUORUM needs 2 (majority), ALL needs 1 (fastest, may be stale) as a rule."
        },
        {
          "id": "b",
          "text": "ONE needs 1 replica and is the strongest level; ALL needs 3 replicas and is the fastest level."
        },
        {
          "id": "c",
          "text": "All three levels need 3 replicas and differ only in the order in which answers are returned."
        },
        {
          "id": "d",
          "text": "ONE: 1 replica (fastest, may be stale); QUORUM: 2 (majority); ALL: 3 (strongest, least available)."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Each request chooses how many replicas must answer.",
      "source": "/references/database-session-10-slides.pdf#page=33",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 33,
          "slideNumber": 29,
          "slideTitle": "4.9 Tunable Consistency"
        }
      ]
    },
    {
      "id": "db-s10-q070",
      "prompt": "A Cassandra keyspace has replication factor N = 3. Which write/read consistency pair guarantees that a read always sees the latest write?",
      "options": [
        {
          "id": "a",
          "text": "Write QUORUM, read ONE"
        },
        {
          "id": "b",
          "text": "Write ALL, read ONE"
        },
        {
          "id": "c",
          "text": "Write ONE, read ONE"
        },
        {
          "id": "d",
          "text": "Write ONE, read QUORUM"
        }
      ],
      "correctOptionId": "b",
      "explanation": "Rule: W + R > N. ALL + ONE = 3 + 1 = 4 > 3 (QUORUM + QUORUM = 2 + 2 also works). ONE + QUORUM = 3 is not > 3; ONE + ONE = 2.",
      "source": "/references/database-session-10-slides.pdf#page=33",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 33,
          "slideNumber": 29,
          "slideTitle": "4.9 Tunable Consistency"
        }
      ]
    },
    {
      "id": "db-s10-q071",
      "prompt": "With RF = 3 and one replica down, which consistency levels still work?",
      "options": [
        {
          "id": "a",
          "text": "Only ALL works, because it contacts every replica."
        },
        {
          "id": "b",
          "text": "ONE and QUORUM still work, but ALL fails."
        },
        {
          "id": "c",
          "text": "All three levels fail until the node is back."
        },
        {
          "id": "d",
          "text": "Only ONE works, because QUORUM needs three replicas."
        }
      ],
      "correctOptionId": "b",
      "explanation": "QUORUM = 2 replicas can still answer when one is down; ALL = 3 replicas cannot.",
      "source": "/references/database-session-10-slides.pdf#page=33",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 33,
          "slideNumber": 29,
          "slideTitle": "4.9 Tunable Consistency"
        }
      ]
    },
    {
      "id": "db-s10-q072",
      "prompt": "How does Cassandra's tunable consistency relate to CAP?",
      "options": [
        {
          "id": "a",
          "text": "It is CP by default, but each query can move toward availability by asking a primary node."
        },
        {
          "id": "b",
          "text": "It is a CA design, so network partitions are not considered anywhere in its behavior."
        },
        {
          "id": "c",
          "text": "It is AP by default, but each query can move toward consistency by asking more replicas."
        },
        {
          "id": "d",
          "text": "It is fixed when the cluster is created and cannot be changed for individual queries."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Link to Session 8: the rule W + R > N makes every read overlap the latest write.",
      "source": "/references/database-session-10-slides.pdf#page=33",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 33,
          "slideNumber": 29,
          "slideTitle": "4.9 Tunable Consistency"
        }
      ]
    },
    {
      "id": "db-s10-q073",
      "prompt": "A smart-city project has 2 million sensors, each sending one reading per second for years. The system must survive the loss of a whole data center, and the main query is 'readings of sensor X on day D, newest first'. Which design fits best?",
      "options": [
        {
          "id": "a",
          "text": "Cassandra, partition key (sensor_id, day), clustering by time DESC"
        },
        {
          "id": "b",
          "text": "MongoDB, one document per sensor with an array of all its readings"
        },
        {
          "id": "c",
          "text": "Neo4j, one node per reading linked to the sensor's previous reading"
        },
        {
          "id": "d",
          "text": "Redis, one List per sensor that holds all of its readings in RAM"
        }
      ],
      "correctOptionId": "a",
      "explanation": "Huge write rate, data far bigger than RAM, no single point of failure -> Cassandra. Query-first: partition (sensor_id, day) avoids huge partitions; clustering on time gives the order.",
      "source": "/references/database-session-10-slides.pdf#page=25",
      "topic": "Wide-column stores and Cassandra",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 25,
          "slideNumber": 21,
          "slideTitle": "4.1 The Problem Cassandra Solves"
        }
      ]
    },
    {
      "id": "db-s10-q074",
      "prompt": "Which idea do Redis and Cassandra share, according to the recap of Session 10?",
      "options": [
        {
          "id": "a",
          "text": "Access data by key and design for the query you already know."
        },
        {
          "id": "b",
          "text": "Store what is read together in one JSON document and use \\$lookup for the rest."
        },
        {
          "id": "c",
          "text": "Store relationships as first-class citizens and traverse them with patterns."
        },
        {
          "id": "d",
          "text": "Normalize to 3NF and let the query planner choose the best JOIN order."
        }
      ],
      "correctOptionId": "a",
      "explanation": "'Two databases, one idea: access data by key, design for the query.'",
      "source": "/references/database-session-10-slides.pdf#page=4",
      "topic": "Choosing among NoSQL families",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 4,
          "slideNumber": 4,
          "slideTitle": "Recap: Where are we?"
        }
      ]
    },
    {
      "id": "db-s10-q075",
      "prompt": "In the comparison table, how is the data model of each family described?",
      "options": [
        {
          "id": "a",
          "text": "PostgreSQL: tables, JOINs. MongoDB: documents. Redis / Cassandra: key to structure, partition to rows."
        },
        {
          "id": "b",
          "text": "PostgreSQL: documents. MongoDB: tables and JOINs. Redis / Cassandra: nodes and relationships."
        },
        {
          "id": "c",
          "text": "PostgreSQL: key to structure. MongoDB: partitions of rows. Redis / Cassandra: tables and JOINs."
        },
        {
          "id": "d",
          "text": "PostgreSQL: nodes and edges. MongoDB: key to structure. Redis / Cassandra: documents with sub-documents."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Slide 4.10, row 'Model': Tables, JOINs / Documents / Key -> structure and partition -> rows.",
      "source": "/references/database-session-10-slides.pdf#page=34",
      "topic": "Choosing among NoSQL families",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 34,
          "slideNumber": 30,
          "slideTitle": "4.10 Choosing Among the NoSQL Families (so far)"
        }
      ]
    },
    {
      "id": "db-s10-q076",
      "prompt": "In the comparison table, which query capabilities are listed for PostgreSQL, MongoDB and Redis / Cassandra?",
      "options": [
        {
          "id": "a",
          "text": "PostgreSQL: by key only. MongoDB: any query (SQL). Redis / Cassandra: rich queries (MQL, pipeline)."
        },
        {
          "id": "b",
          "text": "All three offer any query, but only PostgreSQL can run them in parallel on several nodes."
        },
        {
          "id": "c",
          "text": "PostgreSQL: any query (SQL). MongoDB: rich queries (MQL, pipeline). Redis / Cassandra: by key only."
        },
        {
          "id": "d",
          "text": "PostgreSQL: rich queries (pipeline). MongoDB: by key only. Redis / Cassandra: any query (SQL)."
        }
      ],
      "correctOptionId": "c",
      "explanation": "The Redis / Cassandra column is highlighted 'By key only' and 'Exact queries'.",
      "source": "/references/database-session-10-slides.pdf#page=34",
      "topic": "Choosing among NoSQL families",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 34,
          "slideNumber": 30,
          "slideTitle": "4.10 Choosing Among the NoSQL Families (so far)"
        }
      ]
    },
    {
      "id": "db-s10-q077",
      "prompt": "In the comparison table, what does each family design its model from?",
      "options": [
        {
          "id": "a",
          "text": "PostgreSQL: exact queries. MongoDB: entities (3NF). Redis / Cassandra: access patterns of documents."
        },
        {
          "id": "b",
          "text": "PostgreSQL: entities (3NF). MongoDB: access patterns. Redis / Cassandra: exact queries known in advance."
        },
        {
          "id": "c",
          "text": "PostgreSQL: access patterns. MongoDB: exact queries. Redis / Cassandra: entities in third normal form."
        },
        {
          "id": "d",
          "text": "All three start from entities in 3NF, and only the storage engine under the data model differs as a rule."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Slide 4.10, row 'Design from': Entities (3NF) / Access patterns / Exact queries.",
      "source": "/references/database-session-10-slides.pdf#page=34",
      "topic": "Choosing among NoSQL families",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 34,
          "slideNumber": 30,
          "slideTitle": "4.10 Choosing Among the NoSQL Families (so far)"
        }
      ]
    },
    {
      "id": "db-s10-q078",
      "prompt": "In the comparison table, how does each family scale?",
      "options": [
        {
          "id": "a",
          "text": "PostgreSQL: sharding. MongoDB: mostly vertical. Redis: linear and masterless. Cassandra: RAM."
        },
        {
          "id": "b",
          "text": "PostgreSQL: linear and masterless. MongoDB: RAM. Redis: mostly vertical. Cassandra: sharding."
        },
        {
          "id": "c",
          "text": "All four scale mostly vertically, because none of them can spread data over several servers."
        },
        {
          "id": "d",
          "text": "PostgreSQL: mostly vertical. MongoDB: sharding. Redis: RAM. Cassandra: linear and masterless."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Slide 4.10, row 'Scale'.",
      "source": "/references/database-session-10-slides.pdf#page=34",
      "topic": "Choosing among NoSQL families",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 34,
          "slideNumber": 30,
          "slideTitle": "4.10 Choosing Among the NoSQL Families (so far)"
        }
      ]
    },
    {
      "id": "db-s10-q079",
      "prompt": "What typical uses does the comparison table list for each family?",
      "options": [
        {
          "id": "a",
          "text": "PostgreSQL: cache and sessions. MongoDB: time series. Redis: reports. Cassandra: transactions and profiles."
        },
        {
          "id": "b",
          "text": "PostgreSQL: logs and events. MongoDB: transactions and reports. Redis: catalogs. Cassandra: cache and sessions."
        },
        {
          "id": "c",
          "text": "PostgreSQL: transactions, reports. MongoDB: catalogs, profiles. Redis: cache, sessions. Cassandra: events, logs."
        },
        {
          "id": "d",
          "text": "All four are used for the same workload, and the choice depends only on price and the vendor's licence as a rule."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Slide 4.10, row 'Typical use'.",
      "source": "/references/database-session-10-slides.pdf#page=34",
      "topic": "Choosing among NoSQL families",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 34,
          "slideNumber": 30,
          "slideTitle": "4.10 Choosing Among the NoSQL Families (so far)"
        }
      ]
    },
    {
      "id": "db-s10-q080",
      "prompt": "The comparison table marks the Redis / Cassandra column with 'AP > CP'. What does this mean?",
      "options": [
        {
          "id": "a",
          "text": "In CAP terms they favor availability over consistency, unlike consistency-first systems."
        },
        {
          "id": "b",
          "text": "They favor consistency over availability, so they stop answering during a network partition."
        },
        {
          "id": "c",
          "text": "They give up partition tolerance, which is why they cannot be spread over several servers."
        },
        {
          "id": "d",
          "text": "They always provide both consistency and availability, so the partition case never arises."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Link to Session 8: Cassandra is a masterless ring (AP by default, with tunable consistency).",
      "source": "/references/database-session-10-slides.pdf#page=34",
      "topic": "Choosing among NoSQL families",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 34,
          "slideNumber": 30,
          "slideTitle": "4.10 Choosing Among the NoSQL Families (so far)"
        }
      ]
    },
    {
      "id": "db-s10-q081",
      "prompt": "A payment system moves money between accounts. A transfer must debit one account and credit another together, and every transfer must reference a valid account. Which database fits best?",
      "options": [
        {
          "id": "a",
          "text": "Cassandra, using consistency level ONE for speed"
        },
        {
          "id": "b",
          "text": "Redis, because every single INCR command is atomic"
        },
        {
          "id": "c",
          "text": "PostgreSQL, with ACID transactions and foreign keys"
        },
        {
          "id": "d",
          "text": "MongoDB, embedding both accounts in each transfer"
        }
      ],
      "correctOptionId": "c",
      "explanation": "Banking ledgers need multi-entity ACID transactions and integrity rules (FK, CHECK). This is a poor fit for MongoDB/Redis/Cassandra and a classic fit for an RDBMS.",
      "source": "/references/database-session-10-slides.pdf#page=34",
      "topic": "Choosing among NoSQL families",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 34,
          "slideNumber": 30,
          "slideTitle": "4.10 Choosing Among the NoSQL Families (so far)"
        }
      ]
    },
    {
      "id": "db-s10-q082",
      "prompt": "A DVD rental company needs: (1) rentals and payments with full integrity, (2) a fast home-page cache and user sessions, (3) billions of click and view events. Which combination is most appropriate?",
      "options": [
        {
          "id": "a",
          "text": "(1) Redis, (2) Cassandra, (3) PostgreSQL"
        },
        {
          "id": "b",
          "text": "(1) Neo4j, (2) MongoDB, (3) Redis"
        },
        {
          "id": "c",
          "text": "(1) PostgreSQL, (2) Redis, (3) Cassandra"
        },
        {
          "id": "d",
          "text": "(1) Cassandra, (2) PostgreSQL, (3) Redis"
        }
      ],
      "correctOptionId": "c",
      "explanation": "Polyglot persistence: each database for what it does best. PostgreSQL for transactions, Redis for cache/sessions, Cassandra for huge event streams.",
      "source": "/references/database-session-10-slides.pdf#page=34",
      "topic": "Choosing among NoSQL families",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 34,
          "slideNumber": 30,
          "slideTitle": "4.10 Choosing Among the NoSQL Families (so far)"
        }
      ]
    },
    {
      "id": "db-s10-q083",
      "prompt": "In the real dvdrental architecture shown on slide 4.10, what is each database used for?",
      "options": [
        {
          "id": "a",
          "text": "PostgreSQL: click and view events. Redis: rentals and payments. Cassandra: home-page cache and sessions."
        },
        {
          "id": "b",
          "text": "PostgreSQL: sessions and leaderboard. Redis: billions of click events. Cassandra: rentals and payments as a rule."
        },
        {
          "id": "c",
          "text": "PostgreSQL holds everything, and Redis and Cassandra are only used as read-only backups of it."
        },
        {
          "id": "d",
          "text": "PostgreSQL: rentals, payments. Redis: home-page cache, sessions, leaderboard. Cassandra: click and view events."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Polyglot persistence: PostgreSQL (rentals, payments) + Redis (cache of the home page, sessions, leaderboard) + Cassandra (every click and view event for analytics, billions of rows).",
      "source": "/references/database-session-10-slides.pdf#page=34",
      "topic": "Choosing among NoSQL families",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB10_Redis_Cassandra.pdf",
          "pdfPage": 34,
          "slideNumber": 30,
          "slideTitle": "4.10 Choosing Among the NoSQL Families (so far)"
        }
      ]
    }
  ]
};

# Session 10: NoSQL II: Key-Value (Redis) and Wide-Column (Cassandra)

Source: **DB10_Redis_Cassandra.pdf** (45 physical PDF pages).

**Questions: 83**. Each question has exactly one correct option. Answer explanations and page citations are included for Study Hub.

## Topic coverage

- Key-value stores and Redis: 12 questions
- Redis data types: 20 questions
- TTL, caching and sessions: 15 questions
- Wide-column stores and Cassandra: 26 questions
- Choosing among NoSQL families: 10 questions

## Key-value stores and Redis

### Q01. What can a pure key-value store such as Redis do with a value, and how can data be queried?

A. It parses every value, so you can filter on any inner field and JOIN two values through a secondary index.
B. It finds data by key or by any field of the value, using a B-Tree index that is built automatically.
C. It does not understand the value; data is found by key only, in O(1), with no WHERE, JOIN or secondary index.
D. It requires every value to be a row with a fixed schema, so it can validate it and run GROUP BY in most cases.

**Answer: C**
**Explanation:** A key-value store is a giant persistent dictionary: the only query is the SQL-analogy SELECT value FROM kv WHERE key = ?. Examples: Redis, DynamoDB, Memcached, etcd, RocksDB.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 6.

### Q02. Which list contains only key-value stores according to the lecture?

A. Redis, Amazon DynamoDB, Memcached, etcd, RocksDB
B. Redis, MongoDB, Cassandra, Neo4j, etcd, Couchbase
C. Memcached, HBase, Couchbase, DynamoDB, Neo4j, Milvus
D. RocksDB, Pinecone, Milvus, Cassandra, Redis, HBase

**Answer: A**
**Explanation:** Slide 1.1 names Redis, Amazon DynamoDB, Memcached, etcd and RocksDB as key-value examples. MongoDB/Couchbase are document stores, Cassandra/HBase wide-column, Neo4j graph.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 6.

### Q03. Which ordering of access times, from fastest to slowest, matches the latency table in the lecture?

A. SSD random read (100 µs), RAM read (100 ns), HDD seek (10 ms), network in the same data center (0.5 ms)
B. RAM read (100 ns), network in the same data center (0.5 ms), SSD random read (100 µs), HDD seek (10 ms)
C. HDD seek (10 ms), SSD random read (100 µs), network in the same data center (0.5 ms), RAM read (100 ns)
D. RAM read (100 ns), SSD random read (100 µs), network in the same data center (0.5 ms), HDD seek (10 ms)

**Answer: D**
**Explanation:** RAM 100 ns < SSD 100 µs < network 0.5 ms < HDD 10 ms. This is why keeping all data in RAM makes Redis so fast.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 7.

### Q04. What is the price of keeping all Redis data in RAM, according to the lecture?

A. Every write is lost at once, so each command must be repeated on a disk copy of the data as a rule.
B. RAM costs 10-50 times more than SSD and is limited in size, so Redis holds the hot data only.
C. RAM forces Redis to run many threads, so row locks make each command slower than on an SSD.
D. RAM is cheaper than SSD but slower, so Redis can store more data than a disk-based database.

**Answer: B**
**Explanation:** Cost and size are the trade-off: Redis is used for hot data, with the full data kept in a database such as PostgreSQL.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 7.

### Q05. Which combination best explains why Redis answers in under 1 millisecond?

A. Each value is stored by column, so only the needed fields are ever read from disk.
B. Data is compressed on SSD, and a cost-based query planner picks the best index.
C. Many worker threads with fine-grained row locks execute all commands in parallel.
D. Data lives in RAM, operations are simple key lookups, and one thread needs no locks.

**Answer: D**
**Explanation:** Redis keeps all data in RAM, runs simple hash lookups (no planner) and uses a single-threaded event loop (no locks).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 7.

### Q06. Redis executes commands on a single thread. Which consequence is correct?

A. Every command is atomic without locks, but one slow command blocks all clients.
B. Redis can serve only one client connection at a time, so others must reconnect.
C. Two clients running INCR at the same time may lose an update unless they lock.
D. Slow commands are moved to a background thread automatically, so nothing blocks.

**Answer: A**
**Explanation:** Single thread: each command is atomic for free (e.g. INCR), but one slow command such as KEYS * blocks every other client. Use SCAN.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 7.

### Q07. Which statement about Redis persistence (RDB and AOF) is correct?

A. RDB writes every single command to a log, so it never loses data after a crash.
B. Redis keeps data only in RAM and has no mechanism at all to survive a restart.
C. AOF logs every write; with 'everysec' at most about 1 s is lost, RDB may lose minutes.
D. AOF and RDB cannot be enabled at the same time, so you must choose only one of them.

**Answer: C**
**Explanation:** RDB = periodic snapshot (fast restart, may lose minutes). AOF = log of every write (like WAL); with everysec at most ~1 s is lost. Production usually uses both.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 8.

### Q08. Why do production Redis deployments usually turn on both RDB and AOF?

A. RDB guarantees that no data is ever lost, and AOF is only needed to compress the snapshot file on disk.
B. RDB gives compact snapshots for fast restarts and backups; AOF limits the loss after a crash to about 1 second.
C. AOF is required for the data to live in RAM, and RDB is required for the same data to be read back in most cases.
D. The two files are always identical, so each one is just a safety copy in case the other is deleted.

**Answer: B**
**Explanation:** RDB: fast restart and backups, but may lose minutes. AOF: minimal loss (with appendfsync everysec at most ~1 s). Together they combine both benefits.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 8.

### Q09. To which PostgreSQL mechanism from Session 6 is the Redis Append-Only File (AOF) compared?

A. The buffer pool: hot pages are kept in memory and evicted from it with an LRU policy.
B. The B-Tree index: keys are kept in sorted order so that range reads are fast and cheap.
C. MVCC snapshots: each transaction reads the version of a row that was valid when it started.
D. The write-ahead log (WAL): each write is appended to a log that is replayed after a restart.

**Answer: D**
**Explanation:** AOF appends every write command to a log and replays it on restart, the same idea as WAL.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 8.

### Q10. Redis has no tables. What plays the role of the schema, and which naming convention does the lecture recommend?

A. The key name is the schema; the convention is object:id:field with colons, for example film:103.
B. A CREATE TABLE statement defines it, and the keys are plain numbers assigned by the server itself.
C. A JSON schema is attached to each database, and the keys are random UUIDs generated by the client.
D. The data type of the value defines it, and keys must be upper-case words without any separator.

**Answer: A**
**Explanation:** Redis has no tables, so the key name carries the structure. Keep keys short but readable.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 9.

### Q11. Why must KEYS pattern never be used in production, and what is the alternative?

A. KEYS deletes all keys that match the pattern, so the safer alternative is to set an EXPIRE on them first.
B. KEYS only works on String values, so the other four data types have to be listed with HGETALL instead.
C. KEYS scans every key and blocks the single thread so other clients wait; SCAN iterates in small steps.
D. KEYS is slower than SCAN only on disk-based databases, and on Redis the two commands behave identically.

**Answer: C**
**Explanation:** Because Redis is single-threaded, a full scan of the keyspace blocks everybody. SCAN is the incremental alternative.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 9.

### Q12. Which principle does the lecture give for designing Redis keys?

A. Normalize the data to 3NF first, then create one key for every row of every table.
B. Use one single key for the whole application and keep all the data inside its value.
C. Pick key names at random, so that the data spreads evenly across the available CPU cores.
D. Design keys from the access pattern: ask which key the application will request.

**Answer: D**
**Explanation:** As in Session 9: model for the questions the application asks. In Redis the question is 'which key will be asked for?'.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 9.

## Redis data types

### Q13. What does it mean that Redis is a 'data structure server'?

A. Redis stores only plain strings, but it converts them into tables whenever a JOIN is requested.
B. Redis knows structures such as Hash, List and Set and runs atomic operations on them, not just strings.
C. Redis compiles every value into a B-Tree so that it can later be searched by any of its fields.
D. Redis servers expose their internal structures to clients, who then modify them without any command.

**Answer: B**
**Explanation:** The five core types and their key commands: String (SET GET INCR), Hash (HSET HGET HGETALL), List (LPUSH LRANGE LTRIM), Set (SADD SISMEMBER SINTER), Sorted Set (ZADD ZINCRBY ZREVRANGE).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 11.

### Q14. Which mapping between a Redis data type and its typical use is correct?

A. String: leaderboard; Hash: lock; List: set of unique tags; Set: ordered feed; Sorted Set: object with fields.
B. String: object with fields; Hash: counter; List: leaderboard; Set: recent feed; Sorted Set: membership test.
C. String: counter or lock; Hash: film fields; List: recent rentals; Set: films rented; Sorted Set: top films.
D. String: films rented; Hash: leaderboard; List: lock; Set: counter; Sorted Set: feed of recent rentals.

**Answer: C**
**Explanation:** The table in 2.1: String ~ str/int, Hash ~ dict, List ~ deque, Set ~ set, Sorted Set ~ dict that is always sorted.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 11.

### Q15. What is the lecture's key message for choosing a Redis data type?

A. Pick the type that makes your most frequent operation a single command.
B. Always use a String that holds a JSON text, because every other type is slower to read.
C. Pick the type that has the most commands, because it offers the most flexibility later.
D. Pick the type that matches the table design that is already used in PostgreSQL.

**Answer: A**
**Explanation:** Choosing the right structure lets Redis do the work atomically in one command.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 11.

### Q16. In SQL, UPDATE ... SET n = n + 1 needs a row lock to be safe. What is the situation with a Redis counter incremented by 1,000 clients at once?

A. INCR is atomic: the single thread makes it safe for free, so no update is lost and no lock is needed.
B. It is unsafe: some of the 1,000 increments are lost unless every client first takes a lock on the key.
C. It is safe only when the counter is a Hash field and each client uses HINCRBY on a different field.
D. It is safe only after AOF is enabled, because the append-only log serializes all of the clients.

**Answer: A**
**Explanation:** Link to Session 5: in Redis the single-threaded execution makes each command atomic for free.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 12.

### Q17. What does the pattern 'set the key only if it does not exist, with an expiry' achieve when used as a lock on a DVD?

A. Every client gets the lock, but each one overwrites the value, so the last client is the holder.
B. The lock stays forever until some client deletes it, so no expiry is needed for the lock at all.
C. Only the first client gets the lock, and the expiry frees it if that client never returns.
D. Redis queues the other clients until the lock is released, like a row lock in PostgreSQL does.

**Answer: C**
**Explanation:** SET key value NX EX 30: NX = only if Not eXists, EX = expire after 30 s. A second client gets (nil).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 12.

### Q18. Which limitation of a Redis Hash is pointed out in the lecture?

A. A Hash holds only one field, so an object with several attributes needs one separate key per field.
B. A Hash is flat: its values are strings and it has no nested objects, unlike a MongoDB document.
C. A Hash cannot be modified after creation, so every change needs the whole object to be rewritten.
D. A Hash cannot store numbers, so counters must always be kept in a separate String value instead.

**Answer: B**
**Explanation:** Hash = an object with fields; values are strings (numbers work with HINCRBY) and the structure is flat.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 13.

### Q19. A film object is stored in Redis. Why is a Hash usually better than one JSON String?

A. A Hash can hold nested objects at any depth, exactly like a MongoDB document can.
B. One field can be read or changed atomically, without rewriting the whole object.
C. A Hash is indexed automatically, so films can be searched by any of its fields.
D. Each field inside a Hash can have its own TTL, so fields expire independently.

**Answer: B**
**Explanation:** A Hash lets you read or change one field atomically (HGET, HINCRBY). A JSON String must be read, parsed and written back for every change. A Hash is flat, though.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 13.

### Q20. What are the properties of a Redis List, and what is it typically used for?

A. An unordered group of unique members with O(1) membership tests; used for tags and recommendations.
B. A collection sorted by a score that is kept for each member; used mostly for leaderboards and rankings.
C. A single value of up to 512 MB that may hold text, numbers or an image; used for counters and locks.
D. An ordered linked list with duplicates, O(1) push/pop at both ends; used for feeds and job queues.

**Answer: D**
**Explanation:** Lists keep insertion order and allow duplicates (a customer can rent the same film twice on the same day).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 14.

### Q21. How can a Redis List be kept as a 'last N items' list for a customer's recent rentals?

A. Store each rental under a separate key and delete the oldest keys with a job that runs every night.
B. Use a Set instead, because a Set automatically keeps only the N newest members that were added to it.
C. Push each new item on the left, then trim the list to N elements so that older items drop out.
D. Use a String and append each rental to it, because a String drops old text when it reaches N bytes.

**Answer: C**
**Explanation:** LPUSH + LTRIM = a capped list ('last N items').
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 14.

### Q22. Which statement about a Redis Set is correct?

A. No order, no duplicates, O(1) membership tests; SINTER, SUNION, SDIFF match INTERSECT, UNION, EXCEPT.
B. It keeps insertion order and allows duplicates, and a membership test has to scan all of the members.
C. It stores a score for every member and is always sorted by that score when the members are listed.
D. It can hold numbers only, and SINTER, SUNION, SDIFF correspond to JOIN, GROUP BY, HAVING in SQL.

**Answer: A**
**Explanation:** Set algebra on Sets is the Redis counterpart of SQL set operators.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 15.

### Q23. Why does the lecture call the intersection of two customers' rented-film sets a 'recommendation signal'?

A. Redis automatically trains a machine-learning model on every Set intersection that a client requests.
B. The intersection always contains the single best film to recommend to the next customer in line.
C. Sets are the only Redis type that can be shared between two different clients at the same time.
D. Co-occurrence is the simplest signal: films that both customers rented hint at shared taste.

**Answer: D**
**Explanation:** 'Customers who rented X also rented...' can be approximated with set intersections (co-occurrence).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 15.

### Q24. How does a Redis Sorted Set keep members sorted, and what is the cost of reading the top N?

A. Members are kept in insertion order in a linked list, so reading the top N needs a scan of all members.
B. Each member has a score and a skip list keeps them sorted, so the top N is read in O(log n + N).
C. Members are sorted by name in a B-Tree, so reading the top N needs a JOIN with the stored scores.
D. Members are sorted only when a client calls an ORDER BY command, which takes quadratic time overall.

**Answer: B**
**Explanation:** Sorted set = a dict that is always sorted by score (skip list); top-N in O(log n + N).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 16.

### Q25. Why is a Sorted Set leaderboard cheaper than the equivalent SQL top-3 query on every request?

A. Redis keeps the leaderboard on disk in a pre-compressed form, so it is smaller than the SQL table is.
B. SQL scans, JOINs and groups all rentals each time; Redis updates one score per rental and reads the top.
C. Redis runs the same GROUP BY as SQL but spreads it over many threads, so it finishes much faster.
D. SQL cannot sort rows by a computed count, so the sorting has to be done later in the application.

**Answer: B**
**Explanation:** The SQL query scans 16,044 rentals each time; Redis updates the score once per rental and reads the top instantly.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 16.

### Q26. Two members of a Sorted Set have the same score. How are they ordered?

A. By the time they were inserted, with the member that was added first always returned first.
B. Randomly, and the order may change from one read of the set to the next read of the same set as a rule.
C. Redis refuses to store a second member with a score that is already used by another member.
D. By member name, so the order is well defined; a reversed range returns them in reverse name order.

**Answer: D**
**Explanation:** Equal scores are ordered by member name; always define the tie-break.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 16.

### Q27. A site wants to count the page views of each film page. Which Redis type fits best?

A. A String used as a counter, because INCR is atomic
B. A List that stores one separate entry for each page view
C. A Sorted Set that has one member for each single visitor
D. A Hash that stores the HTML text of the film page itself

**Answer: A**
**Explanation:** Counters are a String use case: INCR is atomic.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 17.

### Q28. A customer profile must be stored, and only the email field is updated from time to time. Which Redis type fits best?

A. A single JSON String that is read, parsed and rewritten on each update
B. A List that has one element for every field of the profile object
C. A Hash, so one field can change without rewriting the whole object
D. A Sorted Set that uses the email text as the score of its member

**Answer: C**
**Explanation:** Hash = an object with fields; HSET/HGET touch a single field.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 17.

### Q29. An application must show the 10 most recent searches of each user. Which Redis type fits best?

A. A Set, because it removes the oldest searches by itself over time
B. A String holding the 10 searches as one comma-separated text, rewritten each time
C. A Sorted Set that uses the user id as the score of each search
D. A List: push new searches on the left and keep only the first 10

**Answer: D**
**Explanation:** Recent activity feeds are the typical use of a List (capped with LTRIM).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 17.

### Q30. Each film has a set of tags, and the application must find films that have both the tag 'comedy' and the tag 'family'. Which Redis type fits best?

A. A List of film ids for each tag, scanning both lists in turn
B. A Set of film ids for each tag, combined with an intersection
C. A String for each film that contains all of its tags as text
D. A Sorted Set for each tag that uses the film id as the score

**Answer: B**
**Explanation:** Intersections (SINTER) are the Set strength; this was the Quick Check requirement 4.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 17.

### Q31. How can Redis prevent two staff members from editing the same rental at once?

A. With a Sorted Set that ranks the staff members by their numeric user id
B. With a List where each staff member pushes a name and the first one edits
C. With a String lock key that is created only if absent and has an expiry
D. With a Hash that has one field per staff member and no expiry at all

**Answer: C**
**Explanation:** Quick Check requirement 6: String + NX (and an expiry).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 17.

### Q32. An online game must show the live top 100 players by score, while scores are updated thousands of times per second. Which solution fits best?

A. A PostgreSQL query with ORDER BY score on every page view
B. A Redis Sorted Set with the score as the player's points
C. A Redis List, adding every new score to it with LPUSH
D. A Neo4j graph with one relationship per score update

**Answer: B**
**Explanation:** A Redis Sorted Set keeps members sorted by score: ZINCRBY to update, ZREVRANGE for the top N in O(log n + N).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 16.

## TTL, caching and sessions

### Q33. What does the TTL of a key tell you?

A. The seconds left before the key expires; -1 means no TTL is set, -2 means the key does not exist.
B. The number of times the key has been read; -1 means never read and -2 means it was deleted.
C. The size of the value in bytes; -1 means the value is empty and -2 means it is too large to store.
D. The number of replicas that hold the key; -1 means none and -2 means a replica is down right now.

**Answer: A**
**Explanation:** TTL = Time To Live. EXPIRE adds a TTL, PERSIST removes it, SET ... EX sets value and TTL in one atomic command.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 19.

### Q34. How does Redis delete expired keys, and why does this matter for caches?

A. Lazily on access plus a background sweep, so stale data vanishes by itself and memory does not fill up.
B. Only when an administrator runs a cleanup command, which is why caches need regular manual maintenance.
C. By rewriting the whole dataset every second, which is the reason Redis needs one more worker thread.
D. Only when memory is completely full, because expired keys are never removed before that moment.

**Answer: A**
**Explanation:** TTL turns Redis into a cache: expiry is automatic.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 19.

### Q35. Which sequence correctly describes the cache-aside pattern?

A. Run the SQL query first and store the result in Redis; ask Redis only when the query fails to run.
B. Write each new row to Redis first, let Redis copy it to PostgreSQL later, and read only from PostgreSQL.
C. Ask Redis first; on a miss run the SQL query, store the result in Redis with a TTL, then return it.
D. Ask Redis first; on a miss Redis itself queries PostgreSQL and refreshes the cached key by itself.

**Answer: C**
**Explanation:** Cache-aside: GET key (hit: < 1 ms) -> on miss SELECT on PostgreSQL (source of truth) -> SET key value EX 60.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 20.

### Q36. In cache-aside, which component loads the data from PostgreSQL after a cache miss?

A. Redis, through a built-in connector that fires whenever a miss happens.
B. The application; Redis never talks to PostgreSQL.
C. PostgreSQL, which pushes its changed rows into Redis on its own initiative.
D. The load balancer, which copies the needed rows between the two servers.

**Answer: B**
**Explanation:** The application does the work: read Redis, on a miss read the database and SET ... EX.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 20.

### Q37. The 'Top 10 most rented films' list is shown on every home page visit. It is computed by a slow SQL query on PostgreSQL and changes only slowly. What is the best solution?

A. Move all rental data from PostgreSQL to Redis and delete it from PostgreSQL
B. Store the list in Neo4j and traverse the whole graph on every page visit
C. Keep running the slow SQL query on every visit, but on a bigger server
D. Cache the result in Redis with a short TTL, using the cache-aside pattern

**Answer: D**
**Explanation:** Cache-aside: read Redis; on miss run SQL and SET ... EX 60. One SQL query per minute instead of one per visitor.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 20.

### Q38. With cache-aside, a film's price is updated in PostgreSQL, but users still see the old price from Redis. What is a correct way to handle this?

A. Move the price permanently into Redis and delete the column from PostgreSQL.
B. Use a short TTL, or let the application delete the key when it updates the price.
C. Remove the TTL from the key so that the cached price is kept in Redis forever.
D. Nothing is needed: Redis watches PostgreSQL and refreshes the cached key itself.

**Answer: B**
**Explanation:** Options: a short TTL (accept a few seconds of staleness) or invalidate the key (DEL) when the source row changes. Redis never talks to PostgreSQL itself; the application does.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 21.

### Q39. Which pairing of Redis eviction policy and behavior (when maxmemory is reached) is correct?

A. allkeys-lru refuses new writes; volatile-ttl drops the least recently used key; noeviction drops a random key.
B. allkeys-lru drops keys nearest to expiry; volatile-ttl refuses new writes; noeviction drops the oldest key.
C. allkeys-lru wipes the whole database; volatile-ttl removes keys without a TTL; noeviction compresses values.
D. allkeys-lru drops the least recently used key; volatile-ttl drops keys nearest to expiry; noeviction refuses writes.

**Answer: D**
**Explanation:** Full memory: set maxmemory and choose a policy. noeviction is for data you cannot lose.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 21.

### Q40. Redis holds data that cannot be lost and memory is full. Which eviction policy fits?

A. allkeys-lru, which drops the least recently used key to make room
B. volatile-ttl, which drops the keys that are closest to their expiry
C. noeviction, which refuses new writes instead of dropping any data
D. Any policy works, because Redis never evicts a key before its TTL ends

**Answer: C**
**Explanation:** noeviction is meant for data you cannot lose; the cost is that writes fail when memory is full.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 21.

### Q41. A web application runs on 10 servers behind a load balancer. Any server must be able to read the user's login session on every request, and sessions should expire after 30 minutes of inactivity. Losing a session only means the user logs in again. What fits best?

A. Neo4j, one node per session connected to the user
B. Cassandra, one table per user with consistency level ALL
C. Keep the session in the RAM of the server that handled the login
D. Redis, one Hash per session with a TTL of 30 minutes

**Answer: D**
**Explanation:** Session store: shared by all servers, read on every request (must be fast), loss acceptable. Redis Hash + EXPIRE (TTL is per key).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 22.

### Q42. What does 'sliding expiry' of a session mean, and how is it done?

A. Each request reads the session and renews its TTL, so it expires after 30 minutes of inactivity.
B. The session expires exactly 30 minutes after the login, whatever the user does in the meantime.
C. The session is moved from one Redis server to another every 30 minutes to balance the load.
D. The session is copied into PostgreSQL at the moment when its TTL finally reaches zero by default.

**Answer: A**
**Explanation:** Every request: read the session and EXPIRE again.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 22.

### Q43. A session is stored as a Redis Hash with several fields. Which statement about its expiry is correct?

A. Each field has its own TTL, so the cart field can expire before the customer name does.
B. A Hash can never expire, because only String values are allowed to have a TTL attached.
C. The TTL of every Hash is set automatically to 1800 seconds when the Hash is created.
D. The TTL belongs to the key, not to a field, so the whole Hash expires together.

**Answer: D**
**Explanation:** For a Hash you need a separate EXPIRE command; the TTL belongs to the key.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 43.

### Q44. How do LLM chat applications use Redis and a document database together, according to the lecture?

A. Redis keeps the full history forever, and the document database stores only the TTL values.
B. Redis keeps recent conversations with a TTL; the full history goes to a document database.
C. Redis stores the model weights, and the document database stores only the user questions.
D. Both databases store the same messages with the same TTL, which gives double safety.

**Answer: B**
**Explanation:** Polyglot persistence in an AI setting: Redis for recent context, a document store (Session 9) for the permanent history.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 22.

### Q45. Which workloads are a good fit for Redis?

A. The only copy of money and order data, complex relationships, and ad-hoc queries on any field.
B. A cache in front of a slow database, sessions, counters, rate limiting, leaderboards, locks, queues.
C. Data that is much larger than RAM, plus large reports that read every row of a big table.
D. Multi-table transactions with foreign keys, and ad-hoc JOINs between several large tables by default.

**Answer: B**
**Explanation:** Good fit: cache, sessions/carts/tokens, counters, rate limiting, leaderboards, locks, queues, feature store.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 23.

### Q46. Which situations are a poor fit for Redis?

A. Caching a slow query, storing user sessions, counting events and holding short-lived locks.
B. A leaderboard that is updated thousands of times per second by many different players at once.
C. A queue of jobs in which each job is read only once and then removed from the queue by a worker.
D. Data larger than RAM, ad-hoc queries on any field, being the only copy of critical data.

**Answer: D**
**Explanation:** Poor fit: larger than RAM, ad-hoc queries like 'customers in Japan who rented a PG film', critical sole copy (money, orders), complex relationships and transactions.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 23.

### Q47. Where does Redis usually sit in an architecture, according to the key message of the lecture?

A. Next to PostgreSQL or MongoDB, not instead of them: polyglot persistence.
B. Instead of PostgreSQL, because it is faster and stores every kind of data well.
C. Instead of MongoDB, because a Hash can fully replace a document with nested data.
D. Inside PostgreSQL itself, where it is installed as a built-in type of index.

**Answer: A**
**Explanation:** Redis holds the hot data (cache, sessions, leaderboards), while the system of record stays in another database.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 23.

## Wide-column stores and Cassandra

### Q48. Which problems does Cassandra solve?

A. Microsecond latency for a small hot dataset that fits entirely in the RAM of one machine.
B. Multi-table ACID transactions with foreign keys that run safely on a single database server with one writer.
C. Data larger than one machine and RAM, huge write rates, and surviving server or data center failures.
D. Traversals over relationships of unknown depth, such as friends of friends of friends in a social network.

**Answer: C**
**Explanation:** Cassandra is for billions of events and petabytes, with high write throughput and availability.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 25.

### Q49. Which comparison between Redis and Cassandra matches the lecture?

A. Redis: disk, PBs, masterless ring. Cassandra: RAM, GBs, primary + replicas, microsecond latency as a rule.
B. Both are in-memory stores with a few GBs of data; they differ only in the query language.
C. Redis: masterless ring, CQL queries. Cassandra: one thread, commands that work by key only.
D. Redis: RAM, GBs, microsecond latency, primary + replicas. Cassandra: disk, TBs-PBs, masterless ring.

**Answer: D**
**Explanation:** Slide 4.1: Redis is the RAM, low-latency store; Cassandra the disk-based, write-heavy, always-up store. Redis: commands by key; Cassandra: CQL (SQL-like), by partition key.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 25.

### Q50. How does the wide-column data model organize a table?

A. A table is one large sorted file, and each of its columns is stored in a separate partition.
B. Many partitions per table; a partition holds one partition key's rows, sorted by clustering key.
C. A table is a set of documents; the partition key is the _id and the rows are never sorted.
D. A table is a graph of nodes, and the clustering key is a relationship between two partitions.

**Answer: B**
**Explanation:** Think of it as a key-value store whose value is a sorted table ('wide' = a partition can hold millions of rows).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 26.

### Q51. Why is a range read inside one Cassandra partition efficient?

A. The range is computed from the hash of the clustering key on every node of the whole ring.
B. Cassandra builds a temporary B-Tree for every range query before it starts reading rows.
C. Rows in a partition are sorted by the clustering key, so a range read is one sequential read.
D. All rows of the table are kept in RAM in sorted order, so the disk is never touched.

**Answer: C**
**Explanation:** The partition key decides the node; the clustering key gives the order inside the partition.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 26.

### Q52. In a Cassandra table, what are the roles of the partition key and the clustering key?

A. Partition key chooses the nodes; clustering key sorts rows inside the partition.
B. Partition key sorts rows inside the partition; clustering key chooses the nodes.
C. Both keys only define secondary indexes and do not affect where data is stored.
D. The clustering key is a foreign key to another table and is used to run JOINs.

**Answer: A**
**Explanation:** Partition key -> which node(s) store the rows. Clustering key -> the sort order inside the partition (and row uniqueness).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 26.

### Q53. In a table whose primary key is a partition key followed by the clustering columns rental_date and rental_id, why is rental_id included?

A. Clustering columns order the rows in a partition and make them unique, as many rentals share a date.
B. It decides which node stores the partition, so that the data is spread evenly over the ring.
C. It is a foreign key that lets Cassandra JOIN this table with the separate rentals table.
D. It creates a secondary index, so that any other column of the table can be filtered without ALLOW FILTERING.

**Answer: A**
**Explanation:** In the CQL example PRIMARY KEY ((customer_id), rental_date, rental_id): the first part decides the node; the rest orders and identifies the rows.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 29.

### Q54. Which statement about Cassandra (wide-column) and ClickHouse/Parquet (columnar) is correct?

A. ClickHouse is built for single-row updates by key; Cassandra for full-table sums.
B. Wide-column and columnar are simply two names for exactly the same storage format.
C. Cassandra serves one partition's rows fast; full-table SUM suits a columnar store.
D. Cassandra is a columnar store, so it is the best choice for SUM over billions of rows.

**Answer: C**
**Explanation:** 'Column family' is a historical name. Cassandra stores partitions row by row (OLTP by key); columnar stores keep each column together (OLAP aggregates).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 27.

### Q55. Where does the name 'column family' come from, and what does it say about Cassandra?

A. A historical name from Google Bigtable; Cassandra is not a column store, so full-table SUM is slow.
B. It means Cassandra stores every column in its own file, which makes a full-table SUM fast as a rule.
C. It is the official name of the clustering key, which groups several columns into one family.
D. It means Cassandra tables are tied to each other by foreign keys, like families of tables.

**Answer: A**
**Explanation:** Wide-column (Cassandra, HBase): the unit is a partition of rows. Columnar (Parquet, ClickHouse): the unit is the column.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 27.

### Q56. Which statement describes Cassandra's cluster architecture?

A. All nodes are equal; any node can coordinate a request, so there is no failover.
B. Data is split by ranges of the clustering key, managed by a central config server.
C. Every node stores a full copy of all data, so the cluster cannot grow past one disk.
D. One primary node accepts all writes, while the replicas only serve read requests.

**Answer: A**
**Explanation:** Cassandra is a masterless ring: token = hash(partition key); every node is equal and can coordinate; adding a node moves little data (consistent hashing).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 28.

### Q57. With replication factor RF = 3, how are the replicas of a partition placed on the ring?

A. The clustering key picks the three nodes that currently have the most free disk space left.
B. One primary node stores the data and two standby nodes copy it only after a failure occurs as a rule.
C. Hash the partition key to a token; the first node clockwise owns it, the next RF - 1 are replicas.
D. Each of the three nodes stores one third of the rows that belong to that one partition.

**Answer: C**
**Explanation:** Slide 4.4: token = hash(partition key) (Murmur3, -2^63 to 2^63); first node clockwise owns it; next RF-1 nodes hold replicas.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 28.

### Q58. What happens when a new node is added to a Cassandra ring?

A. All data in the cluster is reshuffled, so the whole cluster is unavailable in the meantime.
B. It takes over part of the ring, and little data moves thanks to consistent hashing.
C. A primary node is elected, and it re-sorts all of the partitions by their clustering key.
D. Nothing happens until an administrator rewrites every primary key in the existing tables.

**Answer: B**
**Explanation:** Consistent hashing is what makes scaling out cheap.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 28.

### Q59. How does the Cassandra ring connect to Session 8 (CAP and sharding)?

A. It is range sharding with a single leader node, the CP design from the CAP slide.
B. It is a single-node database that uses neither sharding nor any replication at all.
C. It is a CA design, because a network partition can never occur inside a ring.
D. It is hash sharding with leaderless replication, the AP design from the CAP slide.

**Answer: D**
**Explanation:** Link to Session 8: no master, any node can coordinate, availability favored by default.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 28.

### Q60. Which design recipe does the lecture give for Cassandra tables?

A. Normalize the entities to 3NF first and let JOINs answer whatever query is asked later on.
B. Make one table per entity and add a secondary index for each of the queries that are needed.
C. Write the queries first, make one table per query, and use the WHERE column as the partition key.
D. Make a single wide table and run every query on it with the ALLOW FILTERING option.

**Answer: C**
**Explanation:** Query-first design: 'the name says the query'.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 29.

### Q61. Why is film_title copied into a rentals-by-customer table in the Cassandra example?

A. Cassandra has no JOINs, so data is denormalized to let one query read a single partition.
B. The film table has no primary key, so its title cannot be referenced from another table.
C. Cassandra compresses repeated titles very well, so copies take less disk space than keys.
D. The clustering key of every table must be a text column, and the title is the only one.

**Answer: A**
**Explanation:** Denormalization is intended: disk is cheap, scans are not.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 29.

### Q62. Which kinds of queries work well in Cassandra?

A. A filter on any non-key column, such as the film title of a table keyed by customer.
B. A JOIN of two tables on a column that both of the tables have in common.
C. A full-table SUM that visits every partition on every node of the cluster.
D. A filter on the partition key, optionally with a range on the clustering key.

**Answer: D**
**Explanation:** A query on a column that is not the partition key is refused unless ALLOW FILTERING is used.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 30.

### Q63. What does ALLOW FILTERING do, and why should it be avoided?

A. It builds a secondary index on the fly and so makes the query faster from then onwards.
B. It forces a scan of every partition on every node, like a Seq Scan over the whole cluster.
C. It filters the result only on the client side, so the cluster itself pays no cost at all.
D. It makes Cassandra read from a single replica only, to save time on every read request.

**Answer: B**
**Explanation:** The error 'might involve data filtering' protects you from scanning the whole cluster.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 30.

### Q64. A new query 'who rented film X, newest first?' is needed in addition to 'a customer's rentals'. What does the lecture recommend?

A. Add a secondary index on the first table and run the new query on it with ALLOW FILTERING.
B. Create a new table for the new query, and let the application write each rental to both tables.
C. Create a JOIN view in Cassandra that links the two tables on the film and customer columns.
D. Keep one table only and sort the result in the application after reading all of its rows.

**Answer: B**
**Explanation:** New query = new table. Duplication is intended; an INSERT on an existing key overwrites it (upsert).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 31.

### Q65. How does the lecture compare the modelling styles of PostgreSQL and Cassandra?

A. PostgreSQL: many tables, one for each query. Cassandra: one normalized model for many queries as a rule.
B. Both use one normalized model for all queries; only the query language is different between them.
C. Both keep one table for each query, but only PostgreSQL has no support for JOINs at all.
D. PostgreSQL: one normalized model serves many queries. Cassandra: many tables, each serving one query.

**Answer: D**
**Explanation:** This is the Session 9 idea again: design for the queries you know.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 31.

### Q66. Why can Cassandra accept very high write rates?

A. A write is appended to a commit log and a memtable, with no read or in-place update.
B. Every write updates its B-Tree page on disk in place, which is very fast on SSD.
C. Each write reads the old row first to check constraints, so no compaction is needed.
D. Writes stay only in RAM and are never written to disk, so nothing slows them down.

**Answer: A**
**Explanation:** LSM write path: append to commit log + insert into memtable, then ack. Later flush to immutable SSTables and compaction. No read, no in-place update.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 32.

### Q67. Which order describes the LSM write path in Cassandra?

A. Append to the commit log, insert into the memtable and ack, flush to an SSTable, compact later.
B. Insert into an SSTable, update the B-Tree in place, then append to the commit log afterwards.
C. Insert into the memtable, wait for the compaction to finish, then write to the commit log as a rule.
D. Read the old row, update it in place on the disk, then flush the memtable to the commit log.

**Answer: A**
**Explanation:** Commit log (sequential, durability like WAL) -> memtable (RAM, sorted) -> flush to SSTable -> compaction (merge, drop old).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 32.

### Q68. What is the cost of the LSM design for reads, and what helps?

A. A read must always rewrite the SSTable it uses, so reads are slower than writes by design.
B. A read is impossible until a compaction has finished merging every SSTable of the table as a rule.
C. A read may check several SSTables, and Bloom filters help skip those that cannot hold the key.
D. A read always goes through the commit log, which is the reason why reads are sequential.

**Answer: C**
**Explanation:** Compaction merges SSTables and drops old values to keep the number of files small.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 32.

### Q69. With RF = 3, which description of the Cassandra consistency levels is correct?

A. ONE needs 3 replicas (strongest), QUORUM needs 2 (majority), ALL needs 1 (fastest, may be stale) as a rule.
B. ONE needs 1 replica and is the strongest level; ALL needs 3 replicas and is the fastest level.
C. All three levels need 3 replicas and differ only in the order in which answers are returned.
D. ONE: 1 replica (fastest, may be stale); QUORUM: 2 (majority); ALL: 3 (strongest, least available).

**Answer: D**
**Explanation:** Each request chooses how many replicas must answer.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 33.

### Q70. A Cassandra keyspace has replication factor N = 3. Which write/read consistency pair guarantees that a read always sees the latest write?

A. Write QUORUM, read ONE
B. Write ALL, read ONE
C. Write ONE, read ONE
D. Write ONE, read QUORUM

**Answer: B**
**Explanation:** Rule: W + R > N. ALL + ONE = 3 + 1 = 4 > 3 (QUORUM + QUORUM = 2 + 2 also works). ONE + QUORUM = 3 is not > 3; ONE + ONE = 2.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 33.

### Q71. With RF = 3 and one replica down, which consistency levels still work?

A. Only ALL works, because it contacts every replica.
B. ONE and QUORUM still work, but ALL fails.
C. All three levels fail until the node is back.
D. Only ONE works, because QUORUM needs three replicas.

**Answer: B**
**Explanation:** QUORUM = 2 replicas can still answer when one is down; ALL = 3 replicas cannot.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 33.

### Q72. How does Cassandra's tunable consistency relate to CAP?

A. It is CP by default, but each query can move toward availability by asking a primary node.
B. It is a CA design, so network partitions are not considered anywhere in its behavior.
C. It is AP by default, but each query can move toward consistency by asking more replicas.
D. It is fixed when the cluster is created and cannot be changed for individual queries.

**Answer: C**
**Explanation:** Link to Session 8: the rule W + R > N makes every read overlap the latest write.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 33.

### Q73. A smart-city project has 2 million sensors, each sending one reading per second for years. The system must survive the loss of a whole data center, and the main query is 'readings of sensor X on day D, newest first'. Which design fits best?

A. Cassandra, partition key (sensor_id, day), clustering by time DESC
B. MongoDB, one document per sensor with an array of all its readings
C. Neo4j, one node per reading linked to the sensor's previous reading
D. Redis, one List per sensor that holds all of its readings in RAM

**Answer: A**
**Explanation:** Huge write rate, data far bigger than RAM, no single point of failure -> Cassandra. Query-first: partition (sensor_id, day) avoids huge partitions; clustering on time gives the order.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 25.

## Choosing among NoSQL families

### Q74. Which idea do Redis and Cassandra share, according to the recap of Session 10?

A. Access data by key and design for the query you already know.
B. Store what is read together in one JSON document and use $lookup for the rest.
C. Store relationships as first-class citizens and traverse them with patterns.
D. Normalize to 3NF and let the query planner choose the best JOIN order.

**Answer: A**
**Explanation:** 'Two databases, one idea: access data by key, design for the query.'
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 4.

### Q75. In the comparison table, how is the data model of each family described?

A. PostgreSQL: tables, JOINs. MongoDB: documents. Redis / Cassandra: key to structure, partition to rows.
B. PostgreSQL: documents. MongoDB: tables and JOINs. Redis / Cassandra: nodes and relationships.
C. PostgreSQL: key to structure. MongoDB: partitions of rows. Redis / Cassandra: tables and JOINs.
D. PostgreSQL: nodes and edges. MongoDB: key to structure. Redis / Cassandra: documents with sub-documents.

**Answer: A**
**Explanation:** Slide 4.10, row 'Model': Tables, JOINs / Documents / Key -> structure and partition -> rows.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 34.

### Q76. In the comparison table, which query capabilities are listed for PostgreSQL, MongoDB and Redis / Cassandra?

A. PostgreSQL: by key only. MongoDB: any query (SQL). Redis / Cassandra: rich queries (MQL, pipeline).
B. All three offer any query, but only PostgreSQL can run them in parallel on several nodes.
C. PostgreSQL: any query (SQL). MongoDB: rich queries (MQL, pipeline). Redis / Cassandra: by key only.
D. PostgreSQL: rich queries (pipeline). MongoDB: by key only. Redis / Cassandra: any query (SQL).

**Answer: C**
**Explanation:** The Redis / Cassandra column is highlighted 'By key only' and 'Exact queries'.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 34.

### Q77. In the comparison table, what does each family design its model from?

A. PostgreSQL: exact queries. MongoDB: entities (3NF). Redis / Cassandra: access patterns of documents.
B. PostgreSQL: entities (3NF). MongoDB: access patterns. Redis / Cassandra: exact queries known in advance.
C. PostgreSQL: access patterns. MongoDB: exact queries. Redis / Cassandra: entities in third normal form.
D. All three start from entities in 3NF, and only the storage engine under the data model differs as a rule.

**Answer: B**
**Explanation:** Slide 4.10, row 'Design from': Entities (3NF) / Access patterns / Exact queries.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 34.

### Q78. In the comparison table, how does each family scale?

A. PostgreSQL: sharding. MongoDB: mostly vertical. Redis: linear and masterless. Cassandra: RAM.
B. PostgreSQL: linear and masterless. MongoDB: RAM. Redis: mostly vertical. Cassandra: sharding.
C. All four scale mostly vertically, because none of them can spread data over several servers.
D. PostgreSQL: mostly vertical. MongoDB: sharding. Redis: RAM. Cassandra: linear and masterless.

**Answer: D**
**Explanation:** Slide 4.10, row 'Scale'.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 34.

### Q79. What typical uses does the comparison table list for each family?

A. PostgreSQL: cache and sessions. MongoDB: time series. Redis: reports. Cassandra: transactions and profiles.
B. PostgreSQL: logs and events. MongoDB: transactions and reports. Redis: catalogs. Cassandra: cache and sessions.
C. PostgreSQL: transactions, reports. MongoDB: catalogs, profiles. Redis: cache, sessions. Cassandra: events, logs.
D. All four are used for the same workload, and the choice depends only on price and the vendor's licence as a rule.

**Answer: C**
**Explanation:** Slide 4.10, row 'Typical use'.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 34.

### Q80. The comparison table marks the Redis / Cassandra column with 'AP > CP'. What does this mean?

A. In CAP terms they favor availability over consistency, unlike consistency-first systems.
B. They favor consistency over availability, so they stop answering during a network partition.
C. They give up partition tolerance, which is why they cannot be spread over several servers.
D. They always provide both consistency and availability, so the partition case never arises.

**Answer: A**
**Explanation:** Link to Session 8: Cassandra is a masterless ring (AP by default, with tunable consistency).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 34.

### Q81. A payment system moves money between accounts. A transfer must debit one account and credit another together, and every transfer must reference a valid account. Which database fits best?

A. Cassandra, using consistency level ONE for speed
B. Redis, because every single INCR command is atomic
C. PostgreSQL, with ACID transactions and foreign keys
D. MongoDB, embedding both accounts in each transfer

**Answer: C**
**Explanation:** Banking ledgers need multi-entity ACID transactions and integrity rules (FK, CHECK). This is a poor fit for MongoDB/Redis/Cassandra and a classic fit for an RDBMS.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 34.

### Q82. A DVD rental company needs: (1) rentals and payments with full integrity, (2) a fast home-page cache and user sessions, (3) billions of click and view events. Which combination is most appropriate?

A. (1) Redis, (2) Cassandra, (3) PostgreSQL
B. (1) Neo4j, (2) MongoDB, (3) Redis
C. (1) PostgreSQL, (2) Redis, (3) Cassandra
D. (1) Cassandra, (2) PostgreSQL, (3) Redis

**Answer: C**
**Explanation:** Polyglot persistence: each database for what it does best. PostgreSQL for transactions, Redis for cache/sessions, Cassandra for huge event streams.
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 34.

### Q83. In the real dvdrental architecture shown on slide 4.10, what is each database used for?

A. PostgreSQL: click and view events. Redis: rentals and payments. Cassandra: home-page cache and sessions.
B. PostgreSQL: sessions and leaderboard. Redis: billions of click events. Cassandra: rentals and payments as a rule.
C. PostgreSQL holds everything, and Redis and Cassandra are only used as read-only backups of it.
D. PostgreSQL: rentals, payments. Redis: home-page cache, sessions, leaderboard. Cassandra: click and view events.

**Answer: D**
**Explanation:** Polyglot persistence: PostgreSQL (rentals, payments) + Redis (cache of the home page, sessions, leaderboard) + Cassandra (every click and view event for analytics, billions of rows).
**Source:** DB10_Redis_Cassandra.pdf, PDF page(s) 34.

---

## Quality checks

- 83 unique IDs; four options and one correct answer per question.
- Theory only: hands-on (lab) commands are not used for new questions.
- Page citations use physical PDF numbering; slide footer numbers differ.
- 16 questions come from Quiz_6_NoSQL.pdf (text and option order kept): db-s10-q005 = Q25; db-s10-q006 = Q15; db-s10-q007 = Q14; db-s10-q019 = Q24; db-s10-q032 = Q11; db-s10-q037 = Q10; db-s10-q038 = Q29; db-s10-q041 = Q22; db-s10-q052 = Q4; db-s10-q054 = Q26; db-s10-q056 = Q13; db-s10-q066 = Q18; db-s10-q070 = Q27; db-s10-q073 = Q5; db-s10-q081 = Q7; db-s10-q082 = Q19.
- JSON is a neutral import format; map its keys to the existing `session-10.ts` interface before integration.

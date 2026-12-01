# Session 9: NoSQL I: Document Stores with MongoDB

Source: **DB9_MongoDB.pdf** (43 physical PDF pages).

**Questions: 74**. Each question has exactly one correct option. Answer explanations and page citations are included for Study Hub.

## Topic coverage

- Why NoSQL?: 11 questions
- The document model: 15 questions
- Schema design: embed or reference: 22 questions
- MongoDB querying and aggregation: 26 questions

## Why NoSQL?

### Q01. Which combination best explains why the lecture introduces document stores?

A. Relational engines cannot store JSON and do not support indexes.
B. Frequent schema changes, object–relational mismatch, difficult distributed JOINs, and varied data.
C. All relational transactions must be serialized, preventing any concurrent work.
D. SQL cannot represent relationships between actors and films.

**Answer: B**
**Explanation:** The slide identifies rigid schemas, reconstructing application objects via JOINs, scaling multi-table operations, and semi-structured inputs as pain points.
**Source:** DB9_MongoDB.pdf, PDF page(s) 6.

### Q02. Why does the lecture connect the document model to sharding?

A. Document models guarantee cross-shard foreign keys.
B. Sharding makes multi-table JOINs free but forces schema changes.
C. Embedding frequently accessed related data can reduce expensive cross-shard JOINs.
D. Documents automatically place every related entity on the same shard.

**Answer: C**
**Explanation:** The recap motivates document storage by asking whether data can be organized to avoid frequent JOINs when distributed.
**Source:** DB9_MongoDB.pdf, PDF page(s) 4.

### Q03. Which pairing correctly identifies a NoSQL family and its typical data unit?

A. Graph — nodes and relationships.
B. Wide-column — binary embedding vectors.
C. Key–value — JSON-like documents only.
D. Document — one fixed relational row.

**Answer: A**
**Explanation:** The family table maps graph databases to nodes/relationships, key–value to keys and values, and document stores to JSON-like documents.
**Source:** DB9_MongoDB.pdf, PDF page(s) 7.

### Q04. A service uses PostgreSQL for orders, Redis for cache entries, and MongoDB for variable product metadata. What lecture concept best describes this?

A. Schema-on-write
B. Single-model persistence
C. Horizontal partitioning
D. Polyglot persistence

**Answer: D**
**Explanation:** Polyglot persistence uses different databases for the access patterns each serves best.
**Source:** DB9_MongoDB.pdf, PDF page(s) 7.

### Q05. Which statement about MongoDB transactions matches the slide?

A. Every write to multiple documents is automatically atomic without a transaction.
B. Writes to one document are atomic, and multi-document ACID transactions are supported but costlier.
C. MongoDB cannot use ACID transactions in any version.
D. MongoDB supports atomicity only if every document has an ObjectId key.

**Answer: B**
**Explanation:** The ACID vs. BASE slide notes single-document atomicity and multi-document ACID transaction support from version 4.0, with extra cost.
**Source:** DB9_MongoDB.pdf, PDF page(s) 8.

### Q06. In the lecture, what does BASE emphasize?

A. Blocking writes until every replica has identical values.
B. Binary storage, automatic sharding, extensibility.
C. Basically Available, Soft state, Eventually consistent.
D. Backups, Atomicity, Serialization, Encryption.

**Answer: C**
**Explanation:** BASE expands to Basically Available, Soft state, Eventually consistent; replicas may converge over time.
**Source:** DB9_MongoDB.pdf, PDF page(s) 8.

### Q07. An ML experiment records variable hyperparameter sets, metrics, and raw API JSON. Which relational-model pain point is most relevant?

A. Semi-structured records have variable shapes that fit awkwardly into fixed tables.
B. Every ML experiment requires a graph traversal across sharded replicas.
C. PostgreSQL forbids text and numeric fields in the same table.
D. The only way to store JSON is to serialize it to disk outside any database.

**Answer: A**
**Explanation:** The slide explicitly names model configurations, experiment metadata, LLM histories, and raw JSON as semi-structured data.
**Source:** DB9_MongoDB.pdf, PDF page(s) 6.

### Q08. Which statement best captures the meaning of “Not Only SQL” in this lecture?

A. It requires replacing relational storage completely.
B. It refers exclusively to MongoDB and Redis.
C. It means every NoSQL system has the same query model.
D. It describes multiple non-relational families optimized for different access patterns.

**Answer: D**
**Explanation:** The slide defines several distinct NoSQL families and stresses that NoSQL does not replace SQL.
**Source:** DB9_MongoDB.pdf, PDF page(s) 7.

### Q09. A developer claims, “NoSQL databases have no transactions.” Which response is supported by the slide?

A. Correct; transactions are possible only with traditional tables.
B. Incorrect; MongoDB can provide atomic single-document writes and multi-document transactions.
C. Correct except when the database uses BSON instead of JSON.
D. Incorrect only because BASE and ACID are identical guarantees.

**Answer: B**
**Explanation:** The slide labels this claim outdated, distinguishing single-document atomicity and slower multi-document transactions.
**Source:** DB9_MongoDB.pdf, PDF page(s) 8.

### Q10. Which option correctly names the family used for embedding vectors in the lecture table?

A. Wide-column (Cassandra)
B. Graph (Neo4j)
C. Vector (Pinecone, Milvus, pgvector)
D. Key–value (Redis)

**Answer: C**
**Explanation:** The NoSQL family table lists a vector family whose data unit is embedding vectors.
**Source:** DB9_MongoDB.pdf, PDF page(s) 7.

## The document model

### Q11. Which MongoDB concept corresponds most closely to a PostgreSQL table?

A. Collection
B. Field
C. Document
D. ObjectId

**Answer: A**
**Explanation:** The vocabulary table maps PostgreSQL table to MongoDB collection.
**Source:** DB9_MongoDB.pdf, PDF page(s) 10.

### Q12. Which mapping best describes the PostgreSQL row and primary-key counterparts in MongoDB?

A. Row → collection; primary key → $group.
B. Row → field; primary key → schema validator.
C. Row → index; primary key → $lookup.
D. Row → document; primary key → _id.

**Answer: D**
**Explanation:** The SQL-to-MongoDB vocabulary comparison maps row to document and primary key to unique _id.
**Source:** DB9_MongoDB.pdf, PDF page(s) 10.

### Q13. Which field in the example film document is an array of sub-documents rather than an array of scalars?

A. rating
B. actors
C. special_features
D. rental_rate

**Answer: B**
**Explanation:** actors contains objects with actor_id and name, whereas special_features contains strings.
**Source:** DB9_MongoDB.pdf, PDF page(s) 11.

### Q14. Why does MongoDB use BSON instead of plain JSON for stored documents, according to the slide?

A. It removes the need for any document identifier.
B. It limits fields to strings and booleans.
C. It uses a binary representation with extra types such as Date, ObjectId, and Decimal128.
D. It enforces foreign keys between embedded sub-documents.

**Answer: C**
**Explanation:** BSON is described as Binary JSON with additional supported types including Date, ObjectId, Decimal128, and int32/int64.
**Source:** DB9_MongoDB.pdf, PDF page(s) 11.

### Q15. Which proposed document violates the size limit specified in the lecture?

A. A single BSON document of 18 MB.
B. A collection containing 18 MB across thousands of documents.
C. A BSON document of 4 MB with an embedded array.
D. An individual BSON document of 12 MB.

**Answer: A**
**Explanation:** The slide states a maximum BSON document size of 16 MB; this is a per-document limit.
**Source:** DB9_MongoDB.pdf, PDF page(s) 11.

### Q16. What is the main read-time advantage of the slide’s embedded film document over the five-table relational representation?

A. It eliminates the need for indexes on title.
B. It automatically synchronizes actors across every film.
C. It guarantees that actors have unique names.
D. A single findOne can return the complete object without four JOINs.

**Answer: D**
**Explanation:** The case study contrasts four SQL JOINs and regrouping with one MongoDB document already shaped for the app.
**Source:** DB9_MongoDB.pdf, PDF page(s) 12.

### Q17. What write-time problem can appear when actor names are embedded in multiple film documents?

A. Every actor must have a separate ObjectId collection.
B. A name change may require updating many film documents.
C. A single-document update cannot modify nested objects.
D. Embedding turns every film query into a cross-shard JOIN.

**Answer: B**
**Explanation:** Embedding copies actor information into each film and introduces duplication/update maintenance.
**Source:** DB9_MongoDB.pdf, PDF page(s) 12.

### Q18. Which conclusion about “schema-less” is most accurate?

A. MongoDB rejects documents with different field sets by default.
B. MongoDB never checks field types even when validators exist.
C. Documents can have different shapes; application logic or optional validation still enforces expectations.
D. The schema is always generated from the first inserted document.

**Answer: C**
**Explanation:** The slide distinguishes schema-on-read from absence of all schema and shows optional $jsonSchema validation.
**Source:** DB9_MongoDB.pdf, PDF page(s) 13.

### Q19. A typo stores “titel” instead of “title” in one film document. Which approach shown in the slide would directly prevent such missing required title fields?

A. Configure $jsonSchema to require the title field.
B. Switch the _id type from integer to ObjectId.
C. Add a compound index on length and rating.
D. Use $lookup whenever a film is inserted.

**Answer: A**
**Explanation:** The sample validator uses required: ["title"] to enforce presence of the expected field.
**Source:** DB9_MongoDB.pdf, PDF page(s) 13.

### Q20. Which statement correctly describes a MongoDB ObjectId?

A. A 16-byte key supplied by a centralized serial counter.
B. A random UUIDv4 with no timestamp component.
C. A 12-byte server-assigned sequence requiring a round-trip.
D. A 12-byte identifier with timestamp, process-random bytes, and a counter.

**Answer: D**
**Explanation:** ObjectId is 12 bytes: 4-byte timestamp, 5-byte random component, 3-byte counter; it can be generated client-side.
**Source:** DB9_MongoDB.pdf, PDF page(s) 14.

### Q21. What is the approximate benefit of client-generated ObjectIds for distributed workloads?

A. All documents on separate shards receive contiguous integer keys.
B. Identifiers can be generated without contacting a central counter.
C. Identifiers permanently encode their physical shard location.
D. ObjectIds guarantee global chronological ordering across all clients.

**Answer: B**
**Explanation:** The slide emphasizes generating identifiers on the client, avoiding a central sequence, and only roughly sorting by creation time.
**Source:** DB9_MongoDB.pdf, PDF page(s) 14.

### Q22. According to the slide’s rule of thumb, which architecture is favored for an application whose data is mostly relational with a few flexible attributes?

A. Store every entity in MongoDB with a separate referenced collection.
B. Store only plain SQL tables and reject JSON input.
C. Keep PostgreSQL and use JSONB for the flexible fields.
D. Replace SQL joins with MongoDB aggregation for every request.

**Answer: C**
**Explanation:** The lecture recommends PostgreSQL plus JSONB if roughly 90% of the data is relational.
**Source:** DB9_MongoDB.pdf, PDF page(s) 15.

## Schema design: embed or reference

### Q23. What should drive document schema design according to the lecture’s golden rule?

A. The queries and screens that access data together.
B. The largest possible number of normalized entity tables.
C. The current number of database replicas.
D. The alphabetical order of document field names.

**Answer: A**
**Explanation:** The golden rule is to store data together when accessed together and design around access patterns.
**Source:** DB9_MongoDB.pdf, PDF page(s) 17.

### Q24. Which relationship is the clearest candidate for embedding?

A. One customer with millions of historical rentals.
B. One sensor with readings recorded each second indefinitely.
C. One actor reused in thousands of frequently updated catalogs.
D. One customer with one address routinely read with the profile.

**Answer: D**
**Explanation:** Embedding is appropriate for bounded, dependent information read with its parent, such as a customer address.
**Source:** DB9_MongoDB.pdf, PDF page(s) 18.

### Q25. Which relationship is best handled by referencing?

A. A film with five special features read with every film page.
B. A customer with an unbounded history of rentals queried independently.
C. An order containing one fixed shipping address.
D. A profile containing three shipping addresses.

**Answer: B**
**Explanation:** Referencing suits independently accessed or unbounded child records, including customer rentals.
**Source:** DB9_MongoDB.pdf, PDF page(s) 19.

### Q26. What integrity drawback of a simple MongoDB reference is identified in the lecture?

A. Each referenced child is automatically copied into the parent.
B. References force synchronous cross-shard transactions.
C. A reference can point to a non-existent _id because there is no built-in foreign-key check.
D. All references must be strings rather than numbers.

**Answer: C**
**Explanation:** The example permits a customer_id that has no corresponding customer; it does not enforce relational foreign keys.
**Source:** DB9_MongoDB.pdf, PDF page(s) 19.

### Q27. A product has 50,000 reviews, but its page displays only the newest three. Which pattern from the slide fits best?

A. Keep full reviews in a separate collection and embed the newest three in the product.
B. Embed every review in the product to maximize single-document atomicity.
C. Save the reviews as comma-separated strings in product metadata.
D. Put each product in its own database to avoid all lookups.

**Answer: A**
**Explanation:** The decision guide and suggested lab answers recommend the Subset pattern: reference all reviews and embed a bounded recent subset.
**Source:** DB9_MongoDB.pdf, PDF page(s) 20.

### Q28. Students enroll in multiple courses, and each course has many students. Which representation does the decision guide suggest?

A. A single enormous student document for the entire university.
B. Every course as an embedded object in a central singleton document.
C. Automatic SQL foreign keys in both collections.
D. Arrays of related _ids on one or both sides.

**Answer: D**
**Explanation:** The many-to-many row recommends storing arrays of identifiers on one or both sides.
**Source:** DB9_MongoDB.pdf, PDF page(s) 20.

### Q29. In the dvdrental redesign, which three collections remain after reducing fifteen SQL tables?

A. actors, categories, payments
B. films, rentals, customers
C. films, film_actor, addresses
D. customers, stores, categories

**Answer: B**
**Explanation:** The case study retains films, rentals and customers; related low-cardinality data is embedded.
**Source:** DB9_MongoDB.pdf, PDF page(s) 21.

### Q30. Why are film and customer links retained inside rental documents rather than embedding all rentals in customers?

A. The rental_date field cannot be stored in an embedded object.
B. Every rental belongs to multiple customers at once.
C. Customer rental histories can grow without bound.
D. MongoDB has a restriction against nesting arrays inside customers.

**Answer: C**
**Explanation:** The slide states that customers can have unbounded rental histories, so rental records reference films and customers.
**Source:** DB9_MongoDB.pdf, PDF page(s) 21.

### Q31. Why is an ever-growing rentals array inside a customer considered an anti-pattern?

A. The parent continually grows, increasing update cost and risking the 16 MB limit.
B. MongoDB cannot query any nested arrays by field name.
C. An array prevents use of a unique _id on the parent.
D. An array automatically becomes a separate collection.

**Answer: A**
**Explanation:** The anti-pattern slide warns that unbounded arrays enlarge documents and eventually hit the size cap.
**Source:** DB9_MongoDB.pdf, PDF page(s) 22.

### Q32. A widely shared product price changes daily. Why may duplicating it across one million documents be harmful?

A. MongoDB indexes cannot include numeric prices.
B. Frequent price changes always force a schema migration.
C. It guarantees that all copies update atomically without a transaction.
D. Keeping many copies synchronized creates an expensive update burden.

**Answer: D**
**Explanation:** The slide calls embedding hot, shared data an anti-pattern due to widespread updates.
**Source:** DB9_MongoDB.pdf, PDF page(s) 22.

### Q33. An LLM conversation usually contains 20 messages and the application always loads the whole thread. What does the suggested answer recommend?

A. Store every message as a distinct document no matter how short the conversation.
B. Embed messages in the conversation; bucket very long threads.
C. Create a relational junction table between each token and the conversation.
D. Store all users’ conversations in a single shared document.

**Answer: B**
**Explanation:** The suggested answers embed a bounded group of messages read together, with bucketing for very long chats.
**Source:** DB9_MongoDB.pdf, PDF page(s) 24.

### Q34. An IoT sensor produces one reading per second for years. Which design best matches the suggested answer?

A. Embed every reading in the sensor document indefinitely.
B. Overwrite the most recent sensor value and discard historical data.
C. Keep readings as children in separate documents or time buckets.
D. Use a MongoDB validator to raise the document size limit.

**Answer: C**
**Explanation:** The lab recommends references from child readings or hourly buckets, never an unbounded parent array.
**Source:** DB9_MongoDB.pdf, PDF page(s) 24.

### Q35. An application’s most frequent request needs $lookup across two collections. What does the anti-pattern slide suggest reviewing?

A. Whether the model should embed more data for that common access path.
B. Whether an ObjectId should be replaced with a UUIDv4 everywhere.
C. Whether each user should receive a new database instance.
D. Whether to disable every index on foreign fields.

**Answer: A**
**Explanation:** The slide explicitly says to reconsider document design when the hottest query frequently needs $lookup.
**Source:** DB9_MongoDB.pdf, PDF page(s) 22.

## MongoDB querying and aggregation

### Q36. Which MongoDB expression is equivalent to filtering films where rating equals "PG"?

A. db.films.aggregate({ rating: "PG" })
B. db.films.find({ rating: "PG" })
C. db.films.find({ $group: "PG" })
D. db.films.updateOne({ rating: "PG" })

**Answer: B**
**Explanation:** The CRUD comparison maps SELECT ... WHERE rating=PG to find({ rating: "PG" }).
**Source:** DB9_MongoDB.pdf, PDF page(s) 26.

### Q37. How should the query return film titles without returning _id?

A. { title: -1, _id: 1 }
B. { title: true, _id: true }
C. { title: 0, _id: 0 }
D. { title: 1, _id: 0 }

**Answer: D**
**Explanation:** The projection example includes title with 1 and excludes _id with 0.
**Source:** DB9_MongoDB.pdf, PDF page(s) 26.

### Q38. Which find filter selects PG-13 films longer than 120 minutes?

A. { rating: "PG-13", length: { $gt: 120 } }
B. { rating: "PG-13", length: { $lt: 120 } }
C. { rating: ["PG-13"], length: { $gte: 0 } }
D. { $or: [{ rating: "PG-13" }, { length: { $gt: 120 } }] }

**Answer: A**
**Explanation:** Separate filter fields are ANDed; $gt selects lengths strictly greater than 120.
**Source:** DB9_MongoDB.pdf, PDF page(s) 27.

### Q39. Which filter correctly selects customers whose embedded address has country equal to Japan?

A. { address: "Japan" }
B. { country: { address: "Japan" } }
C. { "address.country": "Japan" }
D. { $lookup: { country: "Japan" } }

**Answer: C**
**Explanation:** Dot notation targets nested fields, and the dotted key is quoted in the slide.
**Source:** DB9_MongoDB.pdf, PDF page(s) 27.

### Q40. What does db.films.find({ "actors.name": "Jayne Nolte" }) match?

A. Only films with exactly one actor and no other actor fields.
B. Films where at least one embedded actor has that name.
C. Documents whose entire actors array equals the string.
D. Actor documents from a separate actors collection only.

**Answer: B**
**Explanation:** MongoDB can match a field within an array of embedded sub-documents without $unwind or a JOIN.
**Source:** DB9_MongoDB.pdf, PDF page(s) 27.

### Q41. Which operator expresses rating being either G or PG?

A. { rating: { $gt: ["G", "PG"] } }
B. { rating: { $and: ["G", "PG"] } }
C. { rating: { $exists: ["G", "PG"] } }
D. { rating: { $in: ["G", "PG"] } }

**Answer: D**
**Explanation:** The slide uses $in to test membership in a given list of rating values.
**Source:** DB9_MongoDB.pdf, PDF page(s) 27.

### Q42. What happens when updateOne applies $set, $push, and $inc to one matching document?

A. Those modifications to the document are applied atomically together.
B. Each operator always creates an independent multi-document transaction.
C. Only the first modifier runs; the remaining modifiers are ignored.
D. The document is replaced completely with only modified fields.

**Answer: A**
**Explanation:** MongoDB provides all-or-nothing atomicity for updates to a single document.
**Source:** DB9_MongoDB.pdf, PDF page(s) 28.

### Q43. Which update operator removes a matching element from an existing array?

A. $inc
B. $set
C. $pull
D. $project

**Answer: C**
**Explanation:** The update slide states that $pull removes array elements; $push appends them.
**Source:** DB9_MongoDB.pdf, PDF page(s) 28.

### Q44. Which sequence correctly filters, aggregates, orders, and limits documents in a pipeline?

A. $project → $lookup → $unwind → $match
B. $match → $group → $sort → $limit
C. $group → $limit → $match → $lookup
D. $limit → $sort → $match → $group

**Answer: B**
**Explanation:** The basic pipeline depicts collection → $match → $group → $sort → $limit, with filtering before heavy stages.
**Source:** DB9_MongoDB.pdf, PDF page(s) 29.

### Q45. Which stage is the closest analogue to SQL GROUP BY?

A. $unwind
B. $lookup
C. $project
D. $group

**Answer: D**
**Explanation:** $group groups documents and computes aggregates such as $sum, $avg and $max.
**Source:** DB9_MongoDB.pdf, PDF page(s) 29.

### Q46. In an aggregation expression, what is the difference between "$amount" and "amount"?

A. "$amount" reads the amount field; "amount" is a literal string.
B. Both always refer to the amount field.
C. "amount" reads the field; "$amount" is a literal string.
D. Both are invalid inside $sum.

**Answer: A**
**Explanation:** The top-spenders example explicitly distinguishes field-path expressions using $ from string literals.
**Source:** DB9_MongoDB.pdf, PDF page(s) 30.

### Q47. What role does $match play when it follows a $group and filters an aggregate count?

A. It changes each grouped document back into its original rows.
B. It generates a new grouping key.
C. It acts like HAVING on grouped results.
D. It automatically joins the grouped output to customers.

**Answer: C**
**Explanation:** The pipeline example uses $match after $group to implement HAVING COUNT(*) >= 5.
**Source:** DB9_MongoDB.pdf, PDF page(s) 30.

### Q48. A $lookup stage does not find a matching film for one rental. What happens to its output field?

A. The input rental is always removed automatically.
B. The output field contains an empty array.
C. The output field contains a SQL NULL instead of an array.
D. The stage raises a foreign-key violation.

**Answer: B**
**Explanation:** $lookup behaves like a left outer join and emits an array, which is empty when nothing matches.
**Source:** DB9_MongoDB.pdf, PDF page(s) 31.

### Q49. Which $lookup attribute denotes the matching field in the other collection?

A. as
B. localField
C. from
D. foreignField

**Answer: D**
**Explanation:** foreignField identifies the match key in the foreign collection; localField names the input key.
**Source:** DB9_MongoDB.pdf, PDF page(s) 31.

### Q50. An explain plan changes from COLLSCAN to FETCH with an IXSCAN input after creating an index. What does this indicate?

A. The query now uses an index to find candidates and fetches matching documents.
B. The collection is permanently sorted in memory.
C. The query has stopped reading documents and returns only index definitions.
D. The optimizer has disabled all document filtering.

**Answer: A**
**Explanation:** The indexing slide compares COLLSCAN with IXSCAN plus FETCH after createIndex on customer_id.
**Source:** DB9_MongoDB.pdf, PDF page(s) 32.

### Q51. Why does an index on an array field become a multikey index?

A. It creates a separate collection for each array element.
B. It only supports single values, forcing arrays to be rejected.
C. It can add an index entry for each array element.
D. It compresses every array into one unsearchable binary value.

**Answer: C**
**Explanation:** The slide explains that a multikey index on arrays has entries for individual elements.
**Source:** DB9_MongoDB.pdf, PDF page(s) 32.

### Q52. Which workload does the lecture present as a relatively poor fit for MongoDB?

A. Product catalogs with varying attributes.
B. Banking ledgers requiring multi-entity transactions and strict integrity.
C. LLM conversations stored as bounded documents.
D. ML experiment metadata with variable fields.

**Answer: B**
**Explanation:** The good-fit/poor-fit table lists banking ledgers with multi-entity transactions and strict integrity as poor fits.
**Source:** DB9_MongoDB.pdf, PDF page(s) 33.

## Why NoSQL?

### Q53. Which statement about transactions in MongoDB is correct?

A. MongoDB has no transactions at all; every write is only eventually consistent.
B. Single-document writes are atomic; multi-document transactions exist but are slower.
C. Only writes to the _id field are atomic; other fields may be updated only partially.
D. Multi-document transactions cost the same as in PostgreSQL, so design does not matter.

**Answer: B**
**Explanation:** 'NoSQL has no transactions' is outdated. Single-document writes are atomic; multi-document ACID transactions exist (since 4.0) but cost more.
**Source:** DB9_MongoDB.pdf, PDF page(s) 8.

## The document model

### Q54. MongoDB is often called 'schema-less'. Which statement describes this correctly?

A. MongoDB infers a schema from the first insert, then rejects documents that differ.
B. Documents have no structure at all, so the database can never validate any of them.
C. Schema-on-read: the application (or an optional validator) enforces the structure.
D. All documents in a collection must share the same fields; only the types may differ.

**Answer: C**
**Explanation:** There is always a schema; in MongoDB it is schema-on-read, enforced by the application or an optional validator.
**Source:** DB9_MongoDB.pdf, PDF page(s) 13.

### Q55. Why is MongoDB's ObjectId better suited to a sharded cluster than a central auto-increment counter (like SERIAL)?

A. It is fully random like UUIDv4, so it never reveals when a document was created.
B. It is a 4-byte integer, so it takes less space than a 64-bit auto-increment counter.
C. It is assigned by the primary node, which guarantees a gap-free global sequence.
D. It is created by the client without a central counter and is roughly time-ordered.

**Answer: D**
**Explanation:** ObjectId = timestamp + random + counter, created by the client. No central sequence is needed, and ids are roughly time-ordered.
**Source:** DB9_MongoDB.pdf, PDF page(s) 14.

### Q56. According to the PostgreSQL JSONB versus MongoDB comparison, which statement is correct?

A. PostgreSQL: full ACID, JOINs and FK, mostly vertical; MongoDB: single-document atomicity, built-in sharding, replica sets.
B. PostgreSQL has no JSON support at all, so MongoDB is the only database system that can store semi-structured data well.
C. MongoDB offers full ACID, JOINs and foreign keys by default, while PostgreSQL only has single-document atomicity.
D. Both systems scale out horizontally by default with built-in sharding, so only the query language really differs.

**Answer: A**
**Explanation:** The comparison table: PostgreSQL + JSONB = tables, full ACID/JOIN/FK, mostly vertical; MongoDB = documents everywhere, single-document atomic, built-in sharding and replica sets.
**Source:** DB9_MongoDB.pdf, PDF page(s) 15.

## Schema design: embed or reference

### Q57. A popular product may receive 50,000 reviews, and the product page shows only the 3 newest. How should the reviews be stored in MongoDB?

A. Store the reviews of all products together inside one single shared document
B. Encode the reviews into the product's _id field so they load with the product
C. Embed all 50,000 reviews as one big array inside the product document itself
D. A reviews collection with product_id, plus the 3 newest embedded in the product

**Answer: D**
**Explanation:** Subset pattern: reference (separate reviews collection with product_id) + embed only the newest N in the product document.
**Source:** DB9_MongoDB.pdf, PDF page(s) 24.

### Q58. What is the main advantage of embedding related data (e.g. a film's actors) inside one MongoDB document?

A. The embedded array can grow without limit, so it scales to millions of children.
B. MongoDB checks embedded values like a foreign key, so invalid data is rejected.
C. One read returns everything, and a write to that document is atomic by itself.
D. The embedded data is never duplicated, so each update happens in only one place.

**Answer: C**
**Explanation:** Embedding: one read returns everything, and a write to one document is atomic without a transaction.
**Source:** DB9_MongoDB.pdf, PDF page(s) 18.

### Q59. A developer stores every rental of a customer as an array inside the customer document. Why is this a bad design?

A. Fields inside embedded arrays cannot be indexed, so rentals can never be searched.
B. MongoDB does not allow arrays of sub-documents, only arrays of simple scalar values.
C. Every rental rewrites a bigger document, which finally hits the 16 MB size limit.
D. Embedding makes the writes non-atomic, so a new rental could be saved only halfway.

**Answer: C**
**Explanation:** One-to-squillions must be referenced from the child. An unbounded array makes the document grow and rewrite on every insert, up to the 16 MB limit.
**Source:** DB9_MongoDB.pdf, PDF page(s) 22.

### Q60. A rentals collection stores customer_id to reference the customers collection. Which is a real drawback of this design?

A. The customer document grows with every rental until it hits the 16 MB limit.
B. Rentals can no longer be queried on their own, only together with their customer.
C. It needs a second query or $lookup, and an invalid customer_id is still accepted.
D. The customer's name is copied into every rental, so renames touch many documents.

**Answer: C**
**Explanation:** Referencing needs a second query or $lookup, and MongoDB does not check that the referenced _id exists.
**Source:** DB9_MongoDB.pdf, PDF page(s) 19.

### Q61. An LLM chatbot stores conversations. A typical conversation has about 20 messages, and the application always loads a whole conversation at once. The full history must be kept permanently. Which design fits best?

A. MongoDB, a separate collection with one document per word
B. MongoDB, messages embedded in one conversation document
C. Neo4j, one node per message linked to the next message
D. Redis only, one key per message with a 30-minute TTL

**Answer: B**
**Explanation:** Read together and bounded -> embed messages in the conversation document (MongoDB). Very long chats: bucket pattern. Redis with TTL is only for recent context.
**Source:** DB9_MongoDB.pdf, PDF page(s) 24.

### Q62. How does the lecture contrast the relational design process with the document design process?

A. Relational: list the screens first, then denormalize everything. Document: normalize to 3NF, then let $lookup answer any query later.
B. Relational: accept duplication to make reads faster. Document: forbid duplication so each fact is stored in exactly one place in practice.
C. Relational: model entities, normalize to 3NF, JOIN later. Document: list the queries first, shape documents for them, accept duplication.
D. Both start by listing the queries first; the only difference is that documents are written as JSON and tables as rows.

**Answer: C**
**Explanation:** Relational design starts from entities and normalization; document design starts from access patterns ("data that is accessed together should be stored together") and accepts controlled duplication.
**Source:** DB9_MongoDB.pdf, PDF page(s) 17.

### Q63. Which set of questions does the lecture suggest asking when choosing between embedding and referencing?

A. Is the child always read with the parent? Can the children grow without limit? Is the child updated alone or shared?
B. Is the collection already sharded? How many indexes does it have? Does every parent document have its own unique _id?
C. Is the child a string value? Is the child smaller than 16 MB? Is the parent stored on the primary node of the replica set?
D. Does the child need a foreign key? Is the parent normalized to 3NF? Is a transaction coordinator available in the cluster?

**Answer: A**
**Explanation:** The three questions from the decision guide: always read together? unbounded growth? updated independently or shared?
**Source:** DB9_MongoDB.pdf, PDF page(s) 20.

### Q64. Which combination lists real drawbacks of embedding?

A. Every read needs a second query, writes are never atomic, and embedded fields can never be indexed or updated.
B. MongoDB rejects embedded arrays, embedded fields cannot be changed with $set, and one read cannot return the child.
C. Embedded data needs a $lookup to be read, every write runs as a multi-document transaction, and duplication is impossible.
D. The document grows toward the 16 MB limit, duplicated data needs many updates, and the child is hard to query alone.

**Answer: D**
**Explanation:** Cons of embedding from the slide: growth up to 16 MB, duplicated data to update in many places, and the child is hard to query on its own (e.g. all actors needs $unwind).
**Source:** DB9_MongoDB.pdf, PDF page(s) 18.

### Q65. Which benefits does referencing bring, according to the lecture?

A. One read returns parent and child together, and MongoDB checks the foreign key automatically on every insert.
B. No duplication and small documents, the child can be queried or updated alone, and it scales to millions.
C. Parent and child are always written atomically, so no transaction is needed, even in different collections.
D. The child is copied into every parent, so a rename must be applied once instead of in many places.

**Answer: B**
**Explanation:** Referencing stores each child once (no duplication), allows independent queries/updates, and scales to unbounded children. The price is a second query or $lookup and no FK check.
**Source:** DB9_MongoDB.pdf, PDF page(s) 19.

## MongoDB querying and aggregation

### Q66. An e-commerce startup sells laptops, shoes and books. Each product type has very different attributes, new attributes are added every week, and the product page always loads one whole product. Which database fits best?

A. Neo4j, one node per attribute value
B. Redis Sorted Set, one member per product
C. Cassandra, one table per product attribute
D. MongoDB, one document per product

**Answer: D**
**Explanation:** Document model: varied attributes, frequent schema change, one product read as one document. Classic MongoDB workload.
**Source:** DB9_MongoDB.pdf, PDF page(s) 33.

### Q67. Why does a query such as "films with actors.name = X" need no $unwind and no JOIN?

A. MongoDB silently creates a hidden JOIN between the films collection and a separate actors collection at query time.
B. The actors are embedded in the film document, so the filter on the array is evaluated directly on each film.
C. actors.name is a foreign key, and MongoDB resolves foreign keys automatically while running the query.
D. MongoDB copies every film into a temporary actors collection before the query starts, then filters that copy.

**Answer: B**
**Explanation:** Searching inside arrays of embedded documents is the payoff of embedding: no $unwind and no JOIN are needed.
**Source:** DB9_MongoDB.pdf, PDF page(s) 27.

### Q68. Why do most business operations on a well-embedded schema need no multi-document transaction?

A. MongoDB automatically wraps every update on a collection in a multi-document ACID transaction behind the scenes.
B. updateMany always locks the whole database, so no other write can interleave with the current operation.
C. MongoDB never lets two writes reach the same collection at the same time, so conflicts cannot occur.
D. All changes to one document apply all-or-nothing, and good embedding means an operation touches only one document.

**Answer: D**
**Explanation:** Updates are atomic per document. With good embedding, a business operation touches a single document, so no transaction is needed.
**Source:** DB9_MongoDB.pdf, PDF page(s) 28.

### Q69. Why does the lecture recommend putting $match early in a pipeline?

A. Later stages then process fewer documents, the same idea as filter push-down in SQL.
B. The _id index is rebuilt before $group runs, which makes grouping much faster on large inputs.
C. Because $match is the only stage that is allowed to read the collection directly from storage.
D. Because documents must always be filtered before any other stage can sort them or group them.

**Answer: A**
**Explanation:** Putting $match early reduces the number of documents flowing through later stages, like filter push-down from Session 3.
**Source:** DB9_MongoDB.pdf, PDF page(s) 29.

### Q70. Which description of aggregation stages matches the lecture?

A. $group sorts documents, $project removes documents, $unwind joins arrays together, $lookup creates indexes on a collection.
B. $group picks fields, $project groups documents, $unwind merges an array into one element, $lookup deletes matching documents.
C. $group groups and aggregates, $project picks fields, $unwind emits one document per array element, $lookup joins collections.
D. $group filters documents, $project joins collections, $unwind counts array elements, $lookup groups documents by _id.

**Answer: C**
**Explanation:** Stage roles: $match = WHERE/HAVING, $group = GROUP BY, $project = SELECT list, $unwind = one output document per array element, $lookup = LEFT JOIN.
**Source:** DB9_MongoDB.pdf, PDF page(s) 29.

### Q71. Why should the foreignField of a $lookup be indexed?

A. $lookup refuses to run at all when the foreignField has no index, and returns an error for the stage.
B. An index on the foreignField turns the output array into one single sub-document for every input document.
C. The index makes MongoDB verify that every referenced _id exists, exactly like a foreign key constraint would.
D. Without it, every input document scans the other collection, like a Nested Loop without an index.

**Answer: D**
**Explanation:** $lookup behaves like a nested loop; without an index on foreignField each input document scans the whole other collection.
**Source:** DB9_MongoDB.pdf, PDF page(s) 31.

### Q72. How do MongoDB indexes and explain() terms relate to PostgreSQL concepts, and what do indexes cost?

A. COLLSCAN ~ Index Scan, IXSCAN ~ Seq Scan, multikey ~ Hash Join; indexes speed up reads and writes at no extra cost.
B. COLLSCAN ~ Seq Scan, IXSCAN + FETCH ~ Index Scan, multikey ~ GIN; B-Tree indexes speed up reads but cost writes and space.
C. COLLSCAN ~ primary key, IXSCAN ~ WAL, multikey ~ Nested Loop; indexes are only ever used for sharding the data.
D. COLLSCAN ~ GIN, IXSCAN ~ Seq Scan, multikey ~ B-Tree; indexes are free but cannot be built on array fields.

**Answer: B**
**Explanation:** Same principles as Session 2: B-Tree indexes speed up reads, cost extra writes and space. An index on an array field is a multikey index (one entry per element).
**Source:** DB9_MongoDB.pdf, PDF page(s) 32.

### Q73. Which workloads does the lecture list as a good fit for MongoDB?

A. Banking ledgers, strict integrity rules such as FK and CHECK, and heavy ad-hoc reporting built on many JOINs.
B. Highly connected data such as fraud rings and friends-of-friends queries that follow relationships of unknown depth.
C. Product catalogs with varied attributes, content management, profiles, IoT events, ML metadata and LLM chat history.
D. Multi-entity transactions that must always touch several collections together and keep foreign keys consistent.

**Answer: C**
**Explanation:** The 'Poor fit' column lists banking ledgers, heavy JOIN reporting, highly connected data (graph DB) and strict integrity rules.
**Source:** DB9_MongoDB.pdf, PDF page(s) 33.

### Q74. How does a MongoDB replica set behave during a network partition, in CAP terms?

A. One primary takes the writes; the minority side cannot accept writes in a partition, so it behaves as CP by default.
B. Every node accepts writes on both sides of the partition and merges them later, so it behaves as AP by default.
C. It gives up both consistency and availability and stops answering reads on every node until the network heals.
D. It uses a masterless ring where any node coordinates writes, so no node is special during a network partition.

**Answer: A**
**Explanation:** Replica set: one primary for writes; during a partition the minority side cannot accept writes, so by default MongoDB behaves as CP.
**Source:** DB9_MongoDB.pdf, PDF page(s) 33.

---

## Quality checks

- 74 unique IDs; four options and one correct answer per question.
- Theory only: hands-on (lab) commands are not used for new questions.
- Page citations use physical PDF numbering; slide footer numbers differ.
- 9 questions come from Quiz_6_NoSQL.pdf (text and option order kept): db-s9-q063 = Q9; db-s9-q064 = Q1; db-s9-q065 = Q3; db-s9-q067 = Q6; db-s9-q068 = Q16; db-s9-q069 = Q17; db-s9-q070 = Q20; db-s9-q071 = Q30; db-s9-q076 = Q21.
- The 10 hands-on lab questions (db-s9-q053 to db-s9-q062) were retired: NoSQL is examined on theory only. Their IDs are not reused.
- JSON is a neutral import format; map its keys to the existing `session-9.ts` interface before integration.

# Session 11: NoSQL III: Graph Databases with Neo4j

Source: **DB11_Neo4j.pdf** (40 physical PDF pages).

**Questions: 49**. Each question has exactly one correct option. Answer explanations and page citations are included for Study Hub.

## Topic coverage

- Why graph databases?: 8 questions
- The property graph model: 11 questions
- Cypher: querying with patterns: 13 questions
- Paths and recommendations: 10 questions
- When to use a graph database: 7 questions

## Why graph databases?

### Q01. Why does the lecture introduce graph databases after document, key-value and wide-column stores?

A. Those stores cannot hold more than a few gigabytes of data, so a different kind of system is needed.
B. Graph databases replace SQL entirely, so that PostgreSQL is no longer needed in any application.
C. Those stores answer questions about one thing well, but not about the connections between things.
D. Those stores have no support for indexes of any kind, so queries on them are always very slow.

**Answer: C**
**Explanation:** When the relationships are the data, store them as first-class citizens.
**Source:** DB11_Neo4j.pdf, PDF page(s) 4.

### Q02. What common pattern do the graph use cases (social network, e-commerce, fraud detection, IT networks, knowledge graphs) share?

A. The answer is a path through many entities, and the number of hops is not fixed in advance.
B. The data sits in one huge table, and the answer is a sum that is computed over a single column.
C. The data is always smaller than RAM, and every question is answered by reading one key only.
D. The data has a rigid schema that never changes, so each question has the same fixed shape.

**Answer: A**
**Explanation:** Examples: friends of friends, 'customers who bought X also bought', rings of accounts sharing a phone or IP, what breaks if a router fails.
**Source:** DB11_Neo4j.pdf, PDF page(s) 6.

### Q03. How are knowledge graphs related to AI, according to the lecture?

A. They replace the transformer inside an LLM, so that no training data is needed for the model as a rule.
B. They are used only to store the weight matrices of neural networks between two training runs.
C. They turn every relationship into a foreign key, so that an LLM can then run plain SQL on it.
D. They feed GraphRAG, grounding LLM answers on entities and relations, and give features to GNNs.

**Answer: D**
**Explanation:** AI Context box of slide 1.1.
**Source:** DB11_Neo4j.pdf, PDF page(s) 6.

### Q04. On dvdrental, finding actors within 3 co-star steps with a SQL JOIN chain produced about 4.9 million rows to find 200 distinct actors. Why?

A. PostgreSQL has a known bug with self-JOINs on the film_actor table in this case.
B. The JOIN chain lists every path, including duplicates, instead of each actor once.
C. The film_actor table had no primary key, so its rows were duplicated in storage.
D. SQL can never remove duplicate rows, even when the query uses SELECT DISTINCT.

**Answer: B**
**Explanation:** The JOIN chain enumerates every path including duplicates. Neo4j's path search uses BFS with a visited set instead.
**Source:** DB11_Neo4j.pdf, PDF page(s) 7.

### Q05. What is the drawback of answering 'actors within N co-star steps' with a chain of self-JOINs?

A. Only the first step can run, because a JOIN cannot be repeated more than once in a query.
B. Each extra step needs 2 more self-JOINs, and the depth is hard-coded in the query text.
C. The query needs a special graph index that PostgreSQL does not offer in any of its versions.
D. Each extra step halves the number of rows, so the result finally becomes completely empty.

**Answer: B**
**Explanation:** Measured: 1 step = 127 rows (99 distinct), 2 steps = 25,918 rows (199 distinct), 3 steps = 4,876,774 rows (200 distinct).
**Source:** DB11_Neo4j.pdf, PDF page(s) 7.

### Q06. What does 'index-free adjacency' in a graph database mean for query cost?

A. Each hop is a B-Tree lookup, so the cost grows with the total size of the tables.
B. No index is ever used in a graph database, not even to find the starting node.
C. Each hop follows a stored pointer, so cost grows with the part of the graph touched.
D. Relationships are computed by a JOIN at query time, exactly as they are in SQL.

**Answer: C**
**Explanation:** Each node stores direct references to its relationships: one hop = follow a pointer, O(1). Cost grows with the part of the graph touched. Indexes are still used to find the start node.
**Source:** DB11_Neo4j.pdf, PDF page(s) 8.

### Q07. In a relational JOIN-based design each hop costs an index lookup of O(log n) per row. How does the lecture compare this with a graph database?

A. Both cost O(log n) for each hop, but a graph database simply runs on faster disks than SQL does as a rule.
B. A graph hop follows a pointer in O(1), so the cost depends on the part of the graph that is touched.
C. A graph database is slower for each single hop, but it needs far fewer hops to answer a question.
D. A graph database derives the cost from the number of labels that exist in the whole database.

**Answer: B**
**Explanation:** Relational: cost grows with the size of the tables. Graph: cost grows with the part of the graph you touch.
**Source:** DB11_Neo4j.pdf, PDF page(s) 8.

### Q08. Where are indexes still used in a graph database such as Neo4j?

A. For every single hop, because each relationship is stored inside a B-Tree.
B. Nowhere at all, because Neo4j has no index of any kind in its storage.
C. Only to sort the final result before it is returned to the client.
D. To find the starting node; after that, traversal just follows pointers.

**Answer: D**
**Explanation:** The 'honest note' of slide 1.3.
**Source:** DB11_Neo4j.pdf, PDF page(s) 8.

## The property graph model

### Q09. Which statement about the building blocks of a property graph is correct?

A. A node is an entity with labels; a relationship joins two nodes with one type and a direction; properties are key-value pairs.
B. A node has exactly one label and no properties; a relationship has no direction and joins any number of nodes.
C. A relationship has several types and always joins one node to itself only; properties exist only on nodes of the graph.
D. A label is a key-value pair stored on a relationship; a property is the type that is given to a node.

**Answer: A**
**Explanation:** Example: (:Actor)-[:ACTED_IN]->(:Film) and a date on the :RENTED relationship.
**Source:** DB11_Neo4j.pdf, PDF page(s) 10.

### Q10. In the dvdrental graph, where is the date of a rental stored?

A. As a label that is attached to the :Customer node of that rental
B. As a separate :Date node that exists for each distinct date value
C. As a property on the RENTED relationship between :Customer and :Film
D. Inside the key of the :Film node that was rented on that date

**Answer: C**
**Explanation:** Property: key-value pairs on nodes and relationships (date on :RENTED).
**Source:** DB11_Neo4j.pdf, PDF page(s) 10.

### Q11. What does 'schema-optional' mean for a property graph (like MongoDB)?

A. Every node of a label must have the same properties, which is enforced when the node is created.
B. A graph database cannot store properties at all, so every value has to be modeled as a node as a rule.
C. The schema is generated automatically from the data and can never be changed by the user.
D. Two nodes with the same label may have different properties; constraints can be added when needed.

**Answer: D**
**Explanation:** Constraints (e.g. UNIQUE) are optional and added later (slide 3.6).
**Source:** DB11_Neo4j.pdf, PDF page(s) 10.

### Q12. Which vocabulary mapping between PostgreSQL and Neo4j is correct?

A. Table: Relationship. Row: Property. Column: Node. Foreign key: Label. Recursive CTE: MERGE.
B. Table: Label. Row: Node. Column: Property. Join table: Relationship. Recursive CTE: variable-length path.
C. Table: Node. Row: Label. Column: Relationship. Foreign key: Property. Recursive CTE: CREATE in most cases.
D. Table: Property. Row: Relationship. Column: Label. Foreign key: Node. Recursive CTE: DETACH DELETE.

**Answer: B**
**Explanation:** Slide 2.2 also maps SELECT ... FROM ... WHERE to MATCH ... WHERE ... RETURN and SQL to Cypher.
**Source:** DB11_Neo4j.pdf, PDF page(s) 11.

### Q13. What is the key shift between SQL and a graph database regarding relationships?

A. In SQL a relationship is stored once and reused; in a graph a JOIN recomputes it for every query.
B. Both compute relationships at query time, but a graph database simply uses a faster kind of JOIN.
C. In SQL a JOIN computes a relationship at query time; in a graph it is stored once, at write time.
D. In a graph database relationships are never stored, so they are rebuilt from the properties.

**Answer: C**
**Explanation:** 'A relationship is stored once and reused.'
**Source:** DB11_Neo4j.pdf, PDF page(s) 11.

### Q14. How were the dvdrental tables mapped to a property graph?

A. Entity tables became nodes, join tables relationships, rental a RENTED relationship, address a property.
B. Every table became one single node that keeps all of the rows of that table in one large list property.
C. Every column became a node and every row became a relationship that connects those column nodes together.
D. Only the film table became a node, and every other table became a property that is stored on the films.

**Answer: A**
**Explanation:** Address/city/country are properties because the lab never traverses them.
**Source:** DB11_Neo4j.pdf, PDF page(s) 12.

### Q15. Why did the join tables film_actor and film_category become relationships without extra data?

A. They only connect two things and carry no data of their own, so ACTED_IN or IN_CATEGORY is enough.
B. Neo4j cannot store any table that has two foreign keys, so these tables had to be dropped as a rule.
C. Join tables contain exactly the same rows as the film table, so they would be duplicates.
D. Relationships can only be created from tables that already have a single-column primary key.

**Answer: A**
**Explanation:** Join table -> relationship, as in the vocabulary slide.
**Source:** DB11_Neo4j.pdf, PDF page(s) 12.

### Q16. When modeling dvdrental as a property graph, which choice follows the course guidelines?

A. Store each table as one single node, keeping all of its rows in a list property.
B. Create a separate node for every rating value, every year and every length.
C. Store the actors as a list property film.actors on every :Film node instead.
D. Make length and rating properties of :Film, and make ACTED_IN a relationship.

**Answer: D**
**Explanation:** Node = a thing you start from or reach; relationship = a connection you traverse; property = only describes/filters. Mistakes: everything as properties, or everything as nodes.
**Source:** DB11_Neo4j.pdf, PDF page(s) 13.

### Q17. Which rules of thumb decide whether something is a node, a relationship, a property or a label?

A. Node: a value used for filtering. Relationship: a column of a table. Property: a thing to start from. Label: a number.
B. Node: anything that holds a number. Relationship: anything that holds text. Property: any date. Label: a key.
C. Node: a thing you start from. Relationship: a link you traverse. Property: a descriptive value. Label: a category.
D. Node: only a table name. Relationship: only a foreign key. Property: only a primary key. Label: only an index.

**Answer: C**
**Explanation:** Slide 2.4: 'Make it a...' table.
**Source:** DB11_Neo4j.pdf, PDF page(s) 13.

### Q18. What are the two classic modelling mistakes in a property graph?

A. Using labels at all, and using more than one relationship type between the same two nodes.
B. Everything as properties, losing traversal, and everything as nodes, making the graph huge.
C. Storing dates as properties, and storing names as properties on the nodes of the graph.
D. Creating relationships when the data is written, and creating indexes on the properties.

**Answer: B**
**Explanation:** Model for your questions (as in Session 9).
**Source:** DB11_Neo4j.pdf, PDF page(s) 13.

### Q19. A rental also has a payment and a staff member attached. How should it be modeled?

A. Keep it as a RENTED relationship and add the payment and staff as a list property on it as a rule.
B. Delete the payment and the staff member, because a graph cannot store this kind of data.
C. Create one separate relationship for each property value that the rental has.
D. Promote it to a :Rental node, since it now connects several things and carries its own data.

**Answer: D**
**Explanation:** The rule: model for your questions; if a relationship has to connect more than two things, it becomes a node.
**Source:** DB11_Neo4j.pdf, PDF page(s) 13.

## Cypher: querying with patterns

### Q20. What does the Cypher pattern (a:Actor)-[:ACTED_IN]->(f:Film)<-[:ACTED_IN]-(co:Actor) express?

A. An actor who directed a film in which another actor worked as the producer
B. A film that has acted in the careers of two different actors in turn
C. An actor a who acted in a film f in which another actor co also acted
D. Two films that share one common actor, matched in either direction

**Answer: C**
**Explanation:** Follow the arrows aloud: 'Kevin acted in a film that another actor acted in'. You draw the shape you are looking for.
**Source:** DB11_Neo4j.pdf, PDF page(s) 15.

### Q21. In Cypher, what do the symbols () , (a:Actor) , --> and -[:ACTED_IN*2..4]- mean?

A. Any node; a node labeled Actor bound to a; an outgoing relationship; 2 to 4 ACTED_IN relationships in a path.
B. A table; a column named a; a foreign key; a loop that runs two to four times in a row, then stops.
C. Any relationship; a label named Actor; an incoming node; a path of exactly 2 and exactly 4 relationships.
D. A transaction; a variable of type Actor; a delete command; a limit of 2 to 4 rows in the result.

**Answer: A**
**Explanation:** Cypher is 'ASCII art': () nodes, -[]-> relationships, labels after a colon.
**Source:** DB11_Neo4j.pdf, PDF page(s) 15.

### Q22. How is a Cypher MATCH ... WHERE ... RETURN query related to SQL?

A. MATCH is the DELETE statement, WHERE creates an index, and RETURN is the GROUP BY clause of Cypher as a rule.
B. MATCH is the SELECT list, RETURN is the FROM clause, and WHERE is used on relationships only.
C. MATCH, WHERE and RETURN must follow a fixed order, and ORDER BY cannot be used anywhere in Cypher.
D. MATCH is FROM plus JOIN as a picture, WHERE and ORDER BY work as in SQL, and RETURN is SELECT, written last.

**Answer: D**
**Explanation:** Cypher is declarative and pattern based.
**Source:** DB11_Neo4j.pdf, PDF page(s) 16.

### Q23. In a Cypher pattern the same relationship is never used twice. What is the consequence for 'co-stars of Kevin Bloom'?

A. The pattern returns each co-star only once, even when they share several films with Kevin.
B. Kevin never shows up as his own co-star through the very same ACTED_IN relationship.
C. The pattern cannot return more than one film for each of the co-stars of the actor.
D. The pattern returns the actor Kevin Bloom once for every film in which he acted.

**Answer: B**
**Explanation:** Slide 3.3 reading tip.
**Source:** DB11_Neo4j.pdf, PDF page(s) 17.

### Q24. Cypher has no GROUP BY. How does grouping work?

A. It needs a separate GROUP BY clause that is written after RETURN, just as it is in SQL and most databases.
B. Implicitly: each non-aggregated item in RETURN is the grouping key; count or collect work per group.
C. It is always done by the label of the first node that appears in the pattern of the query.
D. It is not possible at all in Cypher, so counts must be computed later in the application code.

**Answer: B**
**Explanation:** Example: RETURN a.name, count(r) groups by a.name. collect builds a list.
**Source:** DB11_Neo4j.pdf, PDF page(s) 18.

### Q25. Why is count(DISTINCT x) often needed in graph queries, as in SQL?

A. Plain count without DISTINCT always returns zero, so DISTINCT is needed to get any result.
B. DISTINCT is the only keyword that is allowed to start a MATCH pattern in a Cypher query.
C. Plain count can only be used on relationships and never on nodes of a graph database such as Neo4j.
D. One entity can be reached by several paths, e.g. a customer renting a film twice, so count repeats it.

**Answer: D**
**Explanation:** Same trap as SQL.
**Source:** DB11_Neo4j.pdf, PDF page(s) 18.

### Q26. What is the difference between CREATE and MERGE?

A. CREATE always creates, so two runs give two copies; MERGE finds or creates, so two runs change nothing.
B. CREATE finds or creates the pattern, while MERGE always creates a fresh copy of the pattern.
C. CREATE works only on relationships and MERGE works only on nodes of a property graph database.
D. They are identical, and MERGE is just an older and now deprecated way to spell the CREATE statement.

**Answer: A**
**Explanation:** MERGE = 'find it, or create it if missing'. SET adds or updates properties; WITH passes results on like a pipeline stage.
**Source:** DB11_Neo4j.pdf, PDF page(s) 19.

### Q27. What is the trap when using MERGE on a long pattern?

A. MERGE deletes every existing node that belongs to the pattern before it creates the new one.
B. MERGE can only be used on a pattern that has exactly one node and no relationship in it.
C. If a part is missing, MERGE recreates the whole pattern, so merge nodes first, then relationships.
D. MERGE silently ignores relationships in the pattern and returns an empty result to the user as a rule.

**Answer: C**
**Explanation:** Slide 3.5: 'MERGE nodes first, then relationships.'
**Source:** DB11_Neo4j.pdf, PDF page(s) 19.

### Q28. Why does deleting a node that still has relationships fail, and what is the fix?

A. DELETE always works, but the relationships of the node stay in the database as orphans.
B. DELETE needs the node to have a UNIQUE constraint, and the fix is to add such a constraint.
C. DELETE works only inside an explicit transaction, and the fix is to open one before it.
D. DELETE fails while relationships remain; DETACH DELETE removes the node and its relationships.

**Answer: D**
**Explanation:** A relationship must connect two nodes, so a node cannot be removed alone.
**Source:** DB11_Neo4j.pdf, PDF page(s) 19.

### Q29. What does a UNIQUE constraint on a node property do in Neo4j, and why can it not be put on actor names?

A. It only creates a new label; names cannot be unique because Neo4j has no string type at all.
B. It enforces uniqueness and an index; names are not unique, as two actors are named Susan Davis.
C. It encrypts the property value; names cannot be encrypted, so the constraint is rejected.
D. It deletes duplicate nodes automatically; names are always unique anyway, so it is useless.

**Answer: B**
**Explanation:** Use a plain index on actor name and a UNIQUE constraint on actor_id.
**Source:** DB11_Neo4j.pdf, PDF page(s) 20.

### Q30. What is the difference between EXPLAIN and PROFILE?

A. EXPLAIN runs the query and returns rows; PROFILE only shows the plan without running it.
B. EXPLAIN clears the plan cache of the server; PROFILE rebuilds all of the existing indexes.
C. EXPLAIN only shows the plan; PROFILE runs the query and counts the db hits.
D. They are two spellings of the same command, and both of them run the query as usual.

**Answer: C**
**Explanation:** Same principles as Session 2-3: index the properties you start from.
**Source:** DB11_Neo4j.pdf, PDF page(s) 20.

### Q31. Which mapping between Neo4j plan operators and PostgreSQL plan nodes is correct?

A. AllNodesScan and NodeByLabelScan ~ Seq Scan, NodeIndexSeek ~ Index Scan, Expand(All) has no equivalent.
B. AllNodesScan ~ Index Scan, NodeIndexSeek ~ Seq Scan, Expand(All) ~ Hash Join in the PostgreSQL planner.
C. NodeByLabelScan ~ Nested Loop, NodeIndexSeek ~ Sort, Expand(All) ~ Seq Scan in the PostgreSQL planner.
D. Every Neo4j operator is identical to the PostgreSQL operator that has the very same name and role.

**Answer: A**
**Explanation:** Expand(All) is the pointer-following step of a traversal.
**Source:** DB11_Neo4j.pdf, PDF page(s) 20.

### Q32. What is the difference between returning nodes and returning values in the Neo4j tool?

A. Returning nodes or paths gives a graph view to explore; returning values gives rows for reports.
B. Returning nodes gives a table of rows; returning values gives a drawing of circles and arrows.
C. Returning nodes is only possible for the first node of a pattern, never for any of the later nodes.
D. There is no difference between them, because the tool always draws a graph for any kind of result.

**Answer: A**
**Explanation:** Drawing thousands of nodes can freeze the browser: add LIMIT.
**Source:** DB11_Neo4j.pdf, PDF page(s) 21.

## Paths and recommendations

### Q33. What does a variable-length pattern such as -[:ACTED_IN*2..4]- mean, and why is * alone dangerous?

A. 'Exactly 24 relationships'; * alone means zero relationships and returns an empty path.
B. 'Two to four properties'; * alone means all properties of every node on the path.
C. 'Between 2 and 4 relationships'; * alone means any length and the cost can explode.
D. 'Skip 2 to 4 nodes'; * alone means the shortest path between the two end nodes.

**Answer: C**
**Explanation:** *min..max = between min and max relationships. A pattern without arrow follows relationships in both directions.
**Source:** DB11_Neo4j.pdf, PDF page(s) 23.

### Q34. Why is 'actors within 2 co-star steps' written with *2..4 and not *1..2?

A. Cypher counts nodes instead of relationships, so every pattern length is doubled by it as a rule.
B. Actor - Film - Actor is 2 relationships = 1 co-star step, so 2 steps are up to 4 relationships.
C. The first step is always skipped by the engine, so one more step has to be requested.
D. The form *1..2 is not allowed together with the ACTED_IN relationship type in a pattern.

**Answer: B**
**Explanation:** Counting hops: one co-star step passes through one film.
**Source:** DB11_Neo4j.pdf, PDF page(s) 23.

### Q35. How does shortestPath find the Bloom number, and why is it cheaper than the SQL JOIN chain?

A. It lists every path including duplicates and keeps only the shortest one at the very end.
B. It uses a B-Tree on the film_actor table and joins that table with itself again and again.
C. It needs a recursive CTE that the user has to write by hand before the query can run.
D. It runs a breadth-first search with a visited set instead of listing millions of paths.

**Answer: D**
**Explanation:** shortestPath returns one of the shortest chains; allShortestPaths returns all of them (5 in the example).
**Source:** DB11_Neo4j.pdf, PDF page(s) 24.

### Q36. What is the difference between shortestPath and allShortestPaths?

A. shortestPath returns the longest chain; allShortestPaths returns the shortest chain only.
B. shortestPath works on nodes only; allShortestPaths works on properties of the nodes only.
C. shortestPath returns one of the shortest chains; allShortestPaths returns every shortest chain.
D. shortestPath needs a weight on each relationship; allShortestPaths needs no such weights.

**Answer: C**
**Explanation:** Slide 4.2: 8 relationships = Bloom number 4, with 5 shortest chains.
**Source:** DB11_Neo4j.pdf, PDF page(s) 24.

### Q37. How does the recursive CTE solution of the Bloom problem compare with Cypher?

A. SQL can do it, but you build the traversal and set a maximum depth; Cypher needs one pattern.
B. SQL cannot express the problem at all, so a graph database is mandatory for solving it.
C. SQL is shorter and faster, because JOINs are optimized for exactly this kind of problem.
D. Cypher also needs a recursive CTE, but the database hides that CTE from the user of the query.

**Answer: A**
**Explanation:** Takeaway of slide 4.3.
**Source:** DB11_Neo4j.pdf, PDF page(s) 25.

### Q38. What kind of recommendation does the pattern (film)<-[:RENTED]-(customer)-[:RENTED]->(other film) implement?

A. User-based content filtering: films that belong to the same category as the first one
B. A random recommendation that picks among the most recently added films in the store
C. A PageRank score that is computed over every customer of the whole rental graph
D. Item-based collaborative filtering: films rented by the same customers, ranked by count

**Answer: D**
**Explanation:** Real systems add weights, time decay and embeddings (Session 12).
**Source:** DB11_Neo4j.pdf, PDF page(s) 26.

### Q39. In the 'also rented' recommendation, why is the film itself excluded and why is count(DISTINCT customer) used?

A. The film has no RENTED relationship, and DISTINCT removes every node from the result.
B. Otherwise the film itself would rank first, and DISTINCT counts each customer only once.
C. Neo4j cannot return the start node of a pattern, and DISTINCT only sorts the result.
D. Neither is needed, because both of them are only used to format the displayed output.

**Answer: B**
**Explanation:** WHERE other.title <> 'Grit Clockwork' ... count(DISTINCT c).
**Source:** DB11_Neo4j.pdf, PDF page(s) 26.

### Q40. Which algorithm families does the Neo4j Graph Data Science library offer, and what question does each answer?

A. Centrality: which groups fit together; Community: cheapest route; Similarity: who is important; Path finding: vectors; Embeddings: bridges.
B. Centrality: who is important; Community: which groups fit; Similarity: who rents alike; Path finding: cheapest route; Embeddings: vectors for ML.
C. Centrality: vectors for ML; Community: who is important; Similarity: cheapest route; Path finding: groups; Embeddings: who rents alike.
D. The library offers one single algorithm, PageRank, and that one algorithm answers every one of these questions as well.

**Answer: B**
**Explanation:** Not required for the exam in depth: know the names and what they answer (PageRank, Betweenness / Louvain, Label Propagation / Node Similarity / Dijkstra, A* / FastRP, Node2Vec).
**Source:** DB11_Neo4j.pdf, PDF page(s) 27.

### Q41. A fraud team wants to find rings of fake accounts. Which graph algorithm family does the lecture associate with this?

A. Embeddings, such as Dijkstra or A* on weighted edges of a graph
B. Centrality, such as Jaccard similarity of two nodes in a graph
C. Path finding, such as FastRP or Node2Vec vectors of nodes
D. Community detection, such as Louvain or Label Propagation

**Answer: D**
**Explanation:** 'Fraud teams use community detection to find rings of fake accounts.'
**Source:** DB11_Neo4j.pdf, PDF page(s) 27.

### Q42. How do node embeddings connect the graph session to the next session on vector databases?

A. They turn graph structure into vectors that can be stored and searched in a vector database.
B. They turn stored vectors back into relational tables so that SQL can be used to read them.
C. They replace the property graph model with a relational model that is easier to search.
D. They act as a kind of constraint that stops duplicate nodes from being added to the graph.

**Answer: A**
**Explanation:** FastRP and Node2Vec are the examples named on slide 4.5.
**Source:** DB11_Neo4j.pdf, PDF page(s) 27.

## When to use a graph database

### Q43. A bank wants to find rings of fake accounts that share phone numbers, devices or IP addresses through chains of unknown length. Which database fits best?

A. ClickHouse (columnar)
B. Redis (key-value)
C. Cassandra (wide-column)
D. Neo4j (graph database)

**Answer: D**
**Explanation:** Questions about paths with many or unknown hops (fraud rings, recommendations, dependencies) are the strength of a graph database.
**Source:** DB11_Neo4j.pdf, PDF page(s) 28.

### Q44. Which situations are a good fit and which are a poor fit for a graph database?

A. Good: simple CRUD and big reports over all rows. Poor: recommendations, fraud rings, knowledge graphs.
B. Good: huge key lookups and time series. Poor: any question that needs more than a single hop.
C. Good: many or unknown hops, recommendations, fraud rings. Poor: simple CRUD, big reports, huge key lookups.
D. Good: every workload, since a graph can model any data. Poor: none, so it can replace all others.

**Answer: C**
**Explanation:** Slide 4.6: big reports -> SQL or columnar; key lookups at huge scale -> Redis or Cassandra; also poor: large binary or time-series data.
**Source:** DB11_Neo4j.pdf, PDF page(s) 28.

### Q45. Why do graph databases like Neo4j usually scale reads with replicas rather than by sharding the graph?

A. Graphs are always small enough to fit in the RAM of a single laptop.
B. Sharding is impossible because graph nodes have no unique identifier.
C. Sharding cuts relationships, so traversals would jump between machines.
D. Neo4j is masterless like Cassandra, so it never needs any sharding.

**Answer: C**
**Explanation:** Sharding cuts relationships, so traversals would jump between machines. Neo4j uses read replicas and one write leader (Raft), choosing C over A.
**Source:** DB11_Neo4j.pdf, PDF page(s) 28.

### Q46. In CAP terms, how does the lecture describe a graph database that has one write leader per database (Raft)?

A. It chooses availability over consistency, like Cassandra.
B. It chooses partition tolerance and drops both C and A.
C. It is not affected by CAP, since graphs are not distributed.
D. It chooses consistency over availability (C over A).

**Answer: D**
**Explanation:** Remember Session 8 (Sharding): one write leader per database, reads scale with replicas.
**Source:** DB11_Neo4j.pdf, PDF page(s) 28.

### Q47. In the comparison 'same data, four models', how is a 'Bloom number at any depth' answered in each system?

A. PostgreSQL: GROUP BY clause. MongoDB: $match stage. Neo4j: a MERGE statement.
B. PostgreSQL: recursive CTE. MongoDB: $graphLookup (limited). Neo4j: shortestPath.
C. PostgreSQL: shortestPath. MongoDB: recursive CTE. Neo4j: a $lookup stage.
D. All three answer it with one simple SELECT statement on a single table as a rule.

**Answer: B**
**Explanation:** 'Co-stars of an actor': 2 self-JOINs / $unwind + $lookup / 1 pattern. 'Also rented': 5 JOINs / 2 $lookup / 1 pattern.
**Source:** DB11_Neo4j.pdf, PDF page(s) 29.

### Q48. Which question is NOT a strength of a graph database in the four-model comparison?

A. Co-stars of an actor, which are found in one pattern
B. The Bloom number at any depth, found with shortestPath
C. Revenue per month, which is a GROUP BY report
D. 'Customers who rented this also rented...' recommendations

**Answer: C**
**Explanation:** Revenue per month: GROUP BY in PostgreSQL, pipeline in MongoDB, 'possible, not its strength' in Neo4j.
**Source:** DB11_Neo4j.pdf, PDF page(s) 29.

### Q49. How should PostgreSQL and a graph database be combined, according to the polyglot persistence message?

A. Keep transactions and reports in PostgreSQL, and copy the connections into a graph.
B. Move all of the data into the graph and then delete PostgreSQL from the architecture.
C. Use the graph for the transactions and PostgreSQL for the questions about paths.
D. Store the same data in both systems and never keep the two copies in sync again.

**Answer: A**
**Explanation:** Session 12 adds one more model: vectors.
**Source:** DB11_Neo4j.pdf, PDF page(s) 29.

---

## Quality checks

- 49 unique IDs; four options and one correct answer per question.
- Theory only: hands-on (lab) commands are not used for new questions.
- Page citations use physical PDF numbering; slide footer numbers differ.
- 5 questions come from Quiz_6_NoSQL.pdf (text and option order kept): db-s11-q004 = Q2; db-s11-q006 = Q8; db-s11-q016 = Q23; db-s11-q043 = Q28; db-s11-q045 = Q12.
- JSON is a neutral import format; map its keys to the existing `session-11.ts` interface before integration.

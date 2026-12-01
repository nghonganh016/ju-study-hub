import type { Chapter } from "@/types/quiz";

export const session11: Chapter = {
  "id": "session-11",
  "title": "Session 11: NoSQL III: Graph Databases with Neo4j",
  "description": "49 câu hỏi lý thuyết về graph database, property graph model, Cypher và Neo4j.",
  "revision": 1,
  "questions": [
    {
      "id": "db-s11-q001",
      "prompt": "Why does the lecture introduce graph databases after document, key-value and wide-column stores?",
      "options": [
        {
          "id": "a",
          "text": "Those stores cannot hold more than a few gigabytes of data, so a different kind of system is needed."
        },
        {
          "id": "b",
          "text": "Graph databases replace SQL entirely, so that PostgreSQL is no longer needed in any application."
        },
        {
          "id": "c",
          "text": "Those stores answer questions about one thing well, but not about the connections between things."
        },
        {
          "id": "d",
          "text": "Those stores have no support for indexes of any kind, so queries on them are always very slow."
        }
      ],
      "correctOptionId": "c",
      "explanation": "When the relationships are the data, store them as first-class citizens.",
      "source": "/references/database-session-11-slides.pdf#page=4",
      "topic": "Why graph databases?",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 4,
          "slideNumber": 4,
          "slideTitle": "Recap: Where are we?"
        }
      ]
    },
    {
      "id": "db-s11-q002",
      "prompt": "What common pattern do the graph use cases (social network, e-commerce, fraud detection, IT networks, knowledge graphs) share?",
      "options": [
        {
          "id": "a",
          "text": "The answer is a path through many entities, and the number of hops is not fixed in advance."
        },
        {
          "id": "b",
          "text": "The data sits in one huge table, and the answer is a sum that is computed over a single column."
        },
        {
          "id": "c",
          "text": "The data is always smaller than RAM, and every question is answered by reading one key only."
        },
        {
          "id": "d",
          "text": "The data has a rigid schema that never changes, so each question has the same fixed shape."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Examples: friends of friends, 'customers who bought X also bought', rings of accounts sharing a phone or IP, what breaks if a router fails.",
      "source": "/references/database-session-11-slides.pdf#page=6",
      "topic": "Why graph databases?",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 6,
          "slideNumber": 5,
          "slideTitle": "1.1 Connected Data Is Everywhere"
        }
      ]
    },
    {
      "id": "db-s11-q003",
      "prompt": "How are knowledge graphs related to AI, according to the lecture?",
      "options": [
        {
          "id": "a",
          "text": "They replace the transformer inside an LLM, so that no training data is needed for the model as a rule."
        },
        {
          "id": "b",
          "text": "They are used only to store the weight matrices of neural networks between two training runs."
        },
        {
          "id": "c",
          "text": "They turn every relationship into a foreign key, so that an LLM can then run plain SQL on it."
        },
        {
          "id": "d",
          "text": "They feed GraphRAG, grounding LLM answers on entities and relations, and give features to GNNs."
        }
      ],
      "correctOptionId": "d",
      "explanation": "AI Context box of slide 1.1.",
      "source": "/references/database-session-11-slides.pdf#page=6",
      "topic": "Why graph databases?",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 6,
          "slideNumber": 5,
          "slideTitle": "1.1 Connected Data Is Everywhere"
        }
      ]
    },
    {
      "id": "db-s11-q004",
      "prompt": "On dvdrental, finding actors within 3 co-star steps with a SQL JOIN chain produced about 4.9 million rows to find 200 distinct actors. Why?",
      "options": [
        {
          "id": "a",
          "text": "PostgreSQL has a known bug with self-JOINs on the film_actor table in this case."
        },
        {
          "id": "b",
          "text": "The JOIN chain lists every path, including duplicates, instead of each actor once."
        },
        {
          "id": "c",
          "text": "The film_actor table had no primary key, so its rows were duplicated in storage."
        },
        {
          "id": "d",
          "text": "SQL can never remove duplicate rows, even when the query uses SELECT DISTINCT."
        }
      ],
      "correctOptionId": "b",
      "explanation": "The JOIN chain enumerates every path including duplicates. Neo4j's path search uses BFS with a visited set instead.",
      "source": "/references/database-session-11-slides.pdf#page=7",
      "topic": "Why graph databases?",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 7,
          "slideNumber": 6,
          "slideTitle": "1.2 \"Friends of Friends\" in SQL"
        }
      ]
    },
    {
      "id": "db-s11-q005",
      "prompt": "What is the drawback of answering 'actors within N co-star steps' with a chain of self-JOINs?",
      "options": [
        {
          "id": "a",
          "text": "Only the first step can run, because a JOIN cannot be repeated more than once in a query."
        },
        {
          "id": "b",
          "text": "Each extra step needs 2 more self-JOINs, and the depth is hard-coded in the query text."
        },
        {
          "id": "c",
          "text": "The query needs a special graph index that PostgreSQL does not offer in any of its versions."
        },
        {
          "id": "d",
          "text": "Each extra step halves the number of rows, so the result finally becomes completely empty."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Measured: 1 step = 127 rows (99 distinct), 2 steps = 25,918 rows (199 distinct), 3 steps = 4,876,774 rows (200 distinct).",
      "source": "/references/database-session-11-slides.pdf#page=7",
      "topic": "Why graph databases?",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 7,
          "slideNumber": 6,
          "slideTitle": "1.2 \"Friends of Friends\" in SQL"
        }
      ]
    },
    {
      "id": "db-s11-q006",
      "prompt": "What does 'index-free adjacency' in a graph database mean for query cost?",
      "options": [
        {
          "id": "a",
          "text": "Each hop is a B-Tree lookup, so the cost grows with the total size of the tables."
        },
        {
          "id": "b",
          "text": "No index is ever used in a graph database, not even to find the starting node."
        },
        {
          "id": "c",
          "text": "Each hop follows a stored pointer, so cost grows with the part of the graph touched."
        },
        {
          "id": "d",
          "text": "Relationships are computed by a JOIN at query time, exactly as they are in SQL."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Each node stores direct references to its relationships: one hop = follow a pointer, O(1). Cost grows with the part of the graph touched. Indexes are still used to find the start node.",
      "source": "/references/database-session-11-slides.pdf#page=8",
      "topic": "Why graph databases?",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 8,
          "slideNumber": 7,
          "slideTitle": "1.3 Index-Free Adjacency"
        }
      ]
    },
    {
      "id": "db-s11-q007",
      "prompt": "In a relational JOIN-based design each hop costs an index lookup of O(log n) per row. How does the lecture compare this with a graph database?",
      "options": [
        {
          "id": "a",
          "text": "Both cost O(log n) for each hop, but a graph database simply runs on faster disks than SQL does as a rule."
        },
        {
          "id": "b",
          "text": "A graph hop follows a pointer in O(1), so the cost depends on the part of the graph that is touched."
        },
        {
          "id": "c",
          "text": "A graph database is slower for each single hop, but it needs far fewer hops to answer a question."
        },
        {
          "id": "d",
          "text": "A graph database derives the cost from the number of labels that exist in the whole database."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Relational: cost grows with the size of the tables. Graph: cost grows with the part of the graph you touch.",
      "source": "/references/database-session-11-slides.pdf#page=8",
      "topic": "Why graph databases?",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 8,
          "slideNumber": 7,
          "slideTitle": "1.3 Index-Free Adjacency"
        }
      ]
    },
    {
      "id": "db-s11-q008",
      "prompt": "Where are indexes still used in a graph database such as Neo4j?",
      "options": [
        {
          "id": "a",
          "text": "For every single hop, because each relationship is stored inside a B-Tree."
        },
        {
          "id": "b",
          "text": "Nowhere at all, because Neo4j has no index of any kind in its storage."
        },
        {
          "id": "c",
          "text": "Only to sort the final result before it is returned to the client."
        },
        {
          "id": "d",
          "text": "To find the starting node; after that, traversal just follows pointers."
        }
      ],
      "correctOptionId": "d",
      "explanation": "The 'honest note' of slide 1.3.",
      "source": "/references/database-session-11-slides.pdf#page=8",
      "topic": "Why graph databases?",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 8,
          "slideNumber": 7,
          "slideTitle": "1.3 Index-Free Adjacency"
        }
      ]
    },
    {
      "id": "db-s11-q009",
      "prompt": "Which statement about the building blocks of a property graph is correct?",
      "options": [
        {
          "id": "a",
          "text": "A node is an entity with labels; a relationship joins two nodes with one type and a direction; properties are key-value pairs."
        },
        {
          "id": "b",
          "text": "A node has exactly one label and no properties; a relationship has no direction and joins any number of nodes."
        },
        {
          "id": "c",
          "text": "A relationship has several types and always joins one node to itself only; properties exist only on nodes of the graph."
        },
        {
          "id": "d",
          "text": "A label is a key-value pair stored on a relationship; a property is the type that is given to a node."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Example: (:Actor)-[:ACTED_IN]->(:Film) and a date on the :RENTED relationship.",
      "source": "/references/database-session-11-slides.pdf#page=10",
      "topic": "The property graph model",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 10,
          "slideNumber": 8,
          "slideTitle": "2.1 Building Blocks"
        }
      ]
    },
    {
      "id": "db-s11-q010",
      "prompt": "In the dvdrental graph, where is the date of a rental stored?",
      "options": [
        {
          "id": "a",
          "text": "As a label that is attached to the :Customer node of that rental"
        },
        {
          "id": "b",
          "text": "As a separate :Date node that exists for each distinct date value"
        },
        {
          "id": "c",
          "text": "As a property on the RENTED relationship between :Customer and :Film"
        },
        {
          "id": "d",
          "text": "Inside the key of the :Film node that was rented on that date"
        }
      ],
      "correctOptionId": "c",
      "explanation": "Property: key-value pairs on nodes and relationships (date on :RENTED).",
      "source": "/references/database-session-11-slides.pdf#page=10",
      "topic": "The property graph model",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 10,
          "slideNumber": 8,
          "slideTitle": "2.1 Building Blocks"
        }
      ]
    },
    {
      "id": "db-s11-q011",
      "prompt": "What does 'schema-optional' mean for a property graph (like MongoDB)?",
      "options": [
        {
          "id": "a",
          "text": "Every node of a label must have the same properties, which is enforced when the node is created."
        },
        {
          "id": "b",
          "text": "A graph database cannot store properties at all, so every value has to be modeled as a node as a rule."
        },
        {
          "id": "c",
          "text": "The schema is generated automatically from the data and can never be changed by the user."
        },
        {
          "id": "d",
          "text": "Two nodes with the same label may have different properties; constraints can be added when needed."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Constraints (e.g. UNIQUE) are optional and added later (slide 3.6).",
      "source": "/references/database-session-11-slides.pdf#page=10",
      "topic": "The property graph model",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 10,
          "slideNumber": 8,
          "slideTitle": "2.1 Building Blocks"
        }
      ]
    },
    {
      "id": "db-s11-q012",
      "prompt": "Which vocabulary mapping between PostgreSQL and Neo4j is correct?",
      "options": [
        {
          "id": "a",
          "text": "Table: Relationship. Row: Property. Column: Node. Foreign key: Label. Recursive CTE: MERGE."
        },
        {
          "id": "b",
          "text": "Table: Label. Row: Node. Column: Property. Join table: Relationship. Recursive CTE: variable-length path."
        },
        {
          "id": "c",
          "text": "Table: Node. Row: Label. Column: Relationship. Foreign key: Property. Recursive CTE: CREATE in most cases."
        },
        {
          "id": "d",
          "text": "Table: Property. Row: Relationship. Column: Label. Foreign key: Node. Recursive CTE: DETACH DELETE."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Slide 2.2 also maps SELECT ... FROM ... WHERE to MATCH ... WHERE ... RETURN and SQL to Cypher.",
      "source": "/references/database-session-11-slides.pdf#page=11",
      "topic": "The property graph model",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 11,
          "slideNumber": 9,
          "slideTitle": "2.2 Vocabulary: SQL vs. Neo4j"
        }
      ]
    },
    {
      "id": "db-s11-q013",
      "prompt": "What is the key shift between SQL and a graph database regarding relationships?",
      "options": [
        {
          "id": "a",
          "text": "In SQL a relationship is stored once and reused; in a graph a JOIN recomputes it for every query."
        },
        {
          "id": "b",
          "text": "Both compute relationships at query time, but a graph database simply uses a faster kind of JOIN."
        },
        {
          "id": "c",
          "text": "In SQL a JOIN computes a relationship at query time; in a graph it is stored once, at write time."
        },
        {
          "id": "d",
          "text": "In a graph database relationships are never stored, so they are rebuilt from the properties."
        }
      ],
      "correctOptionId": "c",
      "explanation": "'A relationship is stored once and reused.'",
      "source": "/references/database-session-11-slides.pdf#page=11",
      "topic": "The property graph model",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 11,
          "slideNumber": 9,
          "slideTitle": "2.2 Vocabulary: SQL vs. Neo4j"
        }
      ]
    },
    {
      "id": "db-s11-q014",
      "prompt": "How were the dvdrental tables mapped to a property graph?",
      "options": [
        {
          "id": "a",
          "text": "Entity tables became nodes, join tables relationships, rental a RENTED relationship, address a property."
        },
        {
          "id": "b",
          "text": "Every table became one single node that keeps all of the rows of that table in one large list property."
        },
        {
          "id": "c",
          "text": "Every column became a node and every row became a relationship that connects those column nodes together."
        },
        {
          "id": "d",
          "text": "Only the film table became a node, and every other table became a property that is stored on the films."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Address/city/country are properties because the lab never traverses them.",
      "source": "/references/database-session-11-slides.pdf#page=12",
      "topic": "The property graph model",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 12,
          "slideNumber": 10,
          "slideTitle": "2.3 dvdrental as a Graph"
        }
      ]
    },
    {
      "id": "db-s11-q015",
      "prompt": "Why did the join tables film_actor and film_category become relationships without extra data?",
      "options": [
        {
          "id": "a",
          "text": "They only connect two things and carry no data of their own, so ACTED_IN or IN_CATEGORY is enough."
        },
        {
          "id": "b",
          "text": "Neo4j cannot store any table that has two foreign keys, so these tables had to be dropped as a rule."
        },
        {
          "id": "c",
          "text": "Join tables contain exactly the same rows as the film table, so they would be duplicates."
        },
        {
          "id": "d",
          "text": "Relationships can only be created from tables that already have a single-column primary key."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Join table -> relationship, as in the vocabulary slide.",
      "source": "/references/database-session-11-slides.pdf#page=12",
      "topic": "The property graph model",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 12,
          "slideNumber": 10,
          "slideTitle": "2.3 dvdrental as a Graph"
        }
      ]
    },
    {
      "id": "db-s11-q016",
      "prompt": "When modeling dvdrental as a property graph, which choice follows the course guidelines?",
      "options": [
        {
          "id": "a",
          "text": "Store each table as one single node, keeping all of its rows in a list property."
        },
        {
          "id": "b",
          "text": "Create a separate node for every rating value, every year and every length."
        },
        {
          "id": "c",
          "text": "Store the actors as a list property film.actors on every :Film node instead."
        },
        {
          "id": "d",
          "text": "Make length and rating properties of :Film, and make ACTED_IN a relationship."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Node = a thing you start from or reach; relationship = a connection you traverse; property = only describes/filters. Mistakes: everything as properties, or everything as nodes.",
      "source": "/references/database-session-11-slides.pdf#page=13",
      "topic": "The property graph model",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 13,
          "slideNumber": 11,
          "slideTitle": "2.4 Modelling Rules of Thumb"
        }
      ]
    },
    {
      "id": "db-s11-q017",
      "prompt": "Which rules of thumb decide whether something is a node, a relationship, a property or a label?",
      "options": [
        {
          "id": "a",
          "text": "Node: a value used for filtering. Relationship: a column of a table. Property: a thing to start from. Label: a number."
        },
        {
          "id": "b",
          "text": "Node: anything that holds a number. Relationship: anything that holds text. Property: any date. Label: a key."
        },
        {
          "id": "c",
          "text": "Node: a thing you start from. Relationship: a link you traverse. Property: a descriptive value. Label: a category."
        },
        {
          "id": "d",
          "text": "Node: only a table name. Relationship: only a foreign key. Property: only a primary key. Label: only an index."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Slide 2.4: 'Make it a...' table.",
      "source": "/references/database-session-11-slides.pdf#page=13",
      "topic": "The property graph model",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 13,
          "slideNumber": 11,
          "slideTitle": "2.4 Modelling Rules of Thumb"
        }
      ]
    },
    {
      "id": "db-s11-q018",
      "prompt": "What are the two classic modelling mistakes in a property graph?",
      "options": [
        {
          "id": "a",
          "text": "Using labels at all, and using more than one relationship type between the same two nodes."
        },
        {
          "id": "b",
          "text": "Everything as properties, losing traversal, and everything as nodes, making the graph huge."
        },
        {
          "id": "c",
          "text": "Storing dates as properties, and storing names as properties on the nodes of the graph."
        },
        {
          "id": "d",
          "text": "Creating relationships when the data is written, and creating indexes on the properties."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Model for your questions (as in Session 9).",
      "source": "/references/database-session-11-slides.pdf#page=13",
      "topic": "The property graph model",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 13,
          "slideNumber": 11,
          "slideTitle": "2.4 Modelling Rules of Thumb"
        }
      ]
    },
    {
      "id": "db-s11-q019",
      "prompt": "A rental also has a payment and a staff member attached. How should it be modeled?",
      "options": [
        {
          "id": "a",
          "text": "Keep it as a RENTED relationship and add the payment and staff as a list property on it as a rule."
        },
        {
          "id": "b",
          "text": "Delete the payment and the staff member, because a graph cannot store this kind of data."
        },
        {
          "id": "c",
          "text": "Create one separate relationship for each property value that the rental has."
        },
        {
          "id": "d",
          "text": "Promote it to a :Rental node, since it now connects several things and carries its own data."
        }
      ],
      "correctOptionId": "d",
      "explanation": "The rule: model for your questions; if a relationship has to connect more than two things, it becomes a node.",
      "source": "/references/database-session-11-slides.pdf#page=13",
      "topic": "The property graph model",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 13,
          "slideNumber": 11,
          "slideTitle": "2.4 Modelling Rules of Thumb"
        }
      ]
    },
    {
      "id": "db-s11-q020",
      "prompt": "What does the Cypher pattern (a:Actor)-[:ACTED_IN]->(f:Film)<-[:ACTED_IN]-(co:Actor) express?",
      "options": [
        {
          "id": "a",
          "text": "An actor who directed a film in which another actor worked as the producer"
        },
        {
          "id": "b",
          "text": "A film that has acted in the careers of two different actors in turn"
        },
        {
          "id": "c",
          "text": "An actor a who acted in a film f in which another actor co also acted"
        },
        {
          "id": "d",
          "text": "Two films that share one common actor, matched in either direction"
        }
      ],
      "correctOptionId": "c",
      "explanation": "Follow the arrows aloud: 'Kevin acted in a film that another actor acted in'. You draw the shape you are looking for.",
      "source": "/references/database-session-11-slides.pdf#page=15",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 15,
          "slideNumber": 12,
          "slideTitle": "3.1 Cypher Is ASCII Art"
        }
      ]
    },
    {
      "id": "db-s11-q021",
      "prompt": "In Cypher, what do the symbols () , (a:Actor) , --> and -[:ACTED_IN*2..4]- mean?",
      "options": [
        {
          "id": "a",
          "text": "Any node; a node labeled Actor bound to a; an outgoing relationship; 2 to 4 ACTED_IN relationships in a path."
        },
        {
          "id": "b",
          "text": "A table; a column named a; a foreign key; a loop that runs two to four times in a row, then stops."
        },
        {
          "id": "c",
          "text": "Any relationship; a label named Actor; an incoming node; a path of exactly 2 and exactly 4 relationships."
        },
        {
          "id": "d",
          "text": "A transaction; a variable of type Actor; a delete command; a limit of 2 to 4 rows in the result."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Cypher is 'ASCII art': () nodes, -[]-> relationships, labels after a colon.",
      "source": "/references/database-session-11-slides.pdf#page=15",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 15,
          "slideNumber": 12,
          "slideTitle": "3.1 Cypher Is ASCII Art"
        }
      ]
    },
    {
      "id": "db-s11-q022",
      "prompt": "How is a Cypher MATCH ... WHERE ... RETURN query related to SQL?",
      "options": [
        {
          "id": "a",
          "text": "MATCH is the DELETE statement, WHERE creates an index, and RETURN is the GROUP BY clause of Cypher as a rule."
        },
        {
          "id": "b",
          "text": "MATCH is the SELECT list, RETURN is the FROM clause, and WHERE is used on relationships only."
        },
        {
          "id": "c",
          "text": "MATCH, WHERE and RETURN must follow a fixed order, and ORDER BY cannot be used anywhere in Cypher."
        },
        {
          "id": "d",
          "text": "MATCH is FROM plus JOIN as a picture, WHERE and ORDER BY work as in SQL, and RETURN is SELECT, written last."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Cypher is declarative and pattern based.",
      "source": "/references/database-session-11-slides.pdf#page=16",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 16,
          "slideNumber": 13,
          "slideTitle": "3.2 MATCH - WHERE - RETURN"
        }
      ]
    },
    {
      "id": "db-s11-q023",
      "prompt": "In a Cypher pattern the same relationship is never used twice. What is the consequence for 'co-stars of Kevin Bloom'?",
      "options": [
        {
          "id": "a",
          "text": "The pattern returns each co-star only once, even when they share several films with Kevin."
        },
        {
          "id": "b",
          "text": "Kevin never shows up as his own co-star through the very same ACTED_IN relationship."
        },
        {
          "id": "c",
          "text": "The pattern cannot return more than one film for each of the co-stars of the actor."
        },
        {
          "id": "d",
          "text": "The pattern returns the actor Kevin Bloom once for every film in which he acted."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Slide 3.3 reading tip.",
      "source": "/references/database-session-11-slides.pdf#page=17",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 17,
          "slideNumber": 14,
          "slideTitle": "3.3 Multi-Hop Patterns: Co-Stars"
        }
      ]
    },
    {
      "id": "db-s11-q024",
      "prompt": "Cypher has no GROUP BY. How does grouping work?",
      "options": [
        {
          "id": "a",
          "text": "It needs a separate GROUP BY clause that is written after RETURN, just as it is in SQL and most databases."
        },
        {
          "id": "b",
          "text": "Implicitly: each non-aggregated item in RETURN is the grouping key; count or collect work per group."
        },
        {
          "id": "c",
          "text": "It is always done by the label of the first node that appears in the pattern of the query."
        },
        {
          "id": "d",
          "text": "It is not possible at all in Cypher, so counts must be computed later in the application code."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Example: RETURN a.name, count(r) groups by a.name. collect builds a list.",
      "source": "/references/database-session-11-slides.pdf#page=18",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 18,
          "slideNumber": 15,
          "slideTitle": "3.4 Aggregation: No GROUP BY Needed"
        }
      ]
    },
    {
      "id": "db-s11-q025",
      "prompt": "Why is count(DISTINCT x) often needed in graph queries, as in SQL?",
      "options": [
        {
          "id": "a",
          "text": "Plain count without DISTINCT always returns zero, so DISTINCT is needed to get any result."
        },
        {
          "id": "b",
          "text": "DISTINCT is the only keyword that is allowed to start a MATCH pattern in a Cypher query."
        },
        {
          "id": "c",
          "text": "Plain count can only be used on relationships and never on nodes of a graph database such as Neo4j."
        },
        {
          "id": "d",
          "text": "One entity can be reached by several paths, e.g. a customer renting a film twice, so count repeats it."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Same trap as SQL.",
      "source": "/references/database-session-11-slides.pdf#page=18",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 18,
          "slideNumber": 15,
          "slideTitle": "3.4 Aggregation: No GROUP BY Needed"
        }
      ]
    },
    {
      "id": "db-s11-q026",
      "prompt": "What is the difference between CREATE and MERGE?",
      "options": [
        {
          "id": "a",
          "text": "CREATE always creates, so two runs give two copies; MERGE finds or creates, so two runs change nothing."
        },
        {
          "id": "b",
          "text": "CREATE finds or creates the pattern, while MERGE always creates a fresh copy of the pattern."
        },
        {
          "id": "c",
          "text": "CREATE works only on relationships and MERGE works only on nodes of a property graph database."
        },
        {
          "id": "d",
          "text": "They are identical, and MERGE is just an older and now deprecated way to spell the CREATE statement."
        }
      ],
      "correctOptionId": "a",
      "explanation": "MERGE = 'find it, or create it if missing'. SET adds or updates properties; WITH passes results on like a pipeline stage.",
      "source": "/references/database-session-11-slides.pdf#page=19",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 19,
          "slideNumber": 16,
          "slideTitle": "3.5 Writing: CREATE vs. MERGE"
        }
      ]
    },
    {
      "id": "db-s11-q027",
      "prompt": "What is the trap when using MERGE on a long pattern?",
      "options": [
        {
          "id": "a",
          "text": "MERGE deletes every existing node that belongs to the pattern before it creates the new one."
        },
        {
          "id": "b",
          "text": "MERGE can only be used on a pattern that has exactly one node and no relationship in it."
        },
        {
          "id": "c",
          "text": "If a part is missing, MERGE recreates the whole pattern, so merge nodes first, then relationships."
        },
        {
          "id": "d",
          "text": "MERGE silently ignores relationships in the pattern and returns an empty result to the user as a rule."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Slide 3.5: 'MERGE nodes first, then relationships.'",
      "source": "/references/database-session-11-slides.pdf#page=19",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 19,
          "slideNumber": 16,
          "slideTitle": "3.5 Writing: CREATE vs. MERGE"
        }
      ]
    },
    {
      "id": "db-s11-q028",
      "prompt": "Why does deleting a node that still has relationships fail, and what is the fix?",
      "options": [
        {
          "id": "a",
          "text": "DELETE always works, but the relationships of the node stay in the database as orphans."
        },
        {
          "id": "b",
          "text": "DELETE needs the node to have a UNIQUE constraint, and the fix is to add such a constraint."
        },
        {
          "id": "c",
          "text": "DELETE works only inside an explicit transaction, and the fix is to open one before it."
        },
        {
          "id": "d",
          "text": "DELETE fails while relationships remain; DETACH DELETE removes the node and its relationships."
        }
      ],
      "correctOptionId": "d",
      "explanation": "A relationship must connect two nodes, so a node cannot be removed alone.",
      "source": "/references/database-session-11-slides.pdf#page=19",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 19,
          "slideNumber": 16,
          "slideTitle": "3.5 Writing: CREATE vs. MERGE"
        }
      ]
    },
    {
      "id": "db-s11-q029",
      "prompt": "What does a UNIQUE constraint on a node property do in Neo4j, and why can it not be put on actor names?",
      "options": [
        {
          "id": "a",
          "text": "It only creates a new label; names cannot be unique because Neo4j has no string type at all."
        },
        {
          "id": "b",
          "text": "It enforces uniqueness and an index; names are not unique, as two actors are named Susan Davis."
        },
        {
          "id": "c",
          "text": "It encrypts the property value; names cannot be encrypted, so the constraint is rejected."
        },
        {
          "id": "d",
          "text": "It deletes duplicate nodes automatically; names are always unique anyway, so it is useless."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Use a plain index on actor name and a UNIQUE constraint on actor_id.",
      "source": "/references/database-session-11-slides.pdf#page=20",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 20,
          "slideNumber": 17,
          "slideTitle": "3.6 Indexes, Constraints and EXPLAIN"
        }
      ]
    },
    {
      "id": "db-s11-q030",
      "prompt": "What is the difference between EXPLAIN and PROFILE?",
      "options": [
        {
          "id": "a",
          "text": "EXPLAIN runs the query and returns rows; PROFILE only shows the plan without running it."
        },
        {
          "id": "b",
          "text": "EXPLAIN clears the plan cache of the server; PROFILE rebuilds all of the existing indexes."
        },
        {
          "id": "c",
          "text": "EXPLAIN only shows the plan; PROFILE runs the query and counts the db hits."
        },
        {
          "id": "d",
          "text": "They are two spellings of the same command, and both of them run the query as usual."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Same principles as Session 2-3: index the properties you start from.",
      "source": "/references/database-session-11-slides.pdf#page=20",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 20,
          "slideNumber": 17,
          "slideTitle": "3.6 Indexes, Constraints and EXPLAIN"
        }
      ]
    },
    {
      "id": "db-s11-q031",
      "prompt": "Which mapping between Neo4j plan operators and PostgreSQL plan nodes is correct?",
      "options": [
        {
          "id": "a",
          "text": "AllNodesScan and NodeByLabelScan ~ Seq Scan, NodeIndexSeek ~ Index Scan, Expand(All) has no equivalent."
        },
        {
          "id": "b",
          "text": "AllNodesScan ~ Index Scan, NodeIndexSeek ~ Seq Scan, Expand(All) ~ Hash Join in the PostgreSQL planner."
        },
        {
          "id": "c",
          "text": "NodeByLabelScan ~ Nested Loop, NodeIndexSeek ~ Sort, Expand(All) ~ Seq Scan in the PostgreSQL planner."
        },
        {
          "id": "d",
          "text": "Every Neo4j operator is identical to the PostgreSQL operator that has the very same name and role."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Expand(All) is the pointer-following step of a traversal.",
      "source": "/references/database-session-11-slides.pdf#page=20",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 20,
          "slideNumber": 17,
          "slideTitle": "3.6 Indexes, Constraints and EXPLAIN"
        }
      ]
    },
    {
      "id": "db-s11-q032",
      "prompt": "What is the difference between returning nodes and returning values in the Neo4j tool?",
      "options": [
        {
          "id": "a",
          "text": "Returning nodes or paths gives a graph view to explore; returning values gives rows for reports."
        },
        {
          "id": "b",
          "text": "Returning nodes gives a table of rows; returning values gives a drawing of circles and arrows."
        },
        {
          "id": "c",
          "text": "Returning nodes is only possible for the first node of a pattern, never for any of the later nodes."
        },
        {
          "id": "d",
          "text": "There is no difference between them, because the tool always draws a graph for any kind of result."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Drawing thousands of nodes can freeze the browser: add LIMIT.",
      "source": "/references/database-session-11-slides.pdf#page=21",
      "topic": "Cypher: querying with patterns",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 21,
          "slideNumber": 18,
          "slideTitle": "3.7 Reading Results: Graph or Table"
        }
      ]
    },
    {
      "id": "db-s11-q033",
      "prompt": "What does a variable-length pattern such as -[:ACTED_IN*2..4]- mean, and why is * alone dangerous?",
      "options": [
        {
          "id": "a",
          "text": "'Exactly 24 relationships'; * alone means zero relationships and returns an empty path."
        },
        {
          "id": "b",
          "text": "'Two to four properties'; * alone means all properties of every node on the path."
        },
        {
          "id": "c",
          "text": "'Between 2 and 4 relationships'; * alone means any length and the cost can explode."
        },
        {
          "id": "d",
          "text": "'Skip 2 to 4 nodes'; * alone means the shortest path between the two end nodes."
        }
      ],
      "correctOptionId": "c",
      "explanation": "*min..max = between min and max relationships. A pattern without arrow follows relationships in both directions.",
      "source": "/references/database-session-11-slides.pdf#page=23",
      "topic": "Paths and recommendations",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 23,
          "slideNumber": 19,
          "slideTitle": "4.1 Variable-Length Paths"
        }
      ]
    },
    {
      "id": "db-s11-q034",
      "prompt": "Why is 'actors within 2 co-star steps' written with *2..4 and not *1..2?",
      "options": [
        {
          "id": "a",
          "text": "Cypher counts nodes instead of relationships, so every pattern length is doubled by it as a rule."
        },
        {
          "id": "b",
          "text": "Actor - Film - Actor is 2 relationships = 1 co-star step, so 2 steps are up to 4 relationships."
        },
        {
          "id": "c",
          "text": "The first step is always skipped by the engine, so one more step has to be requested."
        },
        {
          "id": "d",
          "text": "The form *1..2 is not allowed together with the ACTED_IN relationship type in a pattern."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Counting hops: one co-star step passes through one film.",
      "source": "/references/database-session-11-slides.pdf#page=23",
      "topic": "Paths and recommendations",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 23,
          "slideNumber": 19,
          "slideTitle": "4.1 Variable-Length Paths"
        }
      ]
    },
    {
      "id": "db-s11-q035",
      "prompt": "How does shortestPath find the Bloom number, and why is it cheaper than the SQL JOIN chain?",
      "options": [
        {
          "id": "a",
          "text": "It lists every path including duplicates and keeps only the shortest one at the very end."
        },
        {
          "id": "b",
          "text": "It uses a B-Tree on the film_actor table and joins that table with itself again and again."
        },
        {
          "id": "c",
          "text": "It needs a recursive CTE that the user has to write by hand before the query can run."
        },
        {
          "id": "d",
          "text": "It runs a breadth-first search with a visited set instead of listing millions of paths."
        }
      ],
      "correctOptionId": "d",
      "explanation": "shortestPath returns one of the shortest chains; allShortestPaths returns all of them (5 in the example).",
      "source": "/references/database-session-11-slides.pdf#page=24",
      "topic": "Paths and recommendations",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 24,
          "slideNumber": 20,
          "slideTitle": "4.2 Six Degrees of Kevin Bacon Bloom"
        }
      ]
    },
    {
      "id": "db-s11-q036",
      "prompt": "What is the difference between shortestPath and allShortestPaths?",
      "options": [
        {
          "id": "a",
          "text": "shortestPath returns the longest chain; allShortestPaths returns the shortest chain only."
        },
        {
          "id": "b",
          "text": "shortestPath works on nodes only; allShortestPaths works on properties of the nodes only."
        },
        {
          "id": "c",
          "text": "shortestPath returns one of the shortest chains; allShortestPaths returns every shortest chain."
        },
        {
          "id": "d",
          "text": "shortestPath needs a weight on each relationship; allShortestPaths needs no such weights."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Slide 4.2: 8 relationships = Bloom number 4, with 5 shortest chains.",
      "source": "/references/database-session-11-slides.pdf#page=24",
      "topic": "Paths and recommendations",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 24,
          "slideNumber": 20,
          "slideTitle": "4.2 Six Degrees of Kevin Bacon Bloom"
        }
      ]
    },
    {
      "id": "db-s11-q037",
      "prompt": "How does the recursive CTE solution of the Bloom problem compare with Cypher?",
      "options": [
        {
          "id": "a",
          "text": "SQL can do it, but you build the traversal and set a maximum depth; Cypher needs one pattern."
        },
        {
          "id": "b",
          "text": "SQL cannot express the problem at all, so a graph database is mandatory for solving it."
        },
        {
          "id": "c",
          "text": "SQL is shorter and faster, because JOINs are optimized for exactly this kind of problem."
        },
        {
          "id": "d",
          "text": "Cypher also needs a recursive CTE, but the database hides that CTE from the user of the query."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Takeaway of slide 4.3.",
      "source": "/references/database-session-11-slides.pdf#page=25",
      "topic": "Paths and recommendations",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 25,
          "slideNumber": 21,
          "slideTitle": "4.3 The Same Question in SQL: Recursive CTE"
        }
      ]
    },
    {
      "id": "db-s11-q038",
      "prompt": "What kind of recommendation does the pattern (film)<-[:RENTED]-(customer)-[:RENTED]->(other film) implement?",
      "options": [
        {
          "id": "a",
          "text": "User-based content filtering: films that belong to the same category as the first one"
        },
        {
          "id": "b",
          "text": "A random recommendation that picks among the most recently added films in the store"
        },
        {
          "id": "c",
          "text": "A PageRank score that is computed over every customer of the whole rental graph"
        },
        {
          "id": "d",
          "text": "Item-based collaborative filtering: films rented by the same customers, ranked by count"
        }
      ],
      "correctOptionId": "d",
      "explanation": "Real systems add weights, time decay and embeddings (Session 12).",
      "source": "/references/database-session-11-slides.pdf#page=26",
      "topic": "Paths and recommendations",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 26,
          "slideNumber": 22,
          "slideTitle": "4.4 Recommendation: \"Also Rented...\""
        }
      ]
    },
    {
      "id": "db-s11-q039",
      "prompt": "In the 'also rented' recommendation, why is the film itself excluded and why is count(DISTINCT customer) used?",
      "options": [
        {
          "id": "a",
          "text": "The film has no RENTED relationship, and DISTINCT removes every node from the result."
        },
        {
          "id": "b",
          "text": "Otherwise the film itself would rank first, and DISTINCT counts each customer only once."
        },
        {
          "id": "c",
          "text": "Neo4j cannot return the start node of a pattern, and DISTINCT only sorts the result."
        },
        {
          "id": "d",
          "text": "Neither is needed, because both of them are only used to format the displayed output."
        }
      ],
      "correctOptionId": "b",
      "explanation": "WHERE other.title <> 'Grit Clockwork' ... count(DISTINCT c).",
      "source": "/references/database-session-11-slides.pdf#page=26",
      "topic": "Paths and recommendations",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 26,
          "slideNumber": 22,
          "slideTitle": "4.4 Recommendation: \"Also Rented...\""
        }
      ]
    },
    {
      "id": "db-s11-q040",
      "prompt": "Which algorithm families does the Neo4j Graph Data Science library offer, and what question does each answer?",
      "options": [
        {
          "id": "a",
          "text": "Centrality: which groups fit together; Community: cheapest route; Similarity: who is important; Path finding: vectors; Embeddings: bridges."
        },
        {
          "id": "b",
          "text": "Centrality: who is important; Community: which groups fit; Similarity: who rents alike; Path finding: cheapest route; Embeddings: vectors for ML."
        },
        {
          "id": "c",
          "text": "Centrality: vectors for ML; Community: who is important; Similarity: cheapest route; Path finding: groups; Embeddings: who rents alike."
        },
        {
          "id": "d",
          "text": "The library offers one single algorithm, PageRank, and that one algorithm answers every one of these questions as well."
        }
      ],
      "correctOptionId": "b",
      "explanation": "Not required for the exam in depth: know the names and what they answer (PageRank, Betweenness / Louvain, Label Propagation / Node Similarity / Dijkstra, A* / FastRP, Node2Vec).",
      "source": "/references/database-session-11-slides.pdf#page=27",
      "topic": "Paths and recommendations",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 27,
          "slideNumber": 23,
          "slideTitle": "4.5 Graph Algorithms (Names to Know)"
        }
      ]
    },
    {
      "id": "db-s11-q041",
      "prompt": "A fraud team wants to find rings of fake accounts. Which graph algorithm family does the lecture associate with this?",
      "options": [
        {
          "id": "a",
          "text": "Embeddings, such as Dijkstra or A* on weighted edges of a graph"
        },
        {
          "id": "b",
          "text": "Centrality, such as Jaccard similarity of two nodes in a graph"
        },
        {
          "id": "c",
          "text": "Path finding, such as FastRP or Node2Vec vectors of nodes"
        },
        {
          "id": "d",
          "text": "Community detection, such as Louvain or Label Propagation"
        }
      ],
      "correctOptionId": "d",
      "explanation": "'Fraud teams use community detection to find rings of fake accounts.'",
      "source": "/references/database-session-11-slides.pdf#page=27",
      "topic": "Paths and recommendations",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 27,
          "slideNumber": 23,
          "slideTitle": "4.5 Graph Algorithms (Names to Know)"
        }
      ]
    },
    {
      "id": "db-s11-q042",
      "prompt": "How do node embeddings connect the graph session to the next session on vector databases?",
      "options": [
        {
          "id": "a",
          "text": "They turn graph structure into vectors that can be stored and searched in a vector database."
        },
        {
          "id": "b",
          "text": "They turn stored vectors back into relational tables so that SQL can be used to read them."
        },
        {
          "id": "c",
          "text": "They replace the property graph model with a relational model that is easier to search."
        },
        {
          "id": "d",
          "text": "They act as a kind of constraint that stops duplicate nodes from being added to the graph."
        }
      ],
      "correctOptionId": "a",
      "explanation": "FastRP and Node2Vec are the examples named on slide 4.5.",
      "source": "/references/database-session-11-slides.pdf#page=27",
      "topic": "Paths and recommendations",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 27,
          "slideNumber": 23,
          "slideTitle": "4.5 Graph Algorithms (Names to Know)"
        }
      ]
    },
    {
      "id": "db-s11-q043",
      "prompt": "A bank wants to find rings of fake accounts that share phone numbers, devices or IP addresses through chains of unknown length. Which database fits best?",
      "options": [
        {
          "id": "a",
          "text": "ClickHouse (columnar)"
        },
        {
          "id": "b",
          "text": "Redis (key-value)"
        },
        {
          "id": "c",
          "text": "Cassandra (wide-column)"
        },
        {
          "id": "d",
          "text": "Neo4j (graph database)"
        }
      ],
      "correctOptionId": "d",
      "explanation": "Questions about paths with many or unknown hops (fraud rings, recommendations, dependencies) are the strength of a graph database.",
      "source": "/references/database-session-11-slides.pdf#page=28",
      "topic": "When to use a graph database",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 28,
          "slideNumber": 24,
          "slideTitle": "4.6 When (Not) to Use a Graph Database"
        }
      ]
    },
    {
      "id": "db-s11-q044",
      "prompt": "Which situations are a good fit and which are a poor fit for a graph database?",
      "options": [
        {
          "id": "a",
          "text": "Good: simple CRUD and big reports over all rows. Poor: recommendations, fraud rings, knowledge graphs."
        },
        {
          "id": "b",
          "text": "Good: huge key lookups and time series. Poor: any question that needs more than a single hop."
        },
        {
          "id": "c",
          "text": "Good: many or unknown hops, recommendations, fraud rings. Poor: simple CRUD, big reports, huge key lookups."
        },
        {
          "id": "d",
          "text": "Good: every workload, since a graph can model any data. Poor: none, so it can replace all others."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Slide 4.6: big reports -> SQL or columnar; key lookups at huge scale -> Redis or Cassandra; also poor: large binary or time-series data.",
      "source": "/references/database-session-11-slides.pdf#page=28",
      "topic": "When to use a graph database",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 28,
          "slideNumber": 24,
          "slideTitle": "4.6 When (Not) to Use a Graph Database"
        }
      ]
    },
    {
      "id": "db-s11-q045",
      "prompt": "Why do graph databases like Neo4j usually scale reads with replicas rather than by sharding the graph?",
      "options": [
        {
          "id": "a",
          "text": "Graphs are always small enough to fit in the RAM of a single laptop."
        },
        {
          "id": "b",
          "text": "Sharding is impossible because graph nodes have no unique identifier."
        },
        {
          "id": "c",
          "text": "Sharding cuts relationships, so traversals would jump between machines."
        },
        {
          "id": "d",
          "text": "Neo4j is masterless like Cassandra, so it never needs any sharding."
        }
      ],
      "correctOptionId": "c",
      "explanation": "Sharding cuts relationships, so traversals would jump between machines. Neo4j uses read replicas and one write leader (Raft), choosing C over A.",
      "source": "/references/database-session-11-slides.pdf#page=28",
      "topic": "When to use a graph database",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 28,
          "slideNumber": 24,
          "slideTitle": "4.6 When (Not) to Use a Graph Database"
        }
      ]
    },
    {
      "id": "db-s11-q046",
      "prompt": "In CAP terms, how does the lecture describe a graph database that has one write leader per database (Raft)?",
      "options": [
        {
          "id": "a",
          "text": "It chooses availability over consistency, like Cassandra."
        },
        {
          "id": "b",
          "text": "It chooses partition tolerance and drops both C and A."
        },
        {
          "id": "c",
          "text": "It is not affected by CAP, since graphs are not distributed."
        },
        {
          "id": "d",
          "text": "It chooses consistency over availability (C over A)."
        }
      ],
      "correctOptionId": "d",
      "explanation": "Remember Session 8 (Sharding): one write leader per database, reads scale with replicas.",
      "source": "/references/database-session-11-slides.pdf#page=28",
      "topic": "When to use a graph database",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 28,
          "slideNumber": 24,
          "slideTitle": "4.6 When (Not) to Use a Graph Database"
        }
      ]
    },
    {
      "id": "db-s11-q047",
      "prompt": "In the comparison 'same data, four models', how is a 'Bloom number at any depth' answered in each system?",
      "options": [
        {
          "id": "a",
          "text": "PostgreSQL: GROUP BY clause. MongoDB: \\$match stage. Neo4j: a MERGE statement."
        },
        {
          "id": "b",
          "text": "PostgreSQL: recursive CTE. MongoDB: \\$graphLookup (limited). Neo4j: shortestPath."
        },
        {
          "id": "c",
          "text": "PostgreSQL: shortestPath. MongoDB: recursive CTE. Neo4j: a \\$lookup stage."
        },
        {
          "id": "d",
          "text": "All three answer it with one simple SELECT statement on a single table as a rule."
        }
      ],
      "correctOptionId": "b",
      "explanation": "'Co-stars of an actor': 2 self-JOINs / \\$unwind + \\$lookup / 1 pattern. 'Also rented': 5 JOINs / 2 \\$lookup / 1 pattern.",
      "source": "/references/database-session-11-slides.pdf#page=29",
      "topic": "When to use a graph database",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 29,
          "slideNumber": 25,
          "slideTitle": "4.7 Same Data, Four Models"
        }
      ]
    },
    {
      "id": "db-s11-q048",
      "prompt": "Which question is NOT a strength of a graph database in the four-model comparison?",
      "options": [
        {
          "id": "a",
          "text": "Co-stars of an actor, which are found in one pattern"
        },
        {
          "id": "b",
          "text": "The Bloom number at any depth, found with shortestPath"
        },
        {
          "id": "c",
          "text": "Revenue per month, which is a GROUP BY report"
        },
        {
          "id": "d",
          "text": "'Customers who rented this also rented...' recommendations"
        }
      ],
      "correctOptionId": "c",
      "explanation": "Revenue per month: GROUP BY in PostgreSQL, pipeline in MongoDB, 'possible, not its strength' in Neo4j.",
      "source": "/references/database-session-11-slides.pdf#page=29",
      "topic": "When to use a graph database",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 29,
          "slideNumber": 25,
          "slideTitle": "4.7 Same Data, Four Models"
        }
      ]
    },
    {
      "id": "db-s11-q049",
      "prompt": "How should PostgreSQL and a graph database be combined, according to the polyglot persistence message?",
      "options": [
        {
          "id": "a",
          "text": "Keep transactions and reports in PostgreSQL, and copy the connections into a graph."
        },
        {
          "id": "b",
          "text": "Move all of the data into the graph and then delete PostgreSQL from the architecture."
        },
        {
          "id": "c",
          "text": "Use the graph for the transactions and PostgreSQL for the questions about paths."
        },
        {
          "id": "d",
          "text": "Store the same data in both systems and never keep the two copies in sync again."
        }
      ],
      "correctOptionId": "a",
      "explanation": "Session 12 adds one more model: vectors.",
      "source": "/references/database-session-11-slides.pdf#page=29",
      "topic": "When to use a graph database",
      "sources": [
        {
          "kind": "lecture",
          "file": "DB11_Neo4j.pdf",
          "pdfPage": 29,
          "slideNumber": 25,
          "slideTitle": "4.7 Same Data, Four Models"
        }
      ]
    }
  ]
};

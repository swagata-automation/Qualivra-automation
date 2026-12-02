export const sqlLessons = [
  {id:601,title:"SQL for Testers: Tables & SELECT",subtitle:"Ask a database for exactly the data you need",duration:"18 min",emoji:"🗄️",analogy:"Think of a spreadsheet with rows and columns. A database table is like a very organized spreadsheet that can hold thousands or millions of records.",simple:"SQL is a language used to read and change data in relational databases.",whyTester:["Validate data created by UI/API tests","Investigate defects with real records","Prepare test data","Explain backend validation in interviews"],visual:[{label:"Table",value:"users",detail:"rows + columns"},{label:"Column",value:"email",detail:"one field"},{label:"Row",value:"#42",detail:"one record"},{label:"Query",value:"SELECT",detail:"ask for data"}],code:`SELECT id, email, status\nFROM users\nWHERE status = 'ACTIVE';`,codeExplain:[{line:"SELECT id, email, status",meaning:"Choose the columns you want to see."},{line:"FROM users",meaning:"Read from the users table."},{line:"WHERE status = 'ACTIVE'",meaning:"Keep only active users."}],testerProblem:"Write a query that returns username and email for users whose status is ACTIVE.",testerHint:"Select the two columns, use the users table, then filter with WHERE.",testerSolution:`SELECT username, email\nFROM users\nWHERE status = 'ACTIVE';`,interview:["What is a primary key?","What is WHERE used for?","What is the difference between SELECT * and selecting columns?","How do you validate API-created data in a database?"],mistakes:["Using SELECT * everywhere","Forgetting WHERE in a data-changing statement","Comparing strings without quotes"],remember:"For QA, SQL is often the bridge between what the user sees and what the system stored.",next:"Next, learn joins so you can validate data spread across related tables."},
  {id:602,title:"JOINs",subtitle:"Connect related data from different tables",duration:"20 min",emoji:"🔗",analogy:"Imagine a school has a Students sheet and a Courses sheet. A join is how you connect the student ID in one sheet to the same ID in another.",simple:"A JOIN combines rows from related tables using matching columns.",whyTester:["Validate relationships","Check orders with their customers","Investigate end-to-end defects","Answer common SQL interview questions"],visual:[{label:"users",value:"id",detail:"10"},{label:"orders",value:"user_id",detail:"10"},{label:"JOIN",value:"match",detail:"same key"},{label:"Result",value:"combined",detail:"user + order"}],code:`SELECT u.email, o.order_id\nFROM users u\nJOIN orders o ON u.id = o.user_id\nWHERE o.status = 'PAID';`,codeExplain:[{line:"FROM users u",meaning:"Start with users and give the table a short alias."},{line:"JOIN orders o",meaning:"Bring in related orders."},{line:"ON u.id = o.user_id",meaning:"Tell SQL which values connect the tables."},{line:"WHERE o.status = 'PAID'",meaning:"Keep only paid orders."}],testerProblem:"Return customer email and order id for paid orders.",testerHint:"Join customers to orders using the customer id, then filter the order status.",testerSolution:`SELECT c.email, o.order_id\nFROM customers c\nJOIN orders o ON c.id = o.customer_id\nWHERE o.status = 'PAID';`,interview:["INNER JOIN vs LEFT JOIN?","Why can a JOIN create duplicate-looking rows?","How would you validate a user's order after a UI purchase?","What is a foreign key?"],mistakes:["Joining on the wrong columns","Forgetting the relationship condition","Not understanding duplicate rows"],remember:"A JOIN is about relationships: find the key that connects the records, then validate the combined result.",next:"Next, use SQL for test data and defect investigation."},
  {id:603,title:"Test Data & Defect Investigation",subtitle:"Use SQL to prove what happened",duration:"22 min",emoji:"🔍",analogy:"When a tester reports 'the order disappeared', SQL lets you become a detective: find the order, inspect its status, and follow the related records.",simple:"Testers use SQL to create, inspect and investigate data when UI behavior alone is not enough.",whyTester:["Verify database state after a test","Find incorrect status transitions","Investigate missing or duplicate records","Support defect evidence"],visual:[{label:"UI",value:"Order paid",detail:"user sees"},{label:"DB",value:"status",detail:"stored value"},{label:"Query",value:"inspect",detail:"find record"},{label:"Evidence",value:"proof",detail:"bug report"}],code:`SELECT order_id, status, updated_at\nFROM orders\nWHERE order_id = 10025;`,codeExplain:[{line:"SELECT order_id, status, updated_at",meaning:"Choose fields that help explain the order's current state."},{line:"WHERE order_id = 10025",meaning:"Target the exact record under investigation."}],testerProblem:"A test says order 10025 should be SHIPPED. Write a query to verify its status.",testerHint:"Select the status from orders and filter by the order id.",testerSolution:`SELECT status\nFROM orders\nWHERE order_id = 10025;`,interview:["How do you use SQL during defect investigation?","Would you change production data to test something?","How do you validate data created by an API test?","What evidence belongs in a defect?"],mistakes:["Changing data without authorization","Running destructive queries casually","Reporting a DB value without checking the correct environment"],remember:"SQL is evidence. Always know which environment and record you are investigating before drawing a conclusion.",next:"Next, learn aggregations and subqueries for stronger SQL interview questions."},
  {id:604,title:"COUNT, GROUP BY & Subqueries",subtitle:"Answer bigger questions with SQL",duration:"24 min",emoji:"📊",analogy:"Counting 10,000 orders one by one is silly. SQL can group them and count them for you, like a very fast calculator that understands tables.",simple:"Aggregation functions summarize data; GROUP BY creates groups; subqueries let one query use the result of another.",whyTester:["Check duplicate records","Validate totals","Find high-volume problem areas","Handle SQL interview exercises"],visual:[{label:"COUNT",value:"N",detail:"how many"},{label:"GROUP BY",value:"group",detail:"per category"},{label:"HAVING",value:"filter",detail:"group result"},{label:"Subquery",value:"query inside",detail:"reuse result"}],code:`SELECT status, COUNT(*) AS total\nFROM orders\nGROUP BY status\nHAVING COUNT(*) > 10;`,codeExplain:[{line:"COUNT(*) AS total",meaning:"Count rows and give the result a readable name."},{line:"GROUP BY status",meaning:"Make one group for each status."},{line:"HAVING COUNT(*) > 10",meaning:"Keep only groups with more than ten rows."}],testerProblem:"Find each API status code and how many times it appears in a request_log table.",testerHint:"Use COUNT(*) and GROUP BY status_code.",testerSolution:`SELECT status_code, COUNT(*) AS total\nFROM request_log\nGROUP BY status_code;`,interview:["WHERE vs HAVING?","What is GROUP BY?","How would you find duplicates?","What SQL problems are common in QA interviews?"],mistakes:["Using HAVING when WHERE is needed","Grouping by the wrong field","Ignoring NULL behavior"],remember:"For interview SQL, learn the story behind the query: filter rows, group rows, summarize rows, then filter groups.",next:"Next, connect SQL checks to API and UI automation."},
  {id:605,title:"SQL in an Automation Framework",subtitle:"Keep database checks safe and reusable",duration:"20 min",emoji:"🏗️",analogy:"A framework should not make every test write its own database connection. Put shared database access in one helper so tests stay readable.",simple:"Database utilities centralize connections and queries while tests focus on expected behavior.",whyTester:["Reuse DB connections","Keep tests readable","Separate SQL from test intent","Support end-to-end validation"],visual:[{label:"Test",value:"behavior",detail:"what to prove"},{label:"DB helper",value:"query",detail:"shared code"},{label:"Config",value:"env",detail:"safe settings"},{label:"Assert",value:"result",detail:"expected state"}],code:`def get_order_status(db, order_id):\n    return db.execute(\n        "SELECT status FROM orders WHERE order_id = ?",\n        (order_id,)\n    ).fetchone()[0]\n\ndef test_order_status(db):\n    assert get_order_status(db, 10025) == "SHIPPED"`,codeExplain:[{line:"def get_order_status(...)",meaning:"Put repeated database logic into a reusable helper."},{line:"?",meaning:"Use parameterized SQL rather than building SQL from raw user input."},{line:"assert ... == 'SHIPPED'",meaning:"Keep the test focused on the expected business state."}],testerProblem:"Design a helper that returns a user's status and a test that expects ACTIVE.",testerHint:"Separate the query helper from the assertion in the test.",testerSolution:`def get_user_status(db, user_id):\n    return db.execute(\n        "SELECT status FROM users WHERE id = ?",\n        (user_id,)\n    ).fetchone()[0]\n\ndef test_user_active(db):\n    assert get_user_status(db, 10) == "ACTIVE"`,interview:["How would you connect a test to a database safely?","Why parameterize SQL?","Where should DB credentials live?","When should a UI test verify the database?"],mistakes:["Hard-coding credentials","Building SQL with string concatenation","Making every test manage its own connection"],remember:"A database check should strengthen a test, not turn the test suite into a pile of database plumbing.",next:"SQL module complete. Next: Git and Linux, the tools you use around automation every day."},
{
  "id": 606,
  "title": "SELECT and projection",
  "subtitle": "Retrieve exactly the fields a tester needs",
  "duration": "20 min",
  "emoji": "🔎",
  "analogy": "SQL is a detective tool. SELECT and projection gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "SELECT and projection is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "SELECT",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the select and projection workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the select and projection workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the select and projection workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the select and projection workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the select and projection workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the select and projection workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use select and projection to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use select and projection during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 607,
  "title": "WHERE and filtering",
  "subtitle": "Find the correct records without scanning blindly",
  "duration": "20 min",
  "emoji": "🎯",
  "analogy": "SQL is a detective tool. WHERE and filtering gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "WHERE and filtering is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "WHERE",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the where and filtering workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the where and filtering workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the where and filtering workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the where and filtering workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the where and filtering workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the where and filtering workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use where and filtering to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use where and filtering during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 608,
  "title": "ORDER BY and LIMIT",
  "subtitle": "Validate ranking, newest records and boundaries",
  "duration": "20 min",
  "emoji": "↕️",
  "analogy": "SQL is a detective tool. ORDER BY and LIMIT gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "ORDER BY and LIMIT is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "ORDER",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the order by and limit workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the order by and limit workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the order by and limit workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the order by and limit workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the order by and limit workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the order by and limit workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use order by and limit to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use order by and limit during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 609,
  "title": "NULL handling",
  "subtitle": "Understand missing data and three-valued logic",
  "duration": "20 min",
  "emoji": "❓",
  "analogy": "SQL is a detective tool. NULL handling gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "NULL handling is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "NULL",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the null handling workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the null handling workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the null handling workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the null handling workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the null handling workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the null handling workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use null handling to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use null handling during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 610,
  "title": "DISTINCT",
  "subtitle": "Find unique values and avoid false duplicate assumptions",
  "duration": "20 min",
  "emoji": "🧹",
  "analogy": "SQL is a detective tool. DISTINCT gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "DISTINCT is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "DISTINCT",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the distinct workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the distinct workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the distinct workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the distinct workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the distinct workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the distinct workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use distinct to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use distinct during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 611,
  "title": "Aggregate functions",
  "subtitle": "Count, sum, average, min and max for validation",
  "duration": "20 min",
  "emoji": "📊",
  "analogy": "SQL is a detective tool. Aggregate functions gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "Aggregate functions is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Aggregate",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the aggregate functions workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the aggregate functions workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the aggregate functions workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the aggregate functions workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the aggregate functions workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the aggregate functions workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use aggregate functions to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use aggregate functions during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 612,
  "title": "GROUP BY",
  "subtitle": "Compare data by customer, status or date",
  "duration": "20 min",
  "emoji": "🗂️",
  "analogy": "SQL is a detective tool. GROUP BY gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "GROUP BY is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "GROUP",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the group by workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the group by workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the group by workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the group by workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the group by workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the group by workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use group by to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use group by during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 613,
  "title": "HAVING",
  "subtitle": "Filter aggregated groups correctly",
  "duration": "20 min",
  "emoji": "🎚️",
  "analogy": "SQL is a detective tool. HAVING gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "HAVING is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "HAVING",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the having workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the having workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the having workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the having workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the having workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the having workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use having to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use having during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 614,
  "title": "INNER vs LEFT JOIN",
  "subtitle": "Understand missing relationships and expected rows",
  "duration": "20 min",
  "emoji": "🔗",
  "analogy": "SQL is a detective tool. INNER vs LEFT JOIN gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "INNER vs LEFT JOIN is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "INNER",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the inner vs left join workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the inner vs left join workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the inner vs left join workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the inner vs left join workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the inner vs left join workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the inner vs left join workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use inner vs left join to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use inner vs left join during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 615,
  "title": "Multiple JOINs",
  "subtitle": "Trace a business flow across several tables",
  "duration": "20 min",
  "emoji": "🧬",
  "analogy": "SQL is a detective tool. Multiple JOINs gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "Multiple JOINs is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Multiple",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the multiple joins workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the multiple joins workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the multiple joins workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the multiple joins workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the multiple joins workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the multiple joins workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use multiple joins to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use multiple joins during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 616,
  "title": "Subqueries",
  "subtitle": "Use one query result to answer another question",
  "duration": "20 min",
  "emoji": "🪆",
  "analogy": "SQL is a detective tool. Subqueries gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "Subqueries is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Subqueries",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the subqueries workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the subqueries workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the subqueries workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the subqueries workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the subqueries workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the subqueries workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use subqueries to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use subqueries during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 617,
  "title": "CTEs",
  "subtitle": "Break complex validation into readable steps",
  "duration": "20 min",
  "emoji": "🧱",
  "analogy": "SQL is a detective tool. CTEs gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "CTEs is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "CTEs",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the ctes workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the ctes workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the ctes workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the ctes workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the ctes workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the ctes workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use ctes to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use ctes during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 618,
  "title": "Window functions",
  "subtitle": "Rank, compare and detect changes without collapsing rows",
  "duration": "20 min",
  "emoji": "🪟",
  "analogy": "SQL is a detective tool. Window functions gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "Window functions is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Window",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the window functions workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the window functions workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the window functions workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the window functions workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the window functions workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the window functions workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use window functions to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use window functions during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 619,
  "title": "Duplicate detection",
  "subtitle": "Find duplicate transactions, users or events",
  "duration": "20 min",
  "emoji": "🔁",
  "analogy": "SQL is a detective tool. Duplicate detection gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "Duplicate detection is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Duplicate",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the duplicate detection workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the duplicate detection workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the duplicate detection workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the duplicate detection workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the duplicate detection workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the duplicate detection workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use duplicate detection to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use duplicate detection during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 620,
  "title": "Second-highest salary and interview SQL",
  "subtitle": "Solve common QA coding-style SQL problems",
  "duration": "20 min",
  "emoji": "🥈",
  "analogy": "SQL is a detective tool. Second-highest salary and interview SQL gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "Second-highest salary and interview SQL is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Second-highest",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the second-highest salary and interview sql workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the second-highest salary and interview sql workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the second-highest salary and interview sql workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the second-highest salary and interview sql workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the second-highest salary and interview sql workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the second-highest salary and interview sql workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use second-highest salary and interview sql to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use second-highest salary and interview sql during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 621,
  "title": "Transactions and ACID",
  "subtitle": "Understand commit, rollback and consistency",
  "duration": "20 min",
  "emoji": "💳",
  "analogy": "SQL is a detective tool. Transactions and ACID gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "Transactions and ACID is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Transactions",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the transactions and acid workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the transactions and acid workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the transactions and acid workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the transactions and acid workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the transactions and acid workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the transactions and acid workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use transactions and acid to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use transactions and acid during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 622,
  "title": "Constraints",
  "subtitle": "Validate primary keys, foreign keys and uniqueness",
  "duration": "20 min",
  "emoji": "🔒",
  "analogy": "SQL is a detective tool. Constraints gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "Constraints is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Constraints",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the constraints workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the constraints workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the constraints workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the constraints workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the constraints workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the constraints workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use constraints to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use constraints during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 623,
  "title": "Indexes",
  "subtitle": "Understand performance impact without blindly adding indexes",
  "duration": "20 min",
  "emoji": "⚡",
  "analogy": "SQL is a detective tool. Indexes gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "Indexes is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Indexes",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the indexes workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the indexes workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the indexes workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the indexes workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the indexes workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the indexes workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use indexes to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use indexes during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 624,
  "title": "Normalization",
  "subtitle": "Understand why data is split across tables",
  "duration": "20 min",
  "emoji": "🧩",
  "analogy": "SQL is a detective tool. Normalization gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "Normalization is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Normalization",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the normalization workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the normalization workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the normalization workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the normalization workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the normalization workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the normalization workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use normalization to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use normalization during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 625,
  "title": "API-to-DB validation",
  "subtitle": "Reconcile service responses with stored state",
  "duration": "20 min",
  "emoji": "🔌",
  "analogy": "SQL is a detective tool. API-to-DB validation gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "API-to-DB validation is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "API-to-DB",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the api-to-db validation workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the api-to-db validation workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the api-to-db validation workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the api-to-db validation workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the api-to-db validation workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the api-to-db validation workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use api-to-db validation to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use api-to-db validation during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 626,
  "title": "UI-to-DB validation",
  "subtitle": "Trace a user action into backend persistence",
  "duration": "20 min",
  "emoji": "🖥️",
  "analogy": "SQL is a detective tool. UI-to-DB validation gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "UI-to-DB validation is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "UI-to-DB",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the ui-to-db validation workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the ui-to-db validation workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the ui-to-db validation workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the ui-to-db validation workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the ui-to-db validation workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the ui-to-db validation workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use ui-to-db validation to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use ui-to-db validation during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 627,
  "title": "Test data setup and cleanup",
  "subtitle": "Create safe repeatable data for automation",
  "duration": "20 min",
  "emoji": "🧪",
  "analogy": "SQL is a detective tool. Test data setup and cleanup gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "Test data setup and cleanup is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Test",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the test data setup and cleanup workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the test data setup and cleanup workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the test data setup and cleanup workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the test data setup and cleanup workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the test data setup and cleanup workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the test data setup and cleanup workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use test data setup and cleanup to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use test data setup and cleanup during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 628,
  "title": "Safe SQL practices",
  "subtitle": "Avoid destructive commands and production mistakes",
  "duration": "20 min",
  "emoji": "🛡️",
  "analogy": "SQL is a detective tool. Safe SQL practices gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "Safe SQL practices is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "Safe",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the safe sql practices workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the safe sql practices workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the safe sql practices workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the safe sql practices workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the safe sql practices workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the safe sql practices workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use safe sql practices to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use safe sql practices during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 629,
  "title": "SQL debugging case study",
  "subtitle": "Investigate a payment/order defect step by step",
  "duration": "20 min",
  "emoji": "🔍",
  "analogy": "SQL is a detective tool. SQL debugging case study gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "SQL debugging case study is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "SQL",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the sql debugging case study workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the sql debugging case study workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the sql debugging case study workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the sql debugging case study workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the sql debugging case study workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the sql debugging case study workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use sql debugging case study to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use sql debugging case study during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
},
{
  "id": 630,
  "title": "SQL interview master lab",
  "subtitle": "Combine joins, aggregates, windows and data reasoning",
  "duration": "20 min",
  "emoji": "🎯",
  "analogy": "SQL is a detective tool. SQL interview master lab gives you a sharper lens for finding exactly what happened in the database.",
  "simple": "SQL interview master lab is a SQL technique that helps testers retrieve, validate or reason about application data safely.",
  "whyTester": [
    "Verify backend state after UI/API actions",
    "Investigate defects with evidence",
    "Validate data relationships and business rules",
    "Prepare for common SQL interview problems"
  ],
  "visual": [
    {
      "label": "Concept",
      "value": "SQL",
      "detail": "core idea"
    },
    {
      "label": "Tester",
      "value": "Validate",
      "detail": "expected behavior"
    },
    {
      "label": "Evidence",
      "value": "Result",
      "detail": "proof of outcome"
    },
    {
      "label": "Interview",
      "value": "Explain",
      "detail": "reasoning + trade-offs"
    }
  ],
  "code": "SELECT customer_id, COUNT(*) AS total_orders\nFROM orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\nGROUP BY customer_id\nHAVING COUNT(*) > 3\nORDER BY total_orders DESC;",
  "codeExplain": [
    {
      "line": "SELECT customer_id, COUNT(*) AS total_orders",
      "meaning": "Understand this step as part of the sql interview master lab workflow."
    },
    {
      "line": "FROM orders",
      "meaning": "Understand this step as part of the sql interview master lab workflow."
    },
    {
      "line": "WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'",
      "meaning": "Understand this step as part of the sql interview master lab workflow."
    },
    {
      "line": "GROUP BY customer_id",
      "meaning": "Understand this step as part of the sql interview master lab workflow."
    },
    {
      "line": "HAVING COUNT(*) > 3",
      "meaning": "Understand this step as part of the sql interview master lab workflow."
    },
    {
      "line": "ORDER BY total_orders DESC;",
      "meaning": "Understand this step as part of the sql interview master lab workflow."
    }
  ],
  "testerProblem": "A checkout test fails because the UI shows the wrong result. Explain how you would use sql interview master lab to investigate it.",
  "testerHint": "Start with the smallest correct approach, then add negative cases, edge cases and maintainability checks.",
  "testerSolution": "Write the smallest query that proves the defect or requirement, then validate the returned rows, null behavior, duplicates and boundary conditions.",
  "interview": [
    "How would you use sql interview master lab during testing?",
    "What edge cases matter?",
    "How would you validate the query result?",
    "How would you avoid changing production data?"
  ],
  "mistakes": [
    "Memorizing syntax without understanding the testing goal",
    "Checking only the happy path",
    "Hard-coding environment-specific values",
    "Ignoring failure evidence and cleanup"
  ],
  "remember": "Always know the environment, expected data, relationship keys and safe read-only boundaries before using SQL for defect investigation.",
  "next": "Next, apply this idea in a realistic tester scenario."
}
];

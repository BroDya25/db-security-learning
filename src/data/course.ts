export interface Topic {
  id: number;
  title: string;
  summary: string;
  /** Only topics with authored lesson content can be opened. */
  available: boolean;
}

export const TOPICS: Topic[] = [
  { id: 1, title: "Basics of database security", summary: "Security principles, CIA triad, threats", available: false },
  { id: 2, title: "Authentication", summary: "Passwords, MFA, account identity", available: false },
  { id: 3, title: "Authorization and Access Control", summary: "Roles, grants, least privilege", available: false },
  { id: 4, title: "SQL injection", summary: "Unsafe queries and parameterization", available: true },
  { id: 5, title: "Protection of sensitive data", summary: "Encryption, hashing, data masking", available: false },
  { id: 6, title: "Auditing and monitoring", summary: "Logs, alerts, activity reviews", available: false },
  { id: 7, title: "Backup and Recovery", summary: "Backups, restore, disaster recovery", available: false },
  { id: 8, title: "Secure DBMS Configuration", summary: "Database hardening and updates", available: false },
  { id: 9, title: "Views and Row-Level Security", summary: "Views, row access and policies", available: false },
  { id: 10, title: "Network database security", summary: "TLS, firewalls, network isolation", available: false },
  { id: 11, title: "Privacy and Inference Attacks", summary: "Privacy, anonymization, inference", available: false },
  { id: 12, title: "Application and Secret Security", summary: "Credentials, secrets and applications", available: false },
];

export const SQL_TOPIC_ID = 4;
/** Topics already completed when the prototype starts. */
export const INITIAL_COMPLETED = [1];

/* ---------- Quiz ---------- */
export type AnswerId = "A" | "B" | "C";

export const QUIZ = {
  question: "Which query explicitly uses a bound parameter for user input?",
  correct: "B" as AnswerId,
  options: [
    { id: "A" as AnswerId, text: "SQL constructed by concatenating user input" },
    { id: "B" as AnswerId, text: "SELECT * FROM users WHERE id = ?  (bound input)" },
    { id: "C" as AnswerId, text: "SELECT * FROM users WHERE id = 1  (fixed constant)" },
  ],
  feedback: {
    correct: {
      title: "Correct answer!",
      text: "Correct Answer! Bound parameters keep input separate from executable SQL instructions.",
    },
    A: {
      title: "Incorrect answer",
      text: "Incorrect Answer. The selected approach builds SQL from untrusted input. Review the explanation and try again.",
    },
    C: {
      title: "Incorrect answer",
      text: "A fixed constant cannot be used for dynamic queries. Choose an approach that safely handles variable user input.",
    },
  },
};

export type WrongAnswerId = Exclude<AnswerId, "B">;

const CORRECT_SNIPPET = ['sql = "SELECT * FROM users WHERE id = ?"', "cursor.execute(sql, [userId])"];

const BOUND_PARAM_BODY =
  "Parameterized statements separate SQL instructions from user-supplied values. The database driver binds the value as data, not as an executable fragment of the SQL statement.";

export const CORRECT_REVIEW = {
  snippet: CORRECT_SNIPPET,
  body: BOUND_PARAM_BODY,
  principle: "Bind parameters instead of combining strings to create SQL instructions.",
};

export const INCORRECT_REVIEW: Record<
  WrongAnswerId,
  {
    subtitle: string;
    summary: string;
    whyTitle: string;
    body: string;
    calloutTitle: string;
    calloutText: string;
    expandedTitle: string;
    expanded: string[];
    snippet: string[];
  }
> = {
  A: {
    subtitle: "Why is direct string concatenation unsafe?",
    summary: "The chosen query concatenates untrusted input into SQL.",
    whyTitle: "Why was A incorrect?",
    body: BOUND_PARAM_BODY,
    calloutTitle: "Why concatenation is risky",
    calloutText: "An attacker can influence query syntax if input is inserted into the SQL string.",
    expandedTitle: "Additional explanation — Why do bound parameters matter?",
    expanded: [
      "Unsafe string concatenation can allow characters supplied by a user to alter the structure of a SQL statement. With a bound parameter, the driver sends the value separately so it is not parsed as SQL syntax.",
      "Practical rule: use prepared or parameterized statements supported by your database driver, validate input for its intended type, and avoid constructing SQL commands with untrusted strings.",
    ],
    snippet: CORRECT_SNIPPET,
  },
  C: {
    subtitle: "Why is a fixed constant not a valid solution?",
    summary: "The chosen query uses a hardcoded constant instead of handling dynamic user input.",
    whyTitle: "Why was C incorrect?",
    body: "Hardcoding a fixed value (like id = 1) limits the query to a single static record and cannot adapt to different users. Parameterized statements allow you to pass dynamic user-supplied values safely, as the database driver binds the value as data rather than executable SQL.",
    calloutTitle: "Why fixed constants are impractical",
    calloutText:
      "Real applications need to fetch data dynamically based on user requests, not return the exact same record every time.",
    expandedTitle: "Additional explanation — Why do bound parameters matter?",
    expanded: [
      "When applications need dynamic data, avoiding hardcoded values by concatenating user input directly into SQL leads to SQL injection. With a bound parameter, you get both dynamic flexibility and full security because the driver sends the value separately from the SQL syntax.",
      "Practical rule: use prepared or parameterized statements for dynamic queries, validate input for its intended type, and avoid both hardcoded constants and untrusted string concatenation.",
    ],
    snippet: CORRECT_SNIPPET,
  },
};

/* ---------- Practice ---------- */
export interface PracticeStep {
  id: string;
  label: string;
  placeholder: string;
  options: { id: string; label: string }[];
  correct: string;
}

export const PRACTICE_STEPS: PracticeStep[] = [
  {
    id: "select",
    label: "01  ·  Select Field",
    placeholder: "Choose SELECT statement",
    correct: "select-all",
    options: [
      { id: "select-all", label: "SELECT * FROM users" },
      { id: "delete", label: "DELETE FROM users" },
      { id: "drop", label: "DROP TABLE users" },
      { id: "select-password", label: "SELECT password FROM users" },
    ],
  },
  {
    id: "where",
    label: "02  ·  Select Field",
    placeholder: "Choose WHERE clause for username",
    correct: "where-bound",
    options: [
      { id: "where-bound", label: "WHERE username = ?" },
      { id: "where-concat", label: `WHERE username = '" + username + "'` },
      { id: "where-or", label: `WHERE username = '" + input + "' OR '1'='1'` },
      { id: "where-like", label: "WHERE username LIKE '%'" },
    ],
  },
  {
    id: "and",
    label: "03  ·  Select Field",
    placeholder: "Choose AND clause for password",
    correct: "and-bound",
    options: [
      { id: "and-bound", label: "AND password = ?" },
      { id: "and-concat", label: `AND password = '" + password + "'` },
      { id: "and-input", label: `AND password = '" + input + "'` },
      { id: "and-true", label: "AND 1=1" },
    ],
  },
  {
    id: "execute",
    label: "04  ·  Select Field",
    placeholder: "Choose execution method",
    correct: "exec-bound",
    options: [
      { id: "exec-bound", label: "cursor.execute(sql, [username, password])" },
      { id: "exec-concat", label: "cursor.execute(sql + username + password)" },
      { id: "exec-select", label: `cursor.execute("SELECT " + username + password)` },
      { id: "exec-run", label: "db.run(sql + input)" },
    ],
  },
];

export const PRACTICE = {
  hint: "A safe query uses placeholders and sends user input separately from the SQL statement.",
  error: {
    title: "Incorrect solution.",
    text: "Some selected parts are unsafe because they concatenate user input directly into SQL. Review the query and try again.",
  },
  success: {
    title: "Correct solution!",
    text: "You created a parameterized query that protects the application from SQL Injection.",
  },
};

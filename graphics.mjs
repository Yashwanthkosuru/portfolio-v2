export const paths = [
  [
    "screen",
    "Interface",
    "React · Angular",
    "A listing starts with a screen. I adapted forms, filters and reports when government APIs changed. On mobile, I worked on validation and refresh behaviour.",
  ],
  [
    "brackets",
    "API",
    "Java · Spring Boot · Node.js · GraphQL",
    "The API decides which work belongs in the request. At Infosys I built a GraphQL co-processor for central token validation. At iGA I wrote resolvers for migrated services.",
  ],
  [
    "database",
    "Storage",
    "PostgreSQL · Oracle · Redis",
    "A query that passed in test timed out at production scale. I changed joins only where the result stayed correct, selected fewer columns and added targeted indexes.",
  ],
  [
    "cloud",
    "Async work",
    "AWS Lambda · SQS · Kafka · GCP",
    "A successful response can still leave work to do. I used queues with bounded retries in government services and Kafka to retry failed telecom orders. These were separate systems.",
  ],
];
export const symbols = {
  shield: "M24 4 42 11v11Q42 36 24 44 6 36 6 22V11zM15 22l7 7 12-13",
  graph: "M19 5h10v10H19zM6 32h10v10H6zM32 32h10v10H32zM24 15v8m-13 9v-9h26v9",
  order: "M8 4h32v40H8zM16 13h16M18 23l12 12M18 35l12-12",
  queue: "M6 9h36v7H6zM6 22h30v7H6zM6 35h22v7H6z",
  retry: "M39 17A17 17 0 1 0 40 30M39 5v12H27",
  screen: "M4 7h40v28H4zM4 14h40M18 42h12M24 36v6M9 10h2",
  brackets: "m16 11-13 13 13 13m16-26 13 13-13 13M28 5l-8 38",
  database:
    "M6 12c0-11 36-11 36 0S6 23 6 12v24c0 10 36 10 36 0V12M6 24c0 10 36 10 36 0",
  cloud:
    "M12 37a10 10 0 0 1-1-20 14 14 0 0 1 27 2 9 9 0 0 1-1 18H12ZM24 31V17m-6 6 6-6 6 6",
  arrow: "M8 24h32m-14-14 14 14-14 14",
  down: "M24 5v34m-14-14 14 14 14-14",
  mail: "M4 9h40v30H4zM4 10l20 16 20-16",
  pin: "M24 44C-17 0 65 0 24 44ZM20 21a4 4 0 1 1 8 0 4 4 0 1 1-8 0",
  plus: "M8 24h32M24 8v32",
  copy: "M17 16h24v26H17zM31 11V5H7v27h5",
};
/** @param {keyof typeof symbols} id */
export const icon = (id) =>
  `<svg aria-hidden="true" class="icon" viewBox="0 0 48 48"><path d="${symbols[id]}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

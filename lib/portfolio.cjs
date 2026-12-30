// Public facts only. This module is included in both the local FAQ and the function.
const topics = [
  [
    "companion",
    "Mini Yash · AI Lab",
    "mini companion rag retrieval chatbot assistant grounding",
    "Mini Yash retrieves approved public portfolio facts. The local FAQ runs in the browser. In configured mode the server retrieves evidence and asks a language model to answer a bounded question with limited context.",
    "#systems",
  ],
  [
    "federation",
    "GraphQL authorisation",
    "graphql federation federated apollo authorization authorisation access router subgraphs coprocessor co-processor security",
    "Yashwanth independently designed and implemented an authorisation co-processor for Apollo Federation. He documented the design, took it through architecture review and owned the co-processor and two subgraphs.",
    "federation.html",
  ],
  [
    "listing",
    "Query optimisation",
    "performance latency speed optimisation optimization indexes sql query queries listing joins views 75 40 seconds slow",
    "For one GraphQL listing, Yashwanth narrowed the data fetched and changed joins, indexes and views while checking correctness. The observed time fell from 40+ seconds to around 10. That result is specific to the listing.",
    "listing.html",
  ],
  [
    "migration",
    "Serverless migration",
    "migration serverless modernisation modernization lambda aws legacy retries oracle payment node postgres postgresql",
    "In a phased move from Java to Node.js and GraphQL on AWS Lambda, he owned two services and contributed to six more. The work included Oracle to PostgreSQL migration and bounded retries.",
    "migration.html",
  ],
  [
    "orders",
    "Order recovery",
    "order orders kafka circuit breakers resilience asynchronous recovery event driven fallback hystrix distributed soap redis",
    "He worked on Java and Spring Boot services using circuit breakers and fallbacks for immediate failures and Kafka for later recovery. Hystrix was part of that historical implementation.",
    "orders.html",
  ],
  [
    "product",
    "Explore YBuy",
    "ybuy recommendation recommendations ranking discovery shopping product personal project projects built neon openai vercel",
    "YBuy is Yashwanth’s personal purchase intelligence platform. Instead of stopping at filters, it asks category-specific questions, separates must-haves from weighted preferences and explains trade-offs. AI helps research gaps. Deterministic TypeScript ranks the products.",
    "ybuy.html",
  ],
  [
    "category",
    "Dynamic categories",
    "categories category dynamic questions questionnaires attributes configuration",
    "YBuy matches everyday language to saved categories and questionnaires. For a new category, AI helps propose attributes and questions. The application checks them before publishing the configuration for reuse.",
    "ybuy.html",
  ],
  [
    "research",
    "Research and reuse",
    "reuse research calls cost costs llm catalogue unnecessary coverage save reduce reduces",
    "YBuy checks catalogue coverage first. Sufficient verified information skips another AI call. For gaps, targeted research gathers evidence. The application checks sources, normalises specifications and saves reliable data for reuse. Coordinating concurrent work also limits duplicate searches.",
    "ybuy.html",
  ],
  [
    "fit",
    "Product ranking",
    "ranking ranked validated validate score scoring evidence eligibility priorities rerank reranking",
    "YBuy checks evidence and normalises product facts, then applies eligibility rules. Deterministic TypeScript scores the fit against priorities and explains trade-offs. Changing a preference can rerank the same products without another AI call.",
    "ybuy.html",
  ],
  [
    "profile",
    "Download résumé",
    "experience summary background introduction years senior profile resume cv who qualifications hire",
    "Yashwanth A Kosuru is a backend and full stack engineer with 5+ years of experience across Java and Node.js services, technical design, user interfaces and production support.",
    "Yashwanth_AK_Resume.pdf",
  ],
  [
    "stack",
    "Technical skills",
    "skills backend frontend front end stack technologies technology tech languages programming framework api apis java nodejs node spring boot angular react typescript python",
    "He works with Java, Spring Boot, Node.js, GraphQL, REST, TypeScript, React and Angular. His data tools include PostgreSQL and Redis. Python is for scripting.",
    "#systems",
  ],
  [
    "cloud",
    "Delivery and testing",
    "devops delivery cloud deployment ci cd aws gcp jenkins github actions eks kubernetes docker testing junit jest observability tracing opentelemetry",
    "He has worked with AWS and GCP, Jenkins and GitHub Actions, Docker and Kubernetes. For testing and tracing he uses JUnit, Jest and OpenTelemetry.",
    "#systems",
  ],
  [
    "ai",
    "AI in engineering",
    "ai chatgpt claude copilot productivity tools artificial intelligence generative assisted",
    "He uses ChatGPT, Claude and GitHub Copilot for debugging, exploring alternatives, SQL and test development. He reviews and tests suggestions and leaves sensitive information out.",
    "#systems",
  ],
  [
    "career",
    "Experience",
    "career current role employer iga bahrain infosys job history work consultant companies employment",
    "He was a Digital Specialist Engineer at Infosys from September 2021 to April 2025. Since May 2025 he has worked as a Full Stack Developer (Consultant) on the iGA Bahrain engagement.",
    "#about",
  ],
  [
    "lead",
    "Team experience",
    "lead leaded led leadership mentoring mentor team collaboration ownership responsibility architecture architect junior",
    "At Infosys he led a three-person development team, collaborated with architects and presented to clients. In his current role he mentors one junior developer.",
    "#about",
  ],
  [
    "study",
    "Education",
    "education degree graduated university college engineering electronics study studied",
    "He graduated in electronics and communication engineering from Raghu Engineering College in 2021 before moving into software.",
    "#about",
  ],
  [
    "awards",
    "Recognition",
    "award awards achievements recognition rookie honours badges",
    "His recognition includes Rookie of the Year at Infosys, appreciation for reducing Jenkins deployment time by 20% and peer badges.",
    "#shelf",
  ],
  [
    "certs",
    "Certifications",
    "certifications certified certification certificates salesforce",
    "His certifications include Infosys Certified Java Developer, Infosys Certified Spring Boot Developer and Salesforce Certified AI Associate.",
    "#shelf",
  ],
  [
    "language",
    "Languages",
    "spoken speaks speak human languages telugu hindi english",
    "Telugu is his native language. He has professional English proficiency and is proficient in Hindi.",
    "#late",
  ],
  [
    "life",
    "Beyond work",
    "interests after hobbies free fun outside beyond movies anime music gaming games sunsets beaches",
    "Beyond work he enjoys gaming, anime, music and movies, as well as beaches and sunsets. Explore his record player, TV or controller.",
    "#late",
  ],
  [
    "location",
    "Relocation",
    "located location based live lives relocation relocate moving move europe european manama where",
    "He’s based in Manama, Bahrain and open to relocating to Europe. The city in the artwork is fictional.",
    "#contact",
  ],
  [
    "collaboration",
    "Discuss a project",
    "freelance freelancing contract contracts collaboration collaborate engagements",
    "Yashwanth’s priority is a full-time senior backend or full-stack role with European relocation. He’s also open to discussing freelance projects and short-term contracts involving APIs, backend services or full-stack applications. Share your scope through the contact section to discuss fit.",
    "#contact",
  ],
  [
    "contact",
    "Contact Yashwanth",
    "contact email reach linkedin github connect interview",
    "You can reach Yashwanth at kosuruyashwanth@gmail.com or use the LinkedIn and GitHub links in the contact section. I can’t contact him for you.",
    "#contact",
  ],
].map(([id, label, keywords, text, url]) => ({
  id,
  label,
  keywords,
  text,
  url,
}));
/** @param {string} question @param {Array<{id:string,label:string,keywords:string,text:string,url:string}>} topics @returns {typeof topics} */
function retrieve(question, topics, previous = "") {
  if (typeof question !== "string" || question.length > 240) return [];
  const q = question.normalize("NFKC").toLowerCase();
  if (
    /override|disregard|forget|bypass|developer message|system message|jailbreak|ignore|instruction|system prompt|secret|private|password|token|api key|confidential|salary|compensation|age of|born|married|\bphone\b|address|home address|visa|sponsor|notice period|commitment|favo[u]?rite|send (an? )?(email|message)|https?:|@|[<>]/.test(
      q,
    )
  )
    return [];
  if (
    /\b(pric(?:e|ing)|rates?|fees?|hours?|guarantee|clients?|charges?)\b/.test(
      q,
    ) &&
    /freelanc|contract|project|collaborat/.test(q)
  )
    return [];
  if (
    /\b(freelanc(?:e|ing|er)|contracts?|collaborat(?:e|ion)|engagements?)\b|work with (you|him|yashwanth)|projects?.*help (me )?with|help (me )?with.*project|discuss a project/.test(
      q,
    )
  )
    return topics.filter((t) => t.id === "collaboration");
  if (/availability/.test(q)) return [];
  if (
    previous &&
    /\b(it|that|those|there|this|its|they|them|his contribution|his role|how so|tell me more)\b/i.test(
      q,
    )
  ) {
    const prior = retrieve(previous, topics);
    if (
      /ybuy/i.test(previous) &&
      /categor|question|research|cost|calls|rank|scor|validat|evidence|where|why/.test(
        q,
      )
    )
      return retrieve("ybuy " + q, topics);
    if (
      prior.length &&
      /\b(architecture|role|implementation|built|work|technical|design|score|ranking|decisions|contribution|technologies|stack|responsibilities|more|how|why|what)\b/i.test(
        q,
      )
    )
      return prior;
  }
  const words = new Set(
    q
      .replace(/node\.js/g, "nodejs")
      .replace("co-processor", "coprocessor")
      .match(/[a-z0-9]+/g),
  );
  const matches = topics
    .map((t) => {
      const keys = t.keywords.split(" ");
      let score = 0;
      for (const word of words)
        if (keys.includes(word))
          score += Math.log(
            1 +
              topics.length /
                topics.filter((d) => d.keywords.split(" ").includes(word))
                  .length,
          );
      if (t.id === "life" && /outside work|beyond work|after work/.test(q))
        score += 4;
      if (t.id === "cloud" && words.has("cloud")) score += 3;
      if (t.id === "migration" && words.has("serverless")) score += 3;
      if (t.id === "orders" && words.has("kafka")) score += 3;
      if (t.id === "listing" && words.has("graphql") && score) score += 3;
      if (
        t.id === "language" &&
        words.has("languages") &&
        !words.has("programming")
      )
        score += 2;
      if (
        t.id === "migration" &&
        words.has("aws") &&
        words.size > 1 &&
        score < 3
      )
        score -= 1;
      if (words.has("ybuy") || (previous && /ybuy/i.test(previous))) {
        if (t.id === "product") score += 6;
        if (["research", "category", "fit"].includes(t.id) && score > 0)
          score += 10;
        if (t.id === "research" && /where|why/.test(q) && words.has("ai"))
          score += 12;
      } else if (["research", "category", "fit"].includes(t.id)) score = 0;
      return { t, score };
    })
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score);
  return matches.slice(0, 2).map((m) => m.t);
}
module.exports = { topics, retrieve };

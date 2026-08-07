import Link from "next/link";
import Image from "next/image";

import CheckYourUnderstanding from "@/components/CheckYourUnderstanding";
import FloatingVideoPlayer from "@/components/FloatingVideoPlayer";

type ContentBlock = 
  | string
  | { type: 'image', src: string, alt: string, caption?: string, subtitle?: string }
  | { type: 'image-row', images: { src: string, alt: string, caption?: string, subtitle?: string }[] };

const lessonData: Record<string, Record<string, {
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  duration: string;
  videoId: string;
  prev?: string;
  next?: string;
  content: ContentBlock[];
  quiz?: {
    question: string;
    options: { id: string; text: string }[];
    correctAnswerIds: string[];
    explanation?: string;
  };
}>> = {
  "ai-foundations": {
    "lesson-1": {
      title: "What's an app?",
      subtitle: "AI Foundations",
      description: "Learn what apps are and why building your own is more accessible than ever with AI.",
      badge: "CONCEPT",
      duration: "~5 min",
      videoId: "9INh9TTPH98",
      next: "/docs/ai-foundations/lesson-2",
      content: [
        "Software is all around us. From the alarm clock that wakes us up in the morning, to the social media site that connects us to our loved ones, to the web browsers you're reading this on! An application, or app, is software designed to perform a specific task for a specific type of person.",
        {
          type: "image-row",
          images: [
            { src: "/images/app_pieces.png", alt: "Apps have many interconnected pieces", caption: "Apps have many interconnected pieces" },
            { src: "/images/building_patience.png", alt: "Building great software requires patience", caption: "Building great software requires patience and dedication" }
          ]
        },
        "For decades, building software required specialized education and professional training. This meant it was a power that was limited to a select few. Today, due to rapid advancements in AI technology, creating apps is more accessible than ever. But accessible doesn't mean effortless. Like anything worth making, great software still requires patience, dedication, and craft. The difference? Now you can automate boring tasks, visualize complex data, build games, or solve problems at work - without waiting for someone else to do it for you.",
        "Today, with AI, it's sometimes faster to build exactly what you need than wrestle with a tool that almost works.",
        "You may be wondering why you should create an app at all, versus use existing tools like Google Sheets or Notion. Making your own app is useful when:",
        "1. You want it YOUR way -- custom and specific tools built unique to you",
        "2. You've hit the limits of existing tools",
        "3. You want a repeatable, consistent (and maybe profitable!) solution to a recurring problem",
        {
          type: "image-row",
          images: [
            { src: "/images/andromeda_app.png", alt: "Andromeda Galaxy", caption: "Andromeda Galaxy", subtitle: "An interactive 3D visualization that lets you explore our cosmic neighbor. Built entirely with AI assistance - no astronomy degree required." },
            { src: "/images/digital_drumz.png", alt: "Digital Drumz", caption: "Digital Drumz", subtitle: "A fully functional drum machine and sampler that runs in your browser. Create beats, layer sounds, and make music - no downloads needed." }
          ]
        },
        "The takeaway: with AI-powered development, the barrier between having an idea and building a working app has never been lower. Whether it's a creative visualization, a productivity tool, or something entirely unique to your needs, you can bring it to life without years of coding experience."
      ],
      quiz: {
        question: "In which of the following cases might you create your own app?",
        options: [
          { id: "A", text: "You want to quickly take notes while at an event" },
          { id: "B", text: "You want to make a custom language tutor based on your skill level and existing vocabulary" },
          { id: "C", text: "You want a gamified expense tracker for you and your roommates based on your monthly costs" }
        ],
        correctAnswerIds: ["B", "C"],
        explanation: "B and C are correct because they require custom tools, you want to use them on a recurring basis, and they have specific needs that existing apps don't fully address. Taking notes at an event can be done with many existing note-taking apps."
      }
    },
    "lesson-2": {
      title: "Introduction to AI",
      subtitle: "AI Foundations",
      description: "Understand what artificial intelligence is and how it powers modern app development.",
      badge: "CONCEPT",
      duration: "~6 min",
      videoId: "YM2vl4MjDIg",
      prev: "/docs/ai-foundations/lesson-1",
      next: "/docs/ai-foundations/lesson-3",
      content: [
        "Artificial Intelligence (AI) isn't just a buzzword; it's a transformative technology that is reshaping how we interact with software. At its core, AI involves training computer systems to perform tasks that typically require human intelligence, such as visual perception, speech recognition, decision-making, and translation.",
        "In the context of app development, AI acts as a collaborative partner. Large Language Models (LLMs) can generate boilerplate code, debug errors, and suggest architectural improvements. This means you can focus on the 'what' and the 'why' of your app, while the AI helps you figure out the 'how'.",
        "By leveraging AI, developers can reduce time-to-market and iterate on their ideas at unprecedented speeds. It lowers the barrier to entry, enabling non-technical founders and domain experts to participate in the software creation process."
      ],
      quiz: {
        question: "How does AI primarily assist in modern app development?",
        options: [
          { id: "A", text: "By completely replacing the need for human developers" },
          { id: "B", text: "By acting as a collaborative partner to generate boilerplate code and debug errors" },
          { id: "C", text: "By only handling visual design elements" }
        ],
        correctAnswerIds: ["B"],
        explanation: "AI acts as a collaborative partner, handling repetitive tasks like boilerplate code and debugging, allowing the developer to focus on high-level logic and user experience."
      }
    },
    "lesson-3": {
      title: "What is vibe coding?",
      subtitle: "AI Foundations",
      description: "Discover 'vibe coding' – the intuitive way to build software with AI.",
      badge: "CONCEPT",
      duration: "~4 min",
      videoId: "aOgyhUIDrgg",
      prev: "/docs/ai-foundations/lesson-2",
      next: "/docs/ai-foundations/lesson-4",
      content: [
        "Vibe coding is a modern approach to software development where the focus shifts from writing exact syntax to expressing intent. Instead of worrying about missing semicolons or exact API methods, you communicate your desired outcome to an AI, and it generates the necessary code.",
        "This paradigm allows you to stay in a state of flow. You describe the 'vibe' or the 'feel' of a feature, and the AI handles the implementation details. It's a highly iterative and conversational way to build products, making software development feel more like directing a team rather than laying every brick yourself.",
        "Embracing vibe coding means learning to write clear, descriptive prompts and iterating based on the AI's output. It's about combining human creativity with machine efficiency to build better applications faster."
      ],
      quiz: {
        question: "What is the primary focus of 'vibe coding'?",
        options: [
          { id: "A", text: "Writing perfect syntax and avoiding runtime errors manually" },
          { id: "B", text: "Expressing your intent and desired outcome to an AI to generate code" },
          { id: "C", text: "Creating the visual vibe and color palette of an application" }
        ],
        correctAnswerIds: ["B"],
        explanation: "Vibe coding shifts the developer's focus from writing exact syntax to clearly expressing intent and logic to an AI, which then handles the implementation."
      }
    },
    "lesson-4": {
      title: "Your first app",
      subtitle: "AI Foundations",
      description: "Take the leap and build your very first functional application using AI tools.",
      badge: "TUTORIAL",
      duration: "~15 min",
      videoId: "liZZcCJg8fY",
      prev: "/docs/ai-foundations/lesson-3",
      next: "/docs/ai-foundations/lesson-5",
      content: [
        "Now that you understand the concepts, it's time to build! Your first app shouldn't be the next Facebook; it should be a simple, scoped project that solves a tiny problem. A popular choice is a basic To-Do list, a habit tracker, or a simple text analyzer.",
        "Start by outlining the core features: what is the input, what is the process, and what is the output? Once you have a clear picture, prompt the AI to generate the basic structure. Don't worry if it's not perfect on the first try. The key is to run the code, identify errors, and ask the AI to fix them.",
        "Building your first app is a milestone. It demystifies the software creation process and proves that with the right tools and a clear idea, you are fully capable of becoming a creator, not just a consumer, of software."
      ],
      quiz: {
        question: "What is the recommended approach when building your first app?",
        options: [
          { id: "A", text: "Start with a complex, multi-featured social network" },
          { id: "B", text: "Build a simple, scoped project that solves a tiny problem" },
          { id: "C", text: "Spend weeks designing the logo before writing any code" }
        ],
        correctAnswerIds: ["B"],
        explanation: "Starting with a simple, scoped project allows you to quickly learn the process, overcome initial hurdles, and experience the satisfaction of shipping a working product."
      }
    },
    "lesson-5": {
      title: "What makes an idea buildable?",
      subtitle: "AI Foundations",
      description: "Learn how to evaluate and refine your ideas so they can be effectively built with AI.",
      badge: "CONCEPT",
      duration: "~8 min",
      videoId: "PkiHJd87SOI",
      prev: "/docs/ai-foundations/lesson-4",
      next: "/docs/ai-foundations/lesson-6",
      content: [
        "Not all ideas are created equal when it comes to AI-assisted development. A 'buildable' idea is one that is specific, scoped, and relies on established patterns rather than cutting-edge research.",
        "When evaluating an idea, ask yourself: Can I describe this in a few simple sentences? Are there existing examples of this type of software? Does it solve a real problem for a specific user? If the answer is yes, you have a solid foundation.",
        "If your idea is too broad (e.g., 'A social network for dogs'), break it down into the smallest testable unit (e.g., 'A single page app where users can upload a photo of their dog and rate others out of 10'). This makes it manageable for both you and the AI."
      ],
      quiz: {
        question: "Which of the following is a characteristic of a 'buildable' idea?",
        options: [
          { id: "A", text: "It requires cutting-edge, untested research" },
          { id: "B", text: "It is broad and attempts to solve many problems at once" },
          { id: "C", text: "It relies on established patterns and is specific and scoped" }
        ],
        correctAnswerIds: ["C"],
        explanation: "Buildable ideas rely on established software patterns, which AI models are heavily trained on, and they are scoped narrowly enough to be completed successfully."
      }
    },
    "lesson-6": {
      title: "Scope your next project",
      subtitle: "AI Foundations",
      description: "Master the art of scoping to ensure your projects actually get finished.",
      badge: "TUTORIAL",
      duration: "~10 min",
      videoId: "ptLc-TtjAKc",
      prev: "/docs/ai-foundations/lesson-5",
      next: "/docs/ai-foundations/lesson-7",
      content: [
        "Scope creep is the enemy of shipped projects. Scoping involves defining exactly what your app will do in its first version (v1) and, more importantly, what it will NOT do. This laser focus ensures you actually finish what you start.",
        "A great tool for scoping is the 'Must-Have vs. Nice-to-Have' list. Must-haves are the features without which the app is useless. Nice-to-haves are features that improve the experience but can wait for v2.",
        "When prompting AI, feed it your scope document. This provides context and prevents the AI from generating overly complex code that tries to account for edge cases you don't even need yet. Start small, ship early, and iterate based on feedback."
      ],
      quiz: {
        question: "What is the main benefit of strictly scoping your project's first version (v1)?",
        options: [
          { id: "A", text: "It ensures you include every possible feature the user might want" },
          { id: "B", text: "It prevents scope creep and ensures you actually finish and ship the project" },
          { id: "C", text: "It makes the codebase more complex and impressive" }
        ],
        correctAnswerIds: ["B"],
        explanation: "Strict scoping prevents 'scope creep'—the continuous addition of features—which is the most common reason projects are abandoned before they are shipped."
      }
    },
    "lesson-7": {
      title: "Build your idea",
      subtitle: "AI Foundations",
      description: "Combine everything you've learned to build, debug, and launch your own app.",
      badge: "TUTORIAL",
      duration: "~20 min",
      videoId: "gjYVWu5kFUE",
      prev: "/docs/ai-foundations/lesson-6",
      content: [
        "This is it—the culmination of the AI Foundations course. It's time to take your scoped idea and build it out entirely. Remember the principles of vibe coding: focus on intent, iterate rapidly, and let the AI handle the boilerplate.",
        "During this phase, you will inevitably encounter bugs. Don't panic. Debugging with AI is a superpower. Copy the error message, paste it into your AI assistant, and ask for an explanation and a fix. This interactive debugging is one of the fastest ways to learn.",
        "Once your app is functional, take a moment to refine the UI/UX. Ask the AI to 'make it look modern' or 'improve the color scheme'. Finally, prepare for deployment. You've gone from an idea to a working product—congratulations!"
      ],
      quiz: {
        question: "What is the recommended approach when you encounter bugs during development?",
        options: [
          { id: "A", text: "Panic and start the project over from scratch" },
          { id: "B", text: "Copy the error message and ask the AI assistant for an explanation and a fix" },
          { id: "C", text: "Ignore the error and hope it goes away in production" }
        ],
        correctAnswerIds: ["B"],
        explanation: "AI is exceptionally good at debugging. Providing the exact error message to the AI allows it to quickly identify the issue and propose a solution, accelerating the learning process."
      }
    }
  },
  "enterprise-foundations": {
    "lesson-1": {
      title: "Ajath for Designers",
      subtitle: "Enterprise Foundations",
      description: "Discover how designers can leverage Ajath to turn mockups into functional prototypes instantly.",
      badge: "CONCEPT",
      duration: "~5 min",
      videoId: "lrLA3abHWzg",
      next: "/docs/enterprise-foundations/lesson-2",
      content: [
        "In a traditional enterprise workflow, the handoff between design and engineering is often a bottleneck. Designers create beautiful mockups in Figma, and engineers spend weeks translating those pixels into code. Ajath fundamentally changes this dynamic.",
        "With Ajath, designers can generate interactive, functional prototypes directly from their design intent. By bridging the gap between visual design and code generation, designers can validate user experiences with real, working software rather than static click-throughs.",
        "This empowers design teams to iterate faster, communicate intent more clearly, and ensure that the final product accurately reflects the original vision without losing nuance in translation."
      ],
      quiz: {
        question: "How does Ajath primarily benefit enterprise designers?",
        options: [
          { id: "A", text: "By replacing Figma with a new visual design tool" },
          { id: "B", text: "By allowing designers to turn mockups into functional, interactive prototypes instantly" },
          { id: "C", text: "By automatically writing marketing copy for their designs" }
        ],
        correctAnswerIds: ["B"],
        explanation: "Ajath bridges the gap between design and engineering, allowing designers to instantly generate working prototypes from their design intent, eliminating the traditional handoff bottleneck."
      }
    },
    "lesson-2": {
      title: "Encoding Your Design System",
      subtitle: "Enterprise Foundations",
      description: "Learn how to encode your company's design system so AI generates on-brand code every time.",
      badge: "TUTORIAL",
      duration: "~12 min",
      videoId: "gSyGWJJWYQA",
      prev: "/docs/enterprise-foundations/lesson-1",
      next: "/docs/enterprise-foundations/lesson-3",
      content: [
        "A design system is the single source of truth for an enterprise's visual identity. But a design system is only as good as its implementation. Ensuring that AI generates code that adheres to your brand guidelines is crucial.",
        "Encoding your design system involves feeding the AI your CSS variables, Tailwind configurations, and core component structures. Once encoded, you can prompt the AI to 'build a dashboard using our enterprise theme', and it will automatically apply the correct colors, fonts, and spacing.",
        "This ensures consistency across all projects, reduces visual QA time, and allows developers to focus on business logic rather than pixel-pushing."
      ],
      quiz: {
        question: "Why is it important to encode your design system into the AI?",
        options: [
          { id: "A", text: "So the AI can generate random, creative color palettes" },
          { id: "B", text: "To ensure the AI consistently generates on-brand UI code using correct tokens and components" },
          { id: "C", text: "To make the application run faster in the browser" }
        ],
        correctAnswerIds: ["B"],
        explanation: "Providing your CSS variables and component library to the AI ensures that all generated code automatically adheres to your enterprise's visual identity and brand guidelines."
      }
    },
    "lesson-3": {
      title: "Ajath for Product Managers",
      subtitle: "Enterprise Foundations",
      description: "How PMs can use AI to build internal tools, test hypotheses, and accelerate product cycles.",
      badge: "CONCEPT",
      duration: "~7 min",
      videoId: "iNAf1FPR428",
      prev: "/docs/enterprise-foundations/lesson-2",
      next: "/docs/enterprise-foundations/lesson-4",
      content: [
        "Product Managers are responsible for the 'what' and the 'why', but are often blocked by the 'how'. When engineering resources are tight, internal tools or quick prototypes get deprioritized. Ajath gives PMs the power to unblock themselves.",
        "Need a quick admin panel to view user data? A custom dashboard to track specific KPIs? Or a functional prototype to test a new feature idea with stakeholders? With AI-assisted development, PMs can build these tools themselves in a matter of hours.",
        "This drastically reduces the feedback loop. Instead of writing lengthy requirement docs and waiting for a sprint, PMs can present a working v1, gather immediate feedback, and iterate rapidly, leading to better, more validated product decisions."
      ],
      quiz: {
        question: "How can Product Managers directly utilize Ajath?",
        options: [
          { id: "A", text: "By building internal tools and functional prototypes themselves without waiting for engineering resources" },
          { id: "B", text: "By using it to automatically write performance reviews" },
          { id: "C", text: "By optimizing the company's server infrastructure" }
        ],
        correctAnswerIds: ["A"],
        explanation: "Ajath empowers PMs to quickly build their own internal tools, dashboards, and testable prototypes, unblocking them from engineering resource constraints."
      }
    },
    "lesson-4": {
      title: "Managing Projects Efficiently with Parallelism",
      subtitle: "Enterprise Foundations",
      description: "Scale your development output by utilizing AI parallelism and autonomous agents.",
      badge: "CONCEPT",
      duration: "~9 min",
      videoId: "X7Ywjvkrzn8",
      prev: "/docs/enterprise-foundations/lesson-3",
      next: "/docs/enterprise-foundations/lesson-5",
      content: [
        "In traditional software development, tasks are often sequential. Developer A must finish the API before Developer B can build the frontend. Parallelism, enabled by AI, breaks this bottleneck.",
        "With AI agents, a single engineer can orchestrate multiple tasks simultaneously. You can instruct one agent to refactor a legacy component, another to write unit tests, and a third to draft documentation—all while you focus on high-level architecture.",
        "Managing this efficiently requires clear task definition and robust code review processes. When harnessed correctly, AI parallelism can multiply a small team's output, allowing startups to operate with the velocity of large enterprises."
      ],
      quiz: {
        question: "What is 'AI parallelism' in the context of software development?",
        options: [
          { id: "A", text: "Writing code in two different languages at the exact same time" },
          { id: "B", text: "Using AI agents to execute multiple development tasks (like testing, refactoring, and documentation) simultaneously" },
          { id: "C", text: "Running the application on multiple servers" }
        ],
        correctAnswerIds: ["B"],
        explanation: "AI parallelism allows a single engineer to orchestrate multiple AI agents to work on different tasks at the same time, breaking the traditional sequential development bottleneck."
      }
    },
    "lesson-5": {
      title: "Ajath for Citizen Developers",
      subtitle: "Enterprise Foundations",
      description: "Empower non-technical employees to automate workflows and build custom solutions.",
      badge: "CONCEPT",
      duration: "~6 min",
      videoId: "T4L_14ZfXeQ",
      prev: "/docs/enterprise-foundations/lesson-4",
      next: "/docs/enterprise-foundations/lesson-6",
      content: [
        "Every department—HR, Finance, Marketing—has unique workflows that could benefit from custom software, but they rarely get engineering support. Citizen developers are non-technical employees who use low-code/no-code and AI tools to solve these problems themselves.",
        "Ajath lowers the barrier to entry so significantly that anyone who can describe a problem can generate a solution. Whether it's an automated expense approval system or a custom CRM dashboard, citizen developers can build it securely within the enterprise environment.",
        "This democratizes software creation, fostering a culture of innovation across the entire organization while reducing the IT department's backlog."
      ],
      quiz: {
        question: "Who is a 'citizen developer'?",
        options: [
          { id: "A", text: "A senior software engineer specializing in backend architecture" },
          { id: "B", text: "A non-technical employee who uses AI and low-code tools to build custom software solutions for their department" },
          { id: "C", text: "A user who beta-tests software" }
        ],
        correctAnswerIds: ["B"],
        explanation: "Citizen developers are domain experts (like HR or Finance professionals) who lack traditional coding skills but use modern AI tools to build software solutions tailored to their specific needs."
      }
    },
    "lesson-6": {
      title: "Making Sense of Your Data",
      subtitle: "Enterprise Foundations",
      description: "Use AI to analyze, visualize, and extract actionable insights from complex enterprise data.",
      badge: "TUTORIAL",
      duration: "~14 min",
      videoId: "LK4rIJF-p7Q",
      prev: "/docs/enterprise-foundations/lesson-5",
      content: [
        "Enterprises generate massive amounts of data, but raw data is useless without interpretation. Traditionally, building custom data visualization dashboards required specialized data engineers and frontend developers.",
        "With AI, you can easily connect your database, prompt the assistant to analyze trends, and instruct it to generate interactive charts using libraries like Recharts or Chart.js. You can ask questions in plain English, and the AI will write the complex SQL queries needed to fetch the answers.",
        "This capability turns every stakeholder into a data analyst, enabling data-driven decision-making at every level of the company without waiting for weekly reports."
      ],
      quiz: {
        question: "How does AI transform enterprise data analysis?",
        options: [
          { id: "A", text: "By allowing stakeholders to query data and generate visualizations using plain English, bypassing the need for specialized data engineers" },
          { id: "B", text: "By automatically deleting old data to save storage space" },
          { id: "C", text: "By exporting all data into PDF formats automatically" }
        ],
        correctAnswerIds: ["A"],
        explanation: "AI allows non-technical stakeholders to ask questions in natural language, automatically generating the complex SQL queries and frontend charts needed to extract insights from raw data."
      }
    }
  }
};

export async function generateMetadata({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  const { course, lesson } = await params;
  const data = lessonData[course]?.[lesson];
  
  if (!data) {
    return { title: 'Lesson Not Found - Ajath Learn' };
  }

  return {
    title: `${data.title} | ${data.subtitle} - Ajath Learn`,
    description: data.description,
    openGraph: {
      title: `${data.title} - Ajath Learn`,
      description: data.description,
      type: 'article',
    }
  };
}

export default async function LessonPage({ params }: { params: Promise<{ course: string, lesson: string }> }) {
  const { course, lesson } = await params;
  const data = lessonData[course]?.[lesson];

  if (!data) {
    return (
      <div className="max-w-3xl mx-auto px-8 py-24 text-center">
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">Lesson not found</h1>
        <p className="text-gray-500 mb-6">This lesson doesn&apos;t exist or hasn&apos;t been published yet.</p>
        <Link href="/docs/ai-foundations/lesson-1" className="text-[#8B5CF6] hover:underline">
          Go to first lesson →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-8 py-12">
      {/* Breadcrumb */}
      <div className="mb-2">
        <span className="text-gray-500 text-[13px] font-medium tracking-wide">{data.subtitle}</span>
      </div>

      <h1 className="text-[32px] font-semibold text-gray-900 mb-4 tracking-tight">{data.title}</h1>

      <p className="text-[17px] text-gray-600 mb-6 leading-relaxed max-w-2xl">{data.description}</p>

      {/* Badges */}
      <div className="flex items-center gap-3 mb-8">
        <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[11px] font-semibold uppercase tracking-wider">
          {data.badge}
        </span>
        <span className="text-gray-500 text-[13px]">{data.duration}</span>
      </div>

      {/* Floating Embedded YouTube Video */}
      <FloatingVideoPlayer videoId={data.videoId} title={data.title} />

      {/* Content */}
      <div className="prose prose-gray max-w-none text-[15px] leading-relaxed text-gray-700 space-y-8 mb-12">
        {data.content.map((block, i) => {
          if (typeof block === 'string') {
            return <p key={i}>{block}</p>;
          }

          if (block.type === 'image') {
            return (
              <div key={i} className="my-10">
                <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50 shadow-sm">
                  <img src={block.src} alt={block.alt} className="w-full h-auto object-cover" />
                </div>
                {(block.caption || block.subtitle) && (
                  <div className="mt-4 text-center">
                    {block.caption && <p className="text-[14px] font-medium text-gray-900 m-0">{block.caption}</p>}
                    {block.subtitle && <p className="text-[13px] text-gray-500 mt-1 m-0">{block.subtitle}</p>}
                  </div>
                )}
              </div>
            );
          }

          if (block.type === 'image-row') {
            return (
              <div key={i} className="my-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {block.images.map((img, j) => (
                    <div key={j} className="flex flex-col">
                      <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50 shadow-sm flex-1">
                        <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                      </div>
                      {(img.caption || img.subtitle) && (
                        <div className="mt-4 text-center">
                          {img.caption && <p className="text-[14px] font-medium text-gray-900 m-0">{img.caption}</p>}
                          {img.subtitle && <p className="text-[13px] text-gray-500 mt-1 m-0">{img.subtitle}</p>}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          return null;
        })}
      </div>
      
      {/* Quiz */}
      {data.quiz && (
        <CheckYourUnderstanding data={data.quiz} />
      )}

      {/* Prev / Next Navigation */}
      <div className="flex items-center justify-between pt-8 border-t border-gray-200">
        {data.prev ? (
          <Link href={data.prev} className="flex items-center gap-2 text-[14px] text-gray-600 hover:text-gray-900 transition-colors">
            ← Previous lesson
          </Link>
        ) : <div />}
        {data.next ? (
          <Link href={data.next} className="flex items-center gap-2 text-[14px] font-medium text-[#8B5CF6] hover:underline transition-colors">
            Next lesson →
          </Link>
        ) : (
          <Link href="/" className="text-[14px] font-medium text-[#8B5CF6] hover:underline">
            Back to Learn ↑
          </Link>
        )}
      </div>
    </div>
  );
}

export function generateStaticParams() {
  const params = [];
  
  for (const course in lessonData) {
    for (const lesson in lessonData[course]) {
      params.push({ course, lesson });
    }
  }
  
  return params;
}

import Link from "next/link";

import CheckYourUnderstanding from "@/components/CheckYourUnderstanding";
import FloatingVideoPlayer from "@/components/FloatingVideoPlayer";

const lessonData: Record<string, Record<string, {
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  duration: string;
  videoId: string;
  prev?: string;
  next?: string;
  content: string[];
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
        "For decades, building software required specialized education and professional training. This meant it was a power that was limited to a select few. Today, due to rapid advancements in AI technology, creating apps is more accessible than ever. But accessible doesn't mean effortless. Like anything worth making, great software still requires patience, dedication, and craft. The difference? Now you can automate boring tasks, visualize complex data, build games, or solve problems at work - without waiting for someone else to do it for you.",
        "Today, with AI, it's sometimes faster to build exactly what you need than wrestle with a tool that almost works.",
        "You may be wondering why you should create an app at all, versus use existing tools like Google Sheets or Notion. Making your own app is useful when:",
        "1. You want it YOUR way -- custom and specific tools built unique to you",
        "2. You've hit the limits of existing tools",
        "3. You want a repeatable, consistent (and maybe profitable!) solution to a recurring problem"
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
        "Artificial Intelligence (AI) refers to computer systems that can perform tasks that typically require human intelligence — things like understanding language, recognising patterns, and making decisions.",
        "Large Language Models (LLMs) like those powering Ajath can read your instructions in plain English and generate working code, designs, and entire applications. They are trained on vast amounts of human knowledge and can apply it creatively to your specific needs.",
        "When you describe your app idea to Ajath's AI, it doesn't just copy existing code — it reasons about what you need, picks the right technologies, and assembles a working solution tailored to your description.",
        "Understanding that AI is a collaborator — not a magic wand — helps you get the best results. The clearer and more specific your descriptions, the better the AI can help you build exactly what you envision.",
      ]
    },
    "lesson-3": {
      title: "What is vibe coding?",
      subtitle: "AI Foundations",
      description: "Discover the new paradigm of building software through natural language and iteration.",
      badge: "CONCEPT",
      duration: "~7 min",
      videoId: "aOgyhUIDrgg",
      prev: "/docs/ai-foundations/lesson-2",
      next: "/docs/ai-foundations/lesson-4",
      content: [
        "Vibe coding is the practice of building software by describing what you want in natural language, reviewing the results, and iterating — rather than writing every line of code yourself.",
        "Instead of thinking about loops, functions, and syntax, you focus on outcomes: 'I want a dashboard that shows sales by region as a bar chart.' The AI translates your vision into working code.",
        "This approach is powerful because it lets you move fast. You can prototype an idea in minutes, see it running, and immediately refine it. The feedback loop is dramatically shorter than traditional development.",
        "Vibe coding doesn't mean you need zero technical knowledge — understanding what's possible and how to describe it clearly will make you much more effective. But the barrier to building is now creativity and vision, not programming expertise.",
      ]
    },
    "lesson-4": {
      title: "Your first app",
      subtitle: "AI Foundations",
      description: "Build and launch your very first app using Ajath's AI-powered builder.",
      badge: "TUTORIAL",
      duration: "~8 min",
      videoId: "liZZcCJg8fY",
      prev: "/docs/ai-foundations/lesson-3",
      next: "/docs/ai-foundations/lesson-5",
      content: [
        "It's time to build your first app! In this lesson, we'll walk through the complete process from idea to live URL using Ajath.",
        "Start by clicking 'Create something new' in your Ajath dashboard. You'll be prompted to describe your app. Be specific: instead of 'a website', try 'a personal portfolio page with my projects and contact form in a dark theme.'",
        "Once you submit your description, Ajath's AI gets to work. It'll generate a complete, working app — you can watch it build in real time. Most simple apps take under a minute to generate.",
        "When the build is done, you'll see a live preview. From here you can chat with the AI to make changes: 'Make the header blue', 'Add a testimonials section', 'Change the font to Inter'. Each change is applied instantly.",
        "When you're happy with your app, click 'Publish' to get a live URL you can share with anyone — no servers, no deployment complexity, just a working app on the web.",
      ]
    },
    "lesson-5": {
      title: "What makes an idea buildable?",
      subtitle: "AI Foundations",
      description: "Learn how to evaluate and refine your app ideas so AI can build them effectively.",
      badge: "CONCEPT",
      duration: "~6 min",
      videoId: "PkiHJd87SOI",
      prev: "/docs/ai-foundations/lesson-4",
      next: "/docs/ai-foundations/lesson-6",
      content: [
        "Not every idea is equally easy for AI to build — but almost anything is buildable with the right framing. Understanding what makes an idea 'buildable' helps you communicate more effectively with Ajath.",
        "A buildable idea has a clear purpose: who is it for, and what is the main thing they'll do with it? 'A tool for freelancers to track their invoices and see which clients still owe them money' is much clearer than 'a finance app.'",
        "Buildable ideas also have a defined scope. Start with the core feature — the one thing without which the app makes no sense. You can always add more later. Trying to build everything at once leads to complexity that's hard for AI to manage.",
        "Think in terms of screens and actions. What does the user see first? What can they click? What happens when they do? If you can describe the journey of a typical user through your app, you've done most of the design work already.",
      ]
    },
    "lesson-6": {
      title: "Scope your next project",
      subtitle: "AI Foundations",
      description: "Plan your app project effectively before you start building.",
      badge: "TUTORIAL",
      duration: "~9 min",
      videoId: "ptLc-TtjAKc",
      prev: "/docs/ai-foundations/lesson-5",
      next: "/docs/ai-foundations/lesson-7",
      content: [
        "Scoping is the process of deciding what your app will and won't do before you build it. Good scoping is the difference between a focused app users love and a sprawling mess that never gets finished.",
        "Start with your user. Write one sentence describing who your app is for and what problem it solves. This is your north star — every feature decision should come back to this sentence.",
        "List your must-have features. These are the things without which the app can't fulfil its purpose. Then list your nice-to-have features. Be ruthless: most nice-to-haves can wait for a later version.",
        "Think about data. What information does your app need to store? Users? Products? Messages? Understanding your data model early prevents major rework later.",
        "With a clear scope document, you'll get dramatically better results from Ajath's AI because you can paste it directly into your prompt. 'Build me [app] for [user] that does [must-haves]' is a winning formula.",
      ]
    },
    "lesson-7": {
      title: "Build your idea",
      subtitle: "AI Foundations",
      description: "Turn your scoped project into a working, polished app.",
      badge: "TUTORIAL",
      duration: "~10 min",
      videoId: "gjYVWu5kFUE",
      prev: "/docs/ai-foundations/lesson-6",
      content: [
        "You've got your idea, you've scoped it — now it's time to build. This lesson brings everything together into a complete build workflow.",
        "Start with a strong initial prompt. Include your user, the core purpose, the key features, and any design preferences you have. The more context you give, the closer the first build will be to what you want.",
        "Once the initial build is done, don't try to fix everything at once. Pick the most important thing that's wrong or missing and address it in one focused message. 'Add a search bar to the top of the product list' is better than a paragraph of mixed requests.",
        "Use the Canvas editor for visual tweaks — colour, spacing, fonts, layout. Use chat for functional changes — adding features, fixing behaviour, connecting data. Together they give you complete control.",
        "When you're done, publish and share. Collect feedback from real users. Their reactions will tell you exactly what to build next — and you'll be back in Ajath, iterating, faster than any traditional development team could.",
      ]
    },
  },
  "enterprise-foundations": {
    "lesson-1": {
      title: "Ajath for Designers",
      subtitle: "Enterprise Foundations",
      description: "How designers can use Ajath to bring their Figma designs and ideas directly to life.",
      badge: "TUTORIAL",
      duration: "~8 min",
      videoId: "lrLA3abHWzg",
      next: "/docs/enterprise-foundations/lesson-2",
      content: [
        "Designers often have a gap between what they can create in Figma and what engineers have the capacity to build. Ajath closes that gap — you can go from design to working app without writing a single line of code.",
        "Import your Figma designs directly into Ajath using the Figma integration. Ajath's AI will analyse your design and generate a working React app that matches your layout, colours, and typography.",
        "From there, you can use the Canvas editor to make visual adjustments in a familiar drag-and-drop interface, or chat with the AI to add interactivity: 'Make this button open a modal', 'Add a loading state to this list.'",
        "Ajath also understands design tokens and design systems. You can describe your brand guidelines in plain language and the AI will apply them consistently across your app — no need to configure a theme file manually.",
      ]
    },
    "lesson-2": {
      title: "Encoding Your Design System",
      subtitle: "Enterprise Foundations",
      description: "Learn how to translate your brand and design system into Ajath so every app stays on-brand.",
      badge: "CONCEPT",
      duration: "~10 min",
      videoId: "gSyGWJJWYQA",
      prev: "/docs/enterprise-foundations/lesson-1",
      next: "/docs/enterprise-foundations/lesson-3",
      content: [
        "A design system is the single source of truth for your brand's visual language — colours, typography, spacing, component styles. Encoding it into Ajath means every app you build is automatically on-brand.",
        "Start by describing your brand colours in your Ajath workspace settings. Include your primary, secondary, and neutral palette. The AI will use these whenever it generates UI components.",
        "Next, define your typography. Specify your heading and body fonts, typical sizes, and weights. You can reference Google Fonts by name and Ajath will automatically import them.",
        "Finally, describe your component style. 'Buttons should be rounded with a subtle shadow', 'Cards should have a light border and no shadow', 'Use generous whitespace throughout.' These descriptions guide the AI's aesthetic choices.",
        "Once your design system is encoded, share it with your whole team. Every developer, PM, and designer using Ajath will build apps that look like they came from the same family — consistent, professional, and on-brand.",
      ]
    },
    "lesson-3": {
      title: "Ajath for Product Managers",
      subtitle: "Enterprise Foundations",
      description: "How PMs can use Ajath to rapidly prototype features and validate ideas with real users.",
      badge: "TUTORIAL",
      duration: "~9 min",
      videoId: "iNAf1FPR428",
      prev: "/docs/enterprise-foundations/lesson-2",
      next: "/docs/enterprise-foundations/lesson-4",
      content: [
        "Product managers are constantly balancing the need to move fast with the need to validate ideas before committing engineering resources. Ajath gives PMs a superpower: the ability to build working prototypes themselves.",
        "Instead of writing a PRD and waiting weeks for engineering capacity, you can build a functional prototype in an afternoon. Share it with users, collect real feedback, and iterate — all before a single sprint is planned.",
        "Ajath prototypes aren't just mockups — they're working apps. Users can click through, fill in forms, and experience the product flow. This gives you much richer feedback than static Figma files.",
        "When you've validated an idea, you can hand the Ajath prototype directly to engineering as a reference implementation. The code is clean, modern React — engineers can build on it or use it as a spec.",
        "Use Ajath for user research tools, internal dashboards, admin panels, and lightweight customer-facing features. These are the kinds of things that often sit at the bottom of the engineering backlog — now you can ship them yourself.",
      ]
    },
    "lesson-4": {
      title: "Managing Projects with Parallelism",
      subtitle: "Enterprise Foundations",
      description: "Use Ajath's parallelism features to run multiple builds simultaneously and ship faster.",
      badge: "TUTORIAL",
      duration: "~11 min",
      videoId: "X7Ywjvkrzn8",
      prev: "/docs/enterprise-foundations/lesson-3",
      next: "/docs/enterprise-foundations/lesson-5",
      content: [
        "One of Ajath's most powerful enterprise features is parallelism — the ability to run multiple AI agents working on different parts of your project at the same time.",
        "Traditional development is sequential: design, then build, then test. With Ajath parallelism, you can have one agent building the frontend while another builds the backend, and a third writes tests — all simultaneously.",
        "Parallelism is particularly powerful for large projects. Break your app into independent modules and assign each to a separate agent. You'll get more done in less time, with each agent focused on its specific responsibility.",
        "To use parallelism effectively, plan your module boundaries carefully. Modules should be as independent as possible — clear inputs and outputs, minimal shared state. Good separation makes parallel development clean and fast.",
        "When all modules are done, a final integration step brings them together. Ajath's AI understands how to wire modules together based on the interfaces you've defined, completing the assembly in minutes rather than days.",
      ]
    },
    "lesson-5": {
      title: "Ajath for Citizen Developers",
      subtitle: "Enterprise Foundations",
      description: "Empower non-technical employees to build the tools they need without engineering bottlenecks.",
      badge: "CONCEPT",
      duration: "~8 min",
      videoId: "T4L_14ZfXeQ",
      prev: "/docs/enterprise-foundations/lesson-4",
      next: "/docs/enterprise-foundations/lesson-6",
      content: [
        "Citizen developers are employees without formal technical training who build apps and automations to solve their own workflow problems. Ajath is purpose-built for this audience.",
        "Every team has processes that could be better — expense tracking, shift scheduling, inventory management, customer onboarding. These are perfect for citizen developers: focused, internal tools that save time for the people using them.",
        "With Ajath, a marketing manager can build a campaign tracker, a sales rep can build a prospect management tool, and an operations analyst can build a logistics dashboard — all without touching the engineering team's backlog.",
        "Enterprise Ajath includes governance features that give IT teams visibility and control. Citizen developers work freely within guardrails — they can't access production databases or break security policies.",
        "The result is a more empowered workforce, faster iteration on internal tools, and an engineering team freed up to focus on core product work. It's the best of both worlds.",
      ]
    },
    "lesson-6": {
      title: "Making Sense of Your Data",
      subtitle: "Enterprise Foundations",
      description: "Connect your data sources and build real-time dashboards and analytics tools with Ajath.",
      badge: "TUTORIAL",
      duration: "~12 min",
      videoId: "UREOTM4LZ7s",
      prev: "/docs/enterprise-foundations/lesson-5",
      content: [
        "Data is only valuable if you can understand it. Ajath makes it easy to connect your data sources and build custom dashboards that surface exactly the insights you need.",
        "Ajath supports a wide range of data integrations: databases like PostgreSQL and MySQL, spreadsheets like Google Sheets, APIs like Stripe and Salesforce, and more. Describe what you want to connect and the AI handles the integration code.",
        "Once your data is connected, describe the visualisations you need. 'Show monthly revenue as a line chart', 'Display top 10 products by sales this quarter in a table', 'Alert me when daily signups drop below 50'. The AI builds it.",
        "Dashboards built in Ajath are live — they pull fresh data on demand or on a schedule you define. No more exporting CSVs and pasting into Excel. Your metrics are always current.",
        "Share dashboards with stakeholders by publishing them with controlled access. Team members see the data they need without requiring any technical setup. Decision-makers get real-time visibility without waiting for reports.",
      ]
    },
  }
};

export function generateStaticParams() {
  const params = [];
  for (const course of Object.keys(lessonData)) {
    for (const lesson of Object.keys(lessonData[course])) {
      params.push({ course, lesson });
    }
  }
  return params;
}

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

export default async function LessonPage({ params }: { params: Promise<{ course: string; lesson: string }> }) {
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
      <div className="prose prose-gray max-w-none text-[15px] leading-relaxed text-gray-700 space-y-4 mb-12">
        {data.content.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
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

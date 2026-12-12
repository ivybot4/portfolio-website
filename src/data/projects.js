import { parseProjectMarkdown } from "../lib/parseMarkdown";

const files = import.meta.glob("../content/projects/*.md", { query: "?raw", import: "default", eager: true });

const cards = [
  {
    id: "on-device-speech-to-text",
    title: "On-Phone Accessibility: Bilingual Captions and Distress Sound Alerts",
    tagline: "Fine-tuned and quantized Whisper model for Hinglish (Hindi + English) speech to text",
    categories: ["on-device", "inference", "audio", "python"],
    image: `${import.meta.env.BASE_URL}projects/audio-device.png`,
    github: "https://github.com/ivybot4/on-device-hinglish-asr",
    demo: `${import.meta.env.BASE_URL}demo/demo-nemotron-finetune-v1.mov`,
    demoAspect: 954 / 1502,
    demoPoster: `${import.meta.env.BASE_URL}demo/demo-nemotron-finetune-v1-poster.jpg`,
    readmore: "",
  },

  {
    id: "multimodal-model",
    title: "Google's Paligemma (Multimodal LLM) from Scratch",
    tagline: "Recreating Paligemma with Contrastive Learning from Scratch in PyTorch",
    categories: ["from-scratch", "python", "multimodal", "llms", "image"],
    image: `${import.meta.env.BASE_URL}projects/multimodal.png`,
    github: "https://github.com/ivybot4/paligemma-scratch",
    demo: "",
    readmore: "",
  },

  {
    id: "book-recommender",
    title: "NoraBot: Book Recommendation",
    tagline: "Semantic book recommender with two-tower candidate retrieval and LLM ranker",
    categories: ["ai-engineering", "recommenders", "python"],
    image: `${import.meta.env.BASE_URL}projects/book-recommendation.png`,
    github: "https://github.com/ivybot4/book-recommendation",
    demo: "",
  },

  {
    id: "task-scheduler-cpp",
    title: "Task Scheduler in C++",
    tagline: "Task graph with dependencies, a thread pool, and a parallel executor in C++17",
    categories: ["software-engineering", "cpp"],
    image: `${import.meta.env.BASE_URL}projects/task-scheduler-cpp.png`,
    github: "https://github.com/ivybot4/task-scheduler-cpp",
    demo: "",
  },

  /*{
    id: "world-model",
    title: "World Model",
    tagline: "World model from scratch",
    categories: ["from-scratch", "python"],
    image: `${import.meta.env.BASE_URL}projects/world-model.png`,
    github: "",
    demo: "",
    readmore: "",
  },
  {
    id: "aviation-vlm",
    title: "Aviation-VLM",
    tagline: "Fine-tuning a VLM to read FAA sectional charts",
    categories: ["ai-engineering", "python", "multimodal"],
    image: `${import.meta.env.BASE_URL}projects/aviation-llm.png`,
    github: "https://github.com/ivybot4/finetuning-multimodal-aviation",
    demo: "",
    readmore: "",
  },

  {
    id: "mini-vllm",
    title: "Mini vLLM from Scratch",
    tagline: "LLM inference engine with paged KV cache and continuous batching",
    categories: ["inference", "from-scratch", "python"],
    image: `${import.meta.env.BASE_URL}projects/inference-eng.png`,
    github: "",
    demo: "",
    readmore: "",
  },
  
  
  1. LLM judge and evals
  2. Coding agent
  3. RLHF project: Math agent that tutors you and lives on your iPad
  4. Computer games like tetris, snake, minesweeper etc 10 in Python, Go, Rust
  */
];

// `page` holds the parsed .md write-up: { stack, introHtml, topics }.
export const projects = cards.map((card) => {
  const source = files[`../content/projects/${card.id}.md`];
  return source ? { ...card, page: parseProjectMarkdown(source) } : card;
});

// Filter buttons above the Projects grid, in this order. A project can be in
// several categories; a filter with no projects in it is hidden automatically.
export const projectFilters = [
  { id: "ai-engineering", label: "LLM and Agentic AI" },
  { id: "inference", label: "Inference" },
  { id: "on-device", label: "On-Device" },
  { id: "from-scratch", label: "From Scratch" },
  { id: "software-engineering", label: "Software Engineering"},
  { id: "post-training-rl", label: "Post training and RL"},
  { id: "classical-ml", label: "Machine Learning"}
];

// Second, smaller grey row of filters under projectFilters.
export const projectSubFilters = [
  { id: "python", label: "Python" },
  { id: "cpp", label: "C++" },
  { id: "audio", label: "Audio" },
  { id: "recommenders", label: "Recommenders" },
  { id: "multimodal", label: "Multimodal"},
  { id: "llms", label:"LLMs"},
  { id: "image", label: "Image"},
  { id: "full-stack", label:"Full Stack"}
];

// Only projects with a write-up get a detail page (and a Details button).
export const hasDetailPage = (project) => Boolean(project.page);

// A demo that points at a video file plays on the site; anything else is an external link.
export const hasVideoDemo = (project) => /\.(mp4|mov|m4v|webm)([?#]|$)/i.test(project.demo ?? "");

// Box style for a demo video that fits within `maxHeight` and `maxWidth`,
// keeping the video's shape (16:9 when the project doesn't set demoAspect).
export const demoVideoBox = (project, maxHeight, maxWidth = "100%") => {
  const aspect = project.demoAspect ?? 16 / 9;
  return { aspectRatio: aspect, width: `min(${maxWidth}, calc(${maxHeight} * ${aspect}))` };
};

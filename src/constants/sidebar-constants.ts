import { SidebarKey } from "@/enums/sidebar-enums";
import { SidebarMenu } from "@/types/sidebar-types";


import {
  Home,
  Workflow,
  PhoneCall,
  MessageSquare,
  FolderKanban,
  KeyRound,
  Library,
  Plug,
  Timer,
  Wrench,
  Code2,
  Variable,
  Brain,
  Mic,
  Volume2,
} from "lucide-react";

export const SIDEBAR_MENU: SidebarMenu = [
  // 🟦 Primary Navigation
  {
    key: "primary",
    title: "Primary",
    items: [
      {
        key: SidebarKey.Home,
        title: "Dashboard",
        href: "/dashboard",
        icon: Home,
        description: "Overview of agent usage, recent activity, KPIs.",
      },
      {
        key: SidebarKey.Workflows,
        title: "Workflows",
        href: "/workflows",
        icon: Workflow,
        description:
          "Create and manage voice/text agent workflows with drag-and-drop builder.",
      },
      {
        key: SidebarKey.CallCampaigns,
        title: "Call Campaigns",
        href: "/call-campaigns",
        icon: PhoneCall,
        description:
          "Manage outbound calls, schedulers, contact lists, logs.",
      },
      {
        key: SidebarKey.Conversations,
        title: "Conversations",
        href: "/conversations",
        icon: MessageSquare,
        description:
          "View transcripts, recordings, sentiment, voice/text interactions.",
      },
      {
        key: SidebarKey.Templates,
        title: "Templates Library",
        href: "/templates",
        icon: FolderKanban,
        description: "Browse and import industry-ready workflow templates.",
      },
    ],
  },

  // 🟩 AI & Data Management
  {
    key: "ai_data",
    title: "AI & Data Management",
    items: [
      {
        key: SidebarKey.Vault,
        title: "Vault",
        href: "/vault",
        icon: KeyRound,
        description: "Store/manage API keys (LLM, TTS, STT), secrets, tokens.",
      },
      {
        key: "models",
        title: "Models",
        href: "/models/llm",
        icon: Brain,
        description: "Configure LLM, STT, and TTS model providers.",
        subItems: [
          {
            key: "models_llm",
            title: "LLM",
            href: "/models/llm",
            icon: Brain,
            description: "Large Language Model configurations",
          },
          {
            key: "models_stt",
            title: "STT",
            href: "/models/stt",
            icon: Mic,
            description: "Speech-to-Text model configurations",
          },
          {
            key: "models_tts",
            title: "TTS",
            href: "/models/tts",
            icon: Volume2,
            description: "Text-to-Speech model configurations",
          },
        ],
      },
      {
        key: SidebarKey.KnowledgeBase,
        title: "Knowledge Base",
        href: "/knowledge-base",
        icon: Library,
        description:
          "Upload docs, files, websites for RAG + agent grounding.",
      },
      {
        key: SidebarKey.Integrations,
        title: "Integrations",
        href: "/integrations",
        icon: Plug,
        description: "CRM, calendars, Zapier, webhooks, API connections.",
      },
      {
        key: SidebarKey.Functions,
        title: "Functions",
        href: "/functions",
        icon: Code2,
        description: "Create and manage custom functions for your workflows.",
      },
      {
        key: SidebarKey.Variables,
        title: "Variables",
        href: "/variables",
        icon: Variable,
        description: "Define and manage global variables and constants.",
      },
    ],
  },

  // 🟨 Automation & Logic
  {
    key: "automation",
    title: "Automation & Logic",
    items: [
      {
        key: SidebarKey.Triggers,
        title: "Triggers & Scheduling",
        href: "/triggers",
        icon: Timer,
        description:
          "Create cronjobs, time-based events, DAG-style workflows.",
      },
      {
        key: SidebarKey.Tools,
        title: "Tools & Utilities",
        href: "/tools",
        icon: Wrench,
        description:
          "Voice cloning, prompt debugger, transcription search, fallback logic.",
      },
    ],
  },
];
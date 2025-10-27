"use client";

import { AssistantRuntimeProvider } from "@assistant-ui/react";
import { useChatRuntime } from "@assistant-ui/react-ai-sdk";
import { Thread } from "@/components/assistant-ui/thread";
import { ThreadList } from "@/components/assistant-ui/thread-list";

export const Assistant = () => {
  const runtime = useChatRuntime({
    api: "/api/chat",
  });

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="flex h-dvh">
        <div className="w-64 border-r border-gray-800 bg-gradient-to-b from-black to-[#1a1a1a] overflow-y-auto">
          <div className="p-4">
            <h1 className="text-xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent mb-4">AI Assistant</h1>
            <ThreadList />
          </div>
        </div>
        <div className="flex-1 flex flex-col bg-gradient-to-br from-black to-[#1a1a1a]">
          <div className="flex-1 overflow-y-auto p-4">
            <Thread />
          </div>
        </div>
      </div>
    </AssistantRuntimeProvider>
  );
};

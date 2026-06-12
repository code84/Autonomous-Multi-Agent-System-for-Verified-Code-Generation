import React from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';

export default function Terminal({ logs }) {
  return (
    <div className="flex-1 bg-black rounded-lg border border-gray-800 p-4 overflow-y-auto font-mono text-xs flex flex-col gap-2 shadow-inner">
      <div className="flex items-center gap-2 text-gray-500 mb-2 border-b border-gray-900 pb-2">
        <TerminalIcon size={14} className="text-green-500" />
        <span>Agent Workspace Execution Logs</span>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {logs.map((log, index) => {
          let textColors = "text-gray-400";
          if (log.startsWith("Coder_Agent:")) textColors = "text-blue-400";
          if (log.startsWith("Reviewer_Agent:")) textColors = "text-amber-400";
          if (log.startsWith("System:")) textColors = "text-purple-400";
          if (log.startsWith("Success:")) textColors = "text-green-400 font-semibold";

          return (
            <div key={index} className="leading-relaxed border-l-2 border-gray-800 pl-2 py-0.5">
              <span className={textColors}>{log}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
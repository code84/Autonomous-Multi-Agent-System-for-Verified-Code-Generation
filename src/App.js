import React, { useState } from 'react';
import { Play, Sparkles, AlertCircle } from 'lucide-react';
import Terminal from './components/Terminal';
import CodeViewer from './components/CodeViewer';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [logs, setLogs] = useState(["System: Operational. Awaiting user structural design criteria..."]);
  const [finalCode, setFinalCode] = useState("# Verified code output will render here after the multi-agent execution loop finishes.");

  const deployAgenticSystem = async () => {
    if (!prompt.trim()) return;

    // Reset UI states before deploying agents
    setIsGenerating(true);
    setErrorMessage('');
    setFinalCode("# The multi-agent workspace is actively computing. Check logs for live updates...");
    setLogs(["System: Opening network port connection to agent engine...", `User Request: "${prompt}"`]);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: prompt }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Load the actual execution logs and resulting script code from Gemini
        setLogs(data.logs);
        setFinalCode(data.code);
      } else {
        // Catch any detailed error payloads thrown back from the API
        throw new Error(data.detail || "The agent core encountered a network processing error.");
      }
    } catch (error) {
      console.error("Bridge Error:", error);
      setErrorMessage(error.message || "Failed to communicate with the backend pipeline.");
      setLogs(prev => [
        ...prev, 
        `CRITICAL_ERROR: Agent loop execution interrupted. Reason: ${error.message}`
      ]);
      setFinalCode("# Compilation failed due to an error in the execution pipeline.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-screen bg-gray-900 text-gray-100 flex flex-col font-sans overflow-hidden">
      
      {/* Top Navigation Control */}
      <header className="h-14 border-b border-gray-800 bg-gray-950 px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-1.5 rounded-md">
            <Sparkles size={18} className="text-white animate-pulse" />
          </div>
          <span className="font-semibold tracking-wider text-sm text-gray-200">AUTONOMOUS MULTI-AGENT SYSTEM // Verified Code Generation</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-900 px-3 py-1.5 rounded border border-gray-800">
          <span className={`h-2 w-2 rounded-full inline-block ${isGenerating ? 'bg-amber-500 animate-ping' : 'bg-green-400'}`}></span>
          {isGenerating ? 'Agents Active' : 'System Idle'}
        </div>
      </header>

      {/* Main Split Pane Layout Area */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Left Interactive Input Section */}
        <section className="w-5/12 flex flex-col border-r border-gray-800 bg-gray-950 p-4 overflow-hidden h-full">
          <div className="flex-shrink-0 mb-4">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Define Multi-Agent Generation Task
            </label>
            <textarea
              className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 text-sm text-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none font-sans"
              rows="4"
              placeholder="e.g., Build a production-ready script to fetch financial summaries using requests..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isGenerating}
            />
            
            {/* Error Notification banner */}
            {errorMessage && (
              <div className="mt-2 flex items-start gap-2 bg-red-950/50 border border-red-900 text-red-400 text-xs p-2.5 rounded-lg">
                <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button 
              onClick={deployAgenticSystem}
              disabled={isGenerating || !prompt.trim()}
              className="mt-3 w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-800 disabled:text-gray-600 text-white font-medium text-sm py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg active:scale-[0.99]"
            >
              <Play size={16} />
              {isGenerating ? 'Executing Reflection Loop...' : 'Deploy Agentic System'}
            </button>
          </div>

          {/* Terminal Component Instance */}
          <Terminal logs={logs} />
        </section>

        {/* Right Code Highlighting Section */}
        <section className="w-7/12 flex flex-col bg-gray-900 p-4 h-full overflow-hidden">
          <CodeViewer code={finalCode} />
        </section>

      </main>
    </div>
  );
}
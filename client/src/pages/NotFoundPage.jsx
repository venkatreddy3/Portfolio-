import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiTerminal, FiHome } from 'react-icons/fi';

export const NotFoundPage = () => {
  const navigate = useNavigate();
  const [command, setCommand] = useState('');
  const [consoleLogs, setConsoleLogs] = useState([
    'System initialization... Done.',
    'Fatal error: Requested route not found (404).',
    'Type "help" or "home" to run commands.',
  ]);

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const cmd = command.trim().toLowerCase();
    let response = '';

    if (cmd === 'help') {
      response = 'Available commands: home (return home), clear (clear logs), help (show commands).';
    } else if (cmd === 'home') {
      navigate('/');
      return;
    } else if (cmd === 'clear') {
      setConsoleLogs([]);
      setCommand('');
      return;
    } else if (cmd !== '') {
      response = `Command not recognized: "${cmd}". Type "help" for options.`;
    }

    if (cmd !== '') {
      setConsoleLogs((prev) => [...prev, `$ ${command}`, response]);
    }
    setCommand('');
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="w-full max-w-xl space-y-6">
        {/* Terminal Box */}
        <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-black/60">
          {/* Header */}
          <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
            </div>
            <div className="text-[10px] font-mono tracking-widest text-secondary flex items-center gap-1">
              <FiTerminal className="w-3.5 h-3.5 text-indigo-400" />
              ROUTE_NOT_FOUND_404
            </div>
          </div>

          {/* Console Outputs */}
          <div className="p-6 font-mono text-xs text-slate-300 space-y-2.5 min-h-[200px] max-h-[300px] overflow-y-auto">
            {consoleLogs.map((log, idx) => (
              <div key={idx} className="leading-relaxed">
                {log}
              </div>
            ))}
          </div>

          {/* Input Bar */}
          <form onSubmit={handleCommandSubmit} className="border-t border-white/10 px-6 py-4 flex items-center gap-2">
            <span className="font-mono text-indigo-400 font-bold">$</span>
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="Type home, help, clear..."
              className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-primary placeholder:text-secondary/30"
              autoFocus
            />
          </form>
        </div>

        {/* Back home fallback */}
        <div className="text-center">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold uppercase tracking-wider transition-all"
          >
            <FiHome className="w-4 h-4" />
            <span>Go Back Home</span>
          </button>
        </div>
      </div>
    </div>
  );
};
export default NotFoundPage;

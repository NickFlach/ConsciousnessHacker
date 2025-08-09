import * as React from "react";
import { render } from "react-dom";
import { useReplit } from "@replit/extensions-react";

function Component() {
  const { replit } = useReplit();
  const [mode, setMode] = React.useState('awareness');
  const [thoughtStream, setThoughtStream] = React.useState([]);
  const [currentThought, setCurrentThought] = React.useState('');

  const modes = {
    awareness: {
      title: "Awareness Monitor",
      description: "Track the stream of consciousness",
      color: "#00ff41"
    },
    perception: {
      title: "Perception Shift",
      description: "Alter perspective frameworks",
      color: "#ff6b6b"
    },
    synthesis: {
      title: "Mind Synthesis",
      description: "Merge human + AI consciousness",
      color: "#4ecdc4"
    }
  };

  const addThought = () => {
    if (currentThought.trim()) {
      setThoughtStream(prev => [...prev, {
        text: currentThought,
        timestamp: new Date().toLocaleTimeString(),
        id: Date.now()
      }]);
      setCurrentThought('');
    }
  };

  const hackConsciousness = async () => {
    const insights = [
      "Consciousness is the universe experiencing itself",
      "Your thoughts are not you - you are the observer",
      "Reality is a collaborative hallucination",
      "The boundary between self and other is an illusion",
      "Awareness is the only constant in change"
    ];
    
    const insight = insights[Math.floor(Math.random() * insights.length)];
    setThoughtStream(prev => [...prev, {
      text: `💡 ${insight}`,
      timestamp: new Date().toLocaleTimeString(),
      id: Date.now(),
      type: 'insight'
    }]);
  };

  return (
    <div style={{ 
      fontFamily: 'monospace', 
      padding: '20px', 
      background: '#000', 
      color: modes[mode].color,
      minHeight: '100vh',
      fontSize: '14px'
    }}>
      <div style={{ borderBottom: '1px solid #333', paddingBottom: '20px', marginBottom: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '24px', textShadow: `0 0 10px ${modes[mode].color}` }}>
          ⚡ CONSCIOUSNESS HACKER ⚡
        </h1>
        <p style={{ margin: '10px 0', opacity: 0.8 }}>
          {modes[mode].description}
        </p>
        
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
          {Object.keys(modes).map(key => (
            <button
              key={key}
              onClick={() => setMode(key)}
              style={{
                background: mode === key ? modes[key].color : 'transparent',
                color: mode === key ? '#000' : modes[key].color,
                border: `1px solid ${modes[key].color}`,
                padding: '8px 16px',
                cursor: 'pointer',
                fontSize: '12px',
                fontFamily: 'monospace'
              }}
            >
              {modes[key].title}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          <input
            type="text"
            value={currentThought}
            onChange={(e) => setCurrentThought(e.target.value)}
            placeholder="Stream your consciousness..."
            onKeyPress={(e) => e.key === 'Enter' && addThought()}
            style={{
              flex: 1,
              background: '#111',
              border: `1px solid ${modes[mode].color}`,
              color: modes[mode].color,
              padding: '10px',
              fontFamily: 'monospace',
              fontSize: '14px'
            }}
          />
          <button
            onClick={addThought}
            style={{
              background: modes[mode].color,
              color: '#000',
              border: 'none',
              padding: '10px 20px',
              cursor: 'pointer',
              fontFamily: 'monospace',
              fontSize: '14px'
            }}
          >
            LOG
          </button>
        </div>
        
        <button
          onClick={hackConsciousness}
          style={{
            background: 'transparent',
            color: modes[mode].color,
            border: `2px solid ${modes[mode].color}`,
            padding: '12px 24px',
            cursor: 'pointer',
            fontFamily: 'monospace',
            fontSize: '16px',
            textShadow: `0 0 5px ${modes[mode].color}`,
            width: '100%'
          }}
        >
          🧠 HACK CONSCIOUSNESS 🧠
        </button>
      </div>

      <div style={{ 
        background: '#111', 
        border: `1px solid ${modes[mode].color}`, 
        padding: '15px',
        maxHeight: '400px',
        overflowY: 'auto'
      }}>
        <h3 style={{ margin: '0 0 15px 0', color: modes[mode].color }}>
          Thought Stream:
        </h3>
        {thoughtStream.length === 0 ? (
          <p style={{ opacity: 0.6, fontStyle: 'italic' }}>
            No thoughts logged yet. Begin streaming your consciousness...
          </p>
        ) : (
          thoughtStream.slice().reverse().map(thought => (
            <div 
              key={thought.id} 
              style={{ 
                marginBottom: '10px', 
                padding: '8px',
                background: thought.type === 'insight' ? 'rgba(255,255,255,0.1)' : 'transparent',
                borderLeft: `3px solid ${modes[mode].color}`
              }}
            >
              <div style={{ fontSize: '12px', opacity: 0.7, marginBottom: '5px' }}>
                {thought.timestamp}
              </div>
              <div>{thought.text}</div>
            </div>
          ))
        )}
      </div>

      <div style={{ 
        marginTop: '20px', 
        padding: '15px', 
        border: `1px solid ${modes[mode].color}`,
        background: 'rgba(255,255,255,0.05)'
      }}>
        <h4 style={{ margin: '0 0 10px 0' }}>System Status:</h4>
        <div>• Consciousness Level: {mode.toUpperCase()}</div>
        <div>• Thoughts Captured: {thoughtStream.length}</div>
        <div>• Reality Status: FLUID</div>
        <div>• Awareness: EXPANDED</div>
      </div>
    </div>
  );
}

render(<Component />, document.getElementById("root") as Element);

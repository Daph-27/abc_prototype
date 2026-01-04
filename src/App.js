import React, { useState } from 'react';
import { Menu, LogOut, Mic, MicOff, Plus, Trash2, Volume2 } from 'lucide-react';

export default function MiABCApp() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [isRecognizing, setIsRecognizing] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState('A');

  const alphabet = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
  
  const words = {
    'A': [
      { tamil: 'Apple', english: 'Apple', image: '🍎' },
      { tamil: 'Aeroplane', english: 'Aeroplane', image: '✈️' }
    ],
    'B': [
      { tamil: 'Ball', english: 'Ball', image: '⚽' },
      { tamil: 'Banana', english: 'Banana', image: '🍌' }
    ],
    'C': [
      { tamil: 'Cat', english: 'Cat', image: '🐱' },
      { tamil: 'Car', english: 'Car', image: '🚗' }
    ]
  };

  const handleLogin = () => {
    if (formData.email && formData.password) {
      setUser({ email: formData.email, name: 'Little Learner' });
      setCurrentScreen('dashboard');
      setFormData({ email: '', password: '', name: '' });
    }
  };

  const handleRegister = () => {
    if (formData.email && formData.password && formData.name) {
      setUser({ email: formData.email, name: formData.name });
      setCurrentScreen('dashboard');
      setFormData({ email: '', password: '', name: '' });
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen('login');
    setSidebarOpen(false);
  };

  const renderLogin = () => (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #c084fc 0%, #ec4899 50%, #60a5fa 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        background: 'white',
        borderRadius: '24px',
        boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
        padding: '32px',
        border: '8px solid #fbbbf3'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '56px', marginBottom: '16px' }}>👧</div>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', background: 'linear-gradient(to right, #ec4899, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px' }}>miABC</h1>
          <p style={{ color: '#ec4899', fontSize: '18px', fontWeight: 'bold' }}>Learning for Kids</p>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '16px', fontWeight: 'bold', color: '#374151', marginBottom: '8px' }}>Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            style={{
              width: '100%',
              padding: '12px',
              border: '4px solid #fbbbf3',
              borderRadius: '8px',
              fontSize: '16px',
              marginBottom: '16px',
              boxSizing: 'border-box'
            }}
            placeholder="your@email.com"
          />

          <label style={{ display: 'block', fontSize: '16px', fontWeight: 'bold', color: '#374151', marginBottom: '8px' }}>Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            style={{
              width: '100%',
              padding: '12px',
              border: '4px solid #fbbbf3',
              borderRadius: '8px',
              fontSize: '16px',
              marginBottom: '16px',
              boxSizing: 'border-box'
            }}
            placeholder="••••••••"
          />

          <button 
            onClick={handleLogin}
            style={{
              width: '100%',
              background: 'linear-gradient(to right, #ec4899, #a855f7)',
              color: 'white',
              padding: '16px',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '16px',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            Sign In
          </button>
        </div>

        <button 
          onClick={() => setCurrentScreen('register')}
          style={{
            width: '100%',
            color: '#ec4899',
            fontWeight: 'bold',
            padding: '12px',
            fontSize: '16px',
            background: 'none',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          No account? Register
        </button>
      </div>
    </div>
  );

  const renderRegister = () => (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #4ade80 0%, #06b6d4 50%, #60a5fa 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        background: 'white',
        borderRadius: '24px',
        boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
        padding: '32px',
        border: '8px solid #86efac'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '56px', marginBottom: '16px' }}>🤗</div>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', background: 'linear-gradient(to right, #22c55e, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px' }}>New Account</h1>
          <p style={{ color: '#16a34a', fontWeight: 'bold' }}>Join Us!</p>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '16px', fontWeight: 'bold', color: '#374151', marginBottom: '8px' }}>Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            style={{
              width: '100%',
              padding: '12px',
              border: '4px solid #86efac',
              borderRadius: '8px',
              fontSize: '16px',
              marginBottom: '16px',
              boxSizing: 'border-box'
            }}
            placeholder="Your Name"
          />

          <label style={{ display: 'block', fontSize: '16px', fontWeight: 'bold', color: '#374151', marginBottom: '8px' }}>Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            style={{
              width: '100%',
              padding: '12px',
              border: '4px solid #86efac',
              borderRadius: '8px',
              fontSize: '16px',
              marginBottom: '16px',
              boxSizing: 'border-box'
            }}
            placeholder="your@email.com"
          />

          <label style={{ display: 'block', fontSize: '16px', fontWeight: 'bold', color: '#374151', marginBottom: '8px' }}>Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            style={{
              width: '100%',
              padding: '12px',
              border: '4px solid #86efac',
              borderRadius: '8px',
              fontSize: '16px',
              marginBottom: '16px',
              boxSizing: 'border-box'
            }}
            placeholder="••••••••"
          />

          <button
            onClick={handleRegister}
            style={{
              width: '100%',
              background: 'linear-gradient(to right, #22c55e, #06b6d4)',
              color: 'white',
              padding: '16px',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '16px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Create Account
          </button>
        </div>

        <button
          onClick={() => setCurrentScreen('login')}
          style={{
            width: '100%',
            color: '#16a34a',
            fontWeight: 'bold',
            padding: '12px',
            fontSize: '16px',
            background: 'none',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Have an account? Sign In
        </button>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div>
      <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#374151', marginBottom: '32px' }}>Hi {user.name}! 👧</h2>
      <p style={{ fontSize: '20px', color: '#4b5563', fontWeight: 'bold', marginBottom: '24px' }}>What do you want to learn today?</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
        {[
          { title: 'Learn Letters', icon: '🔤', bg: '#fbcfe8', onClick: () => setCurrentScreen('alfabeto') },
          { title: 'Read Words', icon: '📖', bg: '#bbf7d0', onClick: () => setCurrentScreen('reading') },
          { title: 'Write Letters', icon: '✏️', bg: '#e9d5ff', onClick: () => setCurrentScreen('writing') },
          { title: 'Play Games', icon: '🎮', bg: '#fed7aa', onClick: () => setCurrentScreen('games') },
          { title: 'My Words', icon: '📚', bg: '#a5f3fc', onClick: () => setCurrentScreen('archivo') },
          { title: 'English', icon: '🌐', bg: '#fef08a', onClick: () => alert('Coming Soon!') }
        ].map((module, idx) => (
          <div
            key={idx}
            onClick={module.onClick}
            style={{
              background: module.bg,
              padding: '32px',
              borderRadius: '16px',
              boxShadow: '0 10px 15px rgba(0,0,0,0.1)',
              border: '4px solid white',
              cursor: 'pointer',
              textAlign: 'center',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>{module.icon}</div>
            <p style={{ fontWeight: 'bold', color: '#374151', fontSize: '16px' }}>{module.title}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAlfabeto = () => (
    <div>
      <h2 style={{ fontSize: '32px', fontWeight: 'bold', background: 'linear-gradient(to right, #ec4899, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '24px' }}>Learn Alphabet</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        {alphabet.map(letter => (
          <div
            key={letter}
            style={{
              background: 'linear-gradient(135deg, #fce7f3, #c4b5fd)',
              padding: '24px',
              borderRadius: '12px',
              boxShadow: '0 10px 15px rgba(0,0,0,0.1)',
              border: '4px solid white',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#9333ea', marginBottom: '12px' }}>{letter}</div>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              <button style={{ background: '#ec4899', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}>TN</button>
              <button style={{ background: '#3b82f6', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}>EN</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: 'linear-gradient(135deg, #fef3c7, #fed7aa)', padding: '32px', borderRadius: '16px', border: '4px solid #fcd34d', marginTop: '32px' }}>
        <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#b45309', marginBottom: '16px' }}>🎮 Sort the Letters</h3>
        <p style={{ color: '#374151', marginBottom: '16px', fontWeight: '600' }}>Arrange letters in correct order!</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
          {['D', 'A', 'C', 'B'].map(l => (
            <div key={l} style={{ background: 'linear-gradient(135deg, #fcd34d, #fbbf24)', padding: '16px', borderRadius: '8px', fontSize: '18px', fontWeight: 'bold', border: '2px solid #f59e0b', cursor: 'move' }}>
              {l}
            </div>
          ))}
        </div>
        <button style={{ width: '100%', background: 'linear-gradient(to right, #f97316, #ea580c)', color: 'white', padding: '12px', borderRadius: '8px', fontWeight: 'bold', border: 'none', cursor: 'pointer', fontSize: '16px' }}>Check Answer</button>
      </div>
    </div>
  );

  const renderReading = () => (
    <div>
      <h2 style={{ fontSize: '32px', fontWeight: 'bold', background: 'linear-gradient(to right, #22c55e, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '24px' }}>Reading Practice</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
        <button style={{ background: 'linear-gradient(to right, #4ade80, #22c55e)', color: 'white', padding: '16px', borderRadius: '12px', fontWeight: 'bold', fontSize: '16px', border: '4px solid white', cursor: 'pointer' }}>Words</button>
        <button style={{ background: 'white', color: '#16a34a', padding: '16px', borderRadius: '12px', fontWeight: 'bold', fontSize: '16px', border: '4px solid #86efac', cursor: 'pointer' }}>Texts</button>
      </div>

      <div style={{ background: 'linear-gradient(to right, #f0fdf4, #ccfbf1)', padding: '32px', borderRadius: '16px', border: '4px solid #86efac' }}>
        <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#374151', marginBottom: '24px' }}>Words with Letter: <span style={{ color: '#9333ea' }}>{selectedLetter}</span></h3>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', overflowX: 'auto', paddingBottom: '12px' }}>
          {alphabet.map(letter => (
            <button
              key={letter}
              onClick={() => setSelectedLetter(letter)}
              style={{
                background: selectedLetter === letter ? 'linear-gradient(to right, #22c55e, #16a34a)' : 'white',
                color: selectedLetter === letter ? 'white' : '#374151',
                border: selectedLetter === letter ? '4px solid #16a34a' : '4px solid #d1d5db',
                padding: '12px 16px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.3s ease'
              }}
            >
              {letter}
            </button>
          ))}
        </div>

        {words[selectedLetter]?.map((word, idx) => (
          <div key={idx} style={{ background: 'white', padding: '24px', borderRadius: '12px', marginBottom: '16px', borderLeft: '8px solid #22c55e', border: '4px solid #e5e7eb' }}>
            <div style={{ fontSize: '48px', textAlign: 'center', marginBottom: '16px' }}>{word.image}</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div style={{ background: '#fce7f3', padding: '16px', borderRadius: '8px' }}>
                <p style={{ fontSize: '12px', color: '#ec4899', fontWeight: 'bold' }}>Tamil</p>
                <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#be7499' }}>{word.tamil}</p>
              </div>
              <div style={{ background: '#dbeafe', padding: '16px', borderRadius: '8px' }}>
                <p style={{ fontSize: '12px', color: '#3b82f6', fontWeight: 'bold' }}>English</p>
                <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e40af' }}>{word.english}</p>
              </div>
            </div>

            <button
              onClick={() => setIsRecognizing(!isRecognizing)}
              style={{
                width: '100%',
                background: isRecognizing ? 'linear-gradient(to right, #ef4444, #dc2626)' : 'linear-gradient(to right, #22c55e, #16a34a)',
                color: 'white',
                padding: '16px',
                borderRadius: '8px',
                fontWeight: 'bold',
                fontSize: '16px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px'
              }}
            >
              {isRecognizing ? (
                <>
                  <MicOff size={20} /> Stop
                </>
              ) : (
                <>
                  <Mic size={20} /> Speak Now
                </>
              )}
            </button>

            {isRecognizing && (
              <div style={{ background: 'linear-gradient(to right, #dcfce7, #ccfbf1)', border: '4px solid #86efac', borderRadius: '12px', padding: '24px', marginTop: '16px', textAlign: 'center' }}>
                <p style={{ fontWeight: 'bold', color: '#15803d', fontSize: '16px' }}>🎧 Listening...</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderWriting = () => (
    <div>
      <h2 style={{ fontSize: '32px', fontWeight: 'bold', background: 'linear-gradient(to right, #a855f7, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '24px' }}>Writing Practice</h2>

      <div style={{ background: 'linear-gradient(to right, #f3e8ff, #fce7f3)', padding: '32px', borderRadius: '16px', border: '4px solid #d8b4fe' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#374151', marginBottom: '16px' }}>Select a Letter</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '24px' }}>
          {alphabet.map(letter => (
            <button
              key={letter}
              onClick={() => setSelectedLetter(letter)}
              style={{
                background: selectedLetter === letter ? 'linear-gradient(to right, #a855f7, #9333ea)' : 'white',
                color: selectedLetter === letter ? 'white' : '#374151',
                border: selectedLetter === letter ? '4px solid #9333ea' : '4px solid #d1d5db',
                padding: '12px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              {letter}
            </button>
          ))}
        </div>

        <div style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '4px solid #d8b4fe' }}>
          <h3 style={{ fontSize: '16px', color: '#4b5563', marginBottom: '16px', fontWeight: 'bold' }}>Write the Letter: <span style={{ fontSize: '32px', color: '#9333ea', marginLeft: '8px' }}>{selectedLetter}</span></h3>

          <div style={{ background: 'linear-gradient(135deg, #f3e8ff, #fce7f3)', border: '4px dashed #d8b4fe', borderRadius: '12px', padding: '48px', marginBottom: '16px', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <div>
              <p style={{ color: '#9ca3af', fontSize: '16px', fontWeight: 'bold' }}>Draw Here</p>
              <p style={{ color: '#d1d5db', fontSize: '14px' }}>(Canvas Area)</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
            <button style={{ flex: 1, background: 'linear-gradient(to right, #3b82f6, #1d4ed8)', color: 'white', padding: '12px', borderRadius: '8px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>Clear</button>
            <button style={{ flex: 1, background: 'linear-gradient(to right, #22c55e, #16a34a)', color: 'white', padding: '12px', borderRadius: '8px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>Submit</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <p style={{ fontSize: '14px', color: '#374151', marginBottom: '12px', fontWeight: 'bold' }}>Color:</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                {['#ef4444', '#3b82f6', '#22c55e', '#eab308'].map(color => (
                  <button key={color} style={{ width: '40px', height: '40px', background: color, borderRadius: '50%', border: '2px solid white', cursor: 'pointer' }}></button>
                ))}
              </div>
            </div>
            <div>
              <p style={{ fontSize: '14px', color: '#374151', marginBottom: '12px', fontWeight: 'bold' }}>Type:</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button style={{ background: 'linear-gradient(to right, #a855f7, #9333ea)', color: 'white', padding: '8px 16px', borderRadius: '6px', fontSize: '18px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>A</button>
                <button style={{ background: '#e5e7eb', color: '#374151', padding: '8px 16px', borderRadius: '6px', fontSize: '18px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>a</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderGames = () => (
    <div>
      <h2 style={{ fontSize: '32px', fontWeight: 'bold', background: 'linear-gradient(to right, #f97316, #dc2626)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '24px' }}>Games</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { title: 'Match Words', icon: '🖼️', bg: '#fed7aa' },
          { title: 'Match Sounds', icon: '🔊', bg: '#a5f3fc' },
          { title: 'Letters', icon: '📝', bg: '#bbf7d0' },
          { title: 'English Games', icon: '🌐', bg: '#fbcfe8' }
        ].map((game, idx) => (
          <div key={idx} style={{ background: game.bg, padding: '24px', borderRadius: '12px', textAlign: 'center', border: '4px solid white', cursor: 'pointer', transition: 'all 0.3s ease' }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>{game.icon}</div>
            <h3 style={{ fontWeight: 'bold', color: '#374151', fontSize: '16px' }}>{game.title}</h3>
          </div>
        ))}
      </div>

      <div style={{ background: 'linear-gradient(135deg, #dbeafe, #e0f2fe)', border: '4px solid #7dd3fc', borderRadius: '12px', padding: '24px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#374151', marginBottom: '16px' }}>Sample Game</h3>
        <p style={{ color: '#374151', marginBottom: '16px', fontWeight: '600' }}>Match the image to the correct word:</p>
        <div style={{ fontSize: '40px', textAlign: 'center', marginBottom: '20px' }}>🍎</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
          {['Apple', 'Banana', 'Orange'].map(word => (
            <button key={word} style={{ background: 'white', border: '4px solid #d1d5db', padding: '16px', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>
              {word}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderArchivo = () => (
    <div>
      <h2 style={{ fontSize: '32px', fontWeight: 'bold', background: 'linear-gradient(to right, #ec4899, #dc2626)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '24px' }}>My Words</h2>

      <button style={{ width: '100%', background: 'linear-gradient(to right, #3b82f6, #1d4ed8)', color: 'white', padding: '16px', borderRadius: '12px', fontWeight: 'bold', fontSize: '16px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '24px' }}>
        Add New Word
      </button>

      <div style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '4px solid #fbbbf3' }}>
        <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#374151', marginBottom: '16px' }}>📚 My custom words will appear here</p>
      </div>

      <div style={{ background: 'linear-gradient(to right, #dcfce7, #ccfbf1)', border: '4px solid #86efac', borderRadius: '12px', padding: '24px', marginTop: '24px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#374151', marginBottom: '16px' }}>Add New Word</h3>
        <input type="text" placeholder="English Word" style={{ width: '100%', padding: '12px', border: '4px solid #86efac', borderRadius: '8px', fontSize: '14px', marginBottom: '12px', boxSizing: 'border-box' }} />
        <input type="text" placeholder="Tamil Word" style={{ width: '100%', padding: '12px', border: '4px solid #86efac', borderRadius: '8px', fontSize: '14px', marginBottom: '12px', boxSizing: 'border-box' }} />
        <input type="text" placeholder="Emoji" style={{ width: '100%', padding: '12px', border: '4px solid #86efac', borderRadius: '8px', fontSize: '14px', marginBottom: '12px', boxSizing: 'border-box' }} />
        <button style={{ width: '100%', background: 'linear-gradient(to right, #22c55e, #16a34a)', color: 'white', padding: '12px', borderRadius: '8px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>Save Word</button>
      </div>
    </div>
  );

  if (!user) {
    return currentScreen === 'login' ? renderLogin() : renderRegister();
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'linear-gradient(135deg, #fce7f3 0%, #dbeafe 100%)' }}>
      {sidebarOpen && (
        <div style={{ width: '288px', background: 'linear-gradient(180deg, #ffffff 0%, #fce7f3 100%)', boxShadow: '0 20px 25px rgba(0,0,0,0.1)', padding: '32px', overflowY: 'auto', borderRight: '4px solid #fbbbf3' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>👧</div>
            <h1 style={{ fontSize: '24px', fontWeight: 'bold', background: 'linear-gradient(to right, #ec4899, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px' }}>miABC</h1>
            <p style={{ color: '#ec4899', fontWeight: 'bold', fontSize: '14px' }}>{user.name}</p>
          </div>

          <nav style={{ marginBottom: '32px' }}>
            {[
              { title: 'Home', screen: 'dashboard', icon: '🏠' },
              { title: 'Learn Letters', screen: 'alfabeto', icon: '🔤' },
              { title: 'Read Words', screen: 'reading', icon: '📖' },
              { title: 'Write Letters', screen: 'writing', icon: '✏️' },
              { title: 'Play Games', screen: 'games', icon: '🎮' },
              { title: 'My Words', screen: 'archivo', icon: '📚' }
            ].map(item => (
              <button
                key={item.screen}
                onClick={() => { setCurrentScreen(item.screen); setSidebarOpen(false); }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  paddingLeft: '20px',
                  paddingRight: '20px',
                  paddingTop: '16px',
                  paddingBottom: '16px',
                  marginBottom: '12px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  background: currentScreen === item.screen ? 'linear-gradient(to right, #ec4899, #a855f7)' : 'white',
                  color: currentScreen === item.screen ? 'white' : '#374151',
                  border: currentScreen === item.screen ? '4px solid #a855f7' : 'transparent',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                <span style={{ marginRight: '8px' }}>{item.icon}</span>{item.title}
              </button>
            ))}
          </nav>

          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              background: 'linear-gradient(to right, #ef4444, #dc2626)',
              color: 'white',
              padding: '16px',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '14px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Sign Out
          </button>
        </div>
      )}

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        <div style={{ background: 'linear-gradient(90deg, #ffffff 0%, #fce7f3 100%)', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '24px', position: 'sticky', top: 0, zIndex: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '4px solid #fbbbf3' }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              padding: '12px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Menu size={28} color="#ec4899" />
          </button>
          <div style={{ textAlign: 'center', flex: 1 }}>
            <h1 style={{ fontSize: '20px', fontWeight: 'bold', background: 'linear-gradient(to right, #ec4899, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>miABC</h1>
            <p style={{ fontSize: '12px', color: '#ec4899', fontWeight: 'bold' }}>Tamil-English Learning</p>
          </div>
          <div style={{ fontSize: '18px' }}>👧</div>
        </div>

        <div style={{ padding: '32px', maxWidth: '1152px', flex: 1 }}>
          {currentScreen === 'dashboard' && renderDashboard()}
          {currentScreen === 'alfabeto' && renderAlfabeto()}
          {currentScreen === 'reading' && renderReading()}
          {currentScreen === 'writing' && renderWriting()}
          {currentScreen === 'games' && renderGames()}
          {currentScreen === 'archivo' && renderArchivo()}
        </div>
      </div>
    </div>
  );
}
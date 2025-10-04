import { useState } from 'react';
import { Wind, Droplets, Brain, Users, Share2, AlertTriangle } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [emojis, setEmojis] = useState<Array<{ id: number; x: number; y: number; emoji: string }>>([]);

  const spawnEmoji = (emoji: string) => {
    const newEmoji = {
      id: Date.now(),
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      emoji,
    };
    setEmojis((prev) => [...prev, newEmoji]);
    setTimeout(() => {
      setEmojis((prev) => prev.filter((e) => e.id !== newEmoji.id));
    }, 2000);
  };

  const handleSectionClick = (section: string, emoji: string) => {
    setActiveSection(activeSection === section ? null : section);
    spawnEmoji(emoji);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "The Untold Truth About Sharmin Khan Urmi",
        text: "Check out!",
        url: window.location.href,
      });
    } else {
      alert('Share this page with your friends!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-red-400 to-yellow-500 relative overflow-hidden">
      {/* Animated Emojis */}
      {emojis.map((emoji) => (
        <div
          key={emoji.id}
          className="absolute text-6xl animate-bounce pointer-events-none"
          style={{
            left: `${emoji.x}%`,
            top: `${emoji.y}%`,
            animation: 'float 2s ease-out',
          }}
        >
          {emoji.emoji}
        </div>
      ))}

      {/* Header */}
      <header className="bg-red-600 text-white py-8 px-4 shadow-2xl border-b-8 border-yellow-400">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-4 drop-shadow-lg transform hover:scale-105 transition-transform">
            The Untold Truth About My Sharmin Khan Urmi
          </h1>
          <p className="text-xl md:text-2xl font-bold text-yellow-300">
            She's not as fresh or smart as she pretends!
          </p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto py-12 px-4">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-red-500 transform hover:rotate-1 transition-transform">
          <div className="relative">
            <img
              src="https://scontent.fdac149-1.fna.fbcdn.net/v/t39.30808-6/546625241_10234165550594591_7479151320033676977_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=iDgHTP6RyyUQ7kNvwHXmnuB&_nc_oc=AdlSESkIG85DGMfMtiT9E3uHxxwu1h-WUAb9fsdiY_wWvRpFOU_jWZmsX_2Ke8IfWsA&_nc_zt=23&_nc_ht=scontent.fdac149-1.fna&_nc_gid=1jSK09oH9rjyUTCv5CV1-A&oh=00_AfeQyQ0ioaurU0nb9iyXSFi7mt1ZIq14wBMT5Lz1UL9lxw&oe=68E6C06C"
              alt="Friend Profile"
              className="w-full h-auto object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <div className="flex justify-center space-x-4 text-5xl animate-pulse">
                <span>🤢</span>
                <span>💨</span>
                <span>🚿</span>
                <span>🙊</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Cards */}
      <section className="max-w-4xl mx-auto py-8 px-4 space-y-6">
        {/* Hygiene Alert */}
        <div
          className="bg-yellow-200 rounded-2xl shadow-xl border-4 border-red-600 overflow-hidden cursor-pointer transform hover:scale-105 transition-transform"
          onClick={() => handleSectionClick('hygiene', '🤮')}
        >
          <div className="bg-red-600 text-white p-4 flex items-center space-x-3">
            <Wind className="w-8 h-8" />
            <h2 className="text-2xl md:text-3xl font-black">Hygiene Alert!</h2>
            <AlertTriangle className="w-8 h-8 animate-pulse" />
          </div>
          <div className={`p-6 ${activeSection === 'hygiene' ? 'block' : 'hidden'}`}>
            <p className="text-lg font-bold mb-4">
              Her scent could clear a room faster than a fire alarm! 🚨
            </p>
            <p className="text-base mb-3">
              Strong body odor? Check. Generally dirty? Double check. It's like she's allergic to soap and water!
            </p>
            <div className="bg-red-100 p-4 rounded-lg border-2 border-red-400">
              <p className="font-bold text-red-800">Pro Tip (for her):</p>
              <ul className="list-disc list-inside text-red-700 mt-2">
                <li>Showers exist for a reason</li>
                <li>Deodorant is your friend (please befriend it!)</li>
                <li>Fresh air appreciates fresh people</li>
              </ul>
            </div>
          </div>
          <div className="p-4 text-center text-sm font-semibold text-red-700">
            {activeSection === 'hygiene' ? '▲ Click to close' : '▼ Click to reveal the stinky truth!'}
          </div>
        </div>

        {/* Monthly Lockdown */}
        <div
          className="bg-yellow-200 rounded-2xl shadow-xl border-4 border-red-600 overflow-hidden cursor-pointer transform hover:scale-105 transition-transform"
          onClick={() => handleSectionClick('lockdown', '🔒')}
        >
          <div className="bg-red-600 text-white p-4 flex items-center space-x-3">
            <Droplets className="w-8 h-8" />
            <h2 className="text-2xl md:text-3xl font-black">Monthly Lockdown Mode</h2>
          </div>
          <div className={`p-6 ${activeSection === 'lockdown' ? 'block' : 'hidden'}`}>
            <p className="text-lg font-bold mb-4">
              Every month, she's out of commission for 10 days – like a personal quarantine, but messier! 📅
            </p>
            <p className="text-base mb-3">
              Mark your calendars, folks! When the lockdown hits, she disappears faster than free pizza at a party.
            </p>
            <p className="text-base italic text-red-700">
              "Sorry, can't make it. I'm in my monthly hibernation cave!"
            </p>
          </div>
          <div className="p-4 text-center text-sm font-semibold text-red-700">
            {activeSection === 'lockdown' ? '▲ Click to close' : '▼ Click for the monthly schedule!'}
          </div>
        </div>

        {/* Pretend Genius */}
        <div
          className="bg-yellow-200 rounded-2xl shadow-xl border-4 border-red-600 overflow-hidden cursor-pointer transform hover:scale-105 transition-transform"
          onClick={() => handleSectionClick('genius', '🤔')}
        >
          <div className="bg-red-600 text-white p-4 flex items-center space-x-3">
            <Brain className="w-8 h-8" />
            <h2 className="text-2xl md:text-3xl font-black">Pretend Genius Vibes</h2>
          </div>
          <div className={`p-6 ${activeSection === 'genius' ? 'block' : 'hidden'}`}>
            <p className="text-lg font-bold mb-4">
              She drops big words to seem smart, but ask her a real question and watch the confusion unfold! 🧠❓
            </p>
            <p className="text-base mb-3">
              Fake it till you make it? More like fake it forever! She throws around terms like "quantum synergy" and "paradigm shift" but can't explain what they actually mean.
            </p>
            <div className="bg-yellow-100 p-4 rounded-lg border-2 border-yellow-400">
              <p className="font-bold text-yellow-800">Actual conversation:</p>
              <p className="text-yellow-700 mt-2">
                Her: "The epistemological ramifications are quite profound..."<br />
                You: "What does that mean?"<br />
                Her: "Um... it's complicated." 😅
              </p>
            </div>
          </div>
          <div className="p-4 text-center text-sm font-semibold text-red-700">
            {activeSection === 'genius' ? '▲ Click to close' : '▼ Click to expose the fake intellectual!'}
          </div>
        </div>

        {/* Public Property */}
        <div
          className="bg-yellow-200 rounded-2xl shadow-xl border-4 border-red-600 overflow-hidden cursor-pointer transform hover:scale-105 transition-transform"
          onClick={() => handleSectionClick('public', '🚌')}
        >
          <div className="bg-red-600 text-white p-4 flex items-center space-x-3">
            <Users className="w-8 h-8" />
            <h2 className="text-2xl md:text-3xl font-black">Public Property Status</h2>
          </div>
          <div className={`p-6 ${activeSection === 'public' ? 'block' : 'hidden'}`}>
            <p className="text-lg font-bold mb-4">
              Like public transport in Malaysia – everyone's had a ride! 🚍
            </p>
            <p className="text-base mb-3">
              She's been everywhere, with everyone, at every time. Basically government property at this point – free and accessible to all!
            </p>
            <p className="text-base italic text-red-700">
              "More stops than the national bus service!"
            </p>
          </div>
          <div className="p-4 text-center text-sm font-semibold text-red-700">
            {activeSection === 'public' ? '▲ Click to close' : '▼ Click for the transportation report!'}
          </div>
        </div>

        {/* Second Image */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-red-500 transform hover:rotate-1 transition-transform">
          <img
            src="https://scontent.fdac149-1.fna.fbcdn.net/v/t39.30808-6/536275052_10233872349944758_5433193360614534548_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=LwqtQYgFvOEQ7kNvwGSLJnr&_nc_oc=AdkVbj52KaOjcXfRsfjTS2kqJO-r-cuUchg0DxGuCZnCxywGw9RzWljud8bsPXcEUjI&_nc_zt=23&_nc_ht=scontent.fdac149-1.fna&_nc_gid=hLfFd00owBcm_ukClDgG_g&oh=00_AfeWeeZMx3pI2gXtdoIqeCDiyDrv9eFfmCj2loq-W21RCQ&oe=68E6B91D"
            alt="More evidence"
            className="w-full h-auto object-cover"
          />
          <div className="bg-red-600 text-white p-4 text-center">
            <p className="text-xl font-bold">
              Proof in the pudding (or should we say, in the dirt?) 🍮➡️💩
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-red-600 text-white py-8 px-4 mt-12 border-t-8 border-yellow-400">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <button
            onClick={handleShare}
            className="bg-yellow-400 text-red-800 font-black py-3 px-8 rounded-full text-lg flex items-center justify-center mx-auto space-x-2 hover:bg-yellow-300 transition-colors transform hover:scale-110 shadow-xl"
          >
            <Share2 className="w-6 h-6" />
            <span>Share This Roast!</span>
          </button>
          <p className="text-lg font-semibold bg-yellow-300 text-red-800 py-3 px-6 rounded-lg inline-block">
            ⚠️ This is a warning ⚠️
          </p>
          <p className="text-sm opacity-75">
            Made with Hatred.
          </p>
        </div>
      </footer>

      <style>{`
        @keyframes float {
          0% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-100px) scale(1.5);
          }
        }
      `}</style>
    </div>
  );
}

export default App;

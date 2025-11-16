export default function Header() {
    return (
      <header className="bg-gradient-to-b from-purple-dark to-purple-main border-b-4 border-yellow-coin shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          {/* 로고 */}
          <h1 className="font-pixel text-pixel-shadow text-2xl text-yellow-coin">
            MEMEDER
          </h1>

          {/* 지갑 연결 버튼 */}
          <button className="text-pixel-shadow bg-pink-accent hover:bg-pink-600 text-white font-pixel text-sm px-6 py-3 rounded-lg transition-colors">
            👛 CONNECT
          </button>
        </div>
      </header>
    );
  }
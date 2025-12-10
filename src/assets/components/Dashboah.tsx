import { useState } from 'react';
import { Play, SkipBack, SkipForward, Heart, Download, Share2, Search, Home, Music2, ChevronLeft, ChevronRight, MoreHorizontal, Volume2 } from 'lucide-react';
import logoM from '../img/logoM.png';

const MusicStreamingHomepage = () => {
  const [currentTrack] = useState({
    title: 'Go Megane Man',
    artist: 'Mariano Renedo',
    time: '2:45'
  });

  const recentlyPlayed = [
    { title: 'Dream Your Moments', artist: 'Ana Cornish & Brian Hill', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
    { title: 'Until I Met You', artist: 'Ana Cornish & Brian Hill', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop' },
    { title: 'Groove Some Courage', artist: 'Ana Cornish & Brian Hill', image: 'https://images.unsplash.com/photo-1494790778202-cad84cf45f1d?w=300&h=300&fit=crop' },
    { title: 'Dark Alley Acoustic', artist: 'Ana Cornish & Brian Hill', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop' },
    { title: 'Walking Promises', artist: 'Ana Cornish & Brian Hill', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop' },
    { title: 'Drizzled Gomes', artist: 'Ana Cornish & Brian Hill', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&h=300&fit=crop' }
  ];

  const weeklyTop = [
    { rank: '01', title: 'Until I Met You', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=60&h=60&fit=crop' },
    { rank: '02', title: 'Walking Promises', artist: 'Ana Cornish', duration: '5:30', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop' },
    { rank: '03', title: 'Groove Some Courage', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1494790778202-cad84cf45f1d?w=60&h=60&fit=crop' },
    { rank: '04', title: 'Drizzled Gomes', artist: 'Ana Cornish', duration: '5:40', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=60&h=60&fit=crop' },
    { rank: '05', title: 'Dark Alley Acoustic', artist: 'Ana Cornish', duration: '5:30', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop' },
    { rank: '06', title: 'Walking Promises', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop' },
    { rank: '07', title: 'Endless Things', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop' },
    { rank: '08', title: 'Dream Your Moments', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop' },
    { rank: '09', title: 'Until I Met You', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=60&h=60&fit=crop' },
    { rank: '10', title: 'Groove Some Courage', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1494790778202-cad84cf45f1d?w=60&h=60&fit=crop' },
    { rank: '11', title: 'Dark Alley Acoustic', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop' },
    { rank: '12', title: 'The Heartbreak Snaps', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&h=60&fit=crop' },
    { rank: '13', title: 'One More Stronger', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1494790778202-cad84cf45f1d?w=60&h=60&fit=crop' },
    { rank: '14', title: 'Walking Promises', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop' },
    { rank: '15', title: 'Endless Things', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop' }
  ];

  const featuredArtists = [
    { name: 'Best Of Ana Cornish', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop' },
    { name: 'Until I Met You', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop' },
    { name: 'Groove Some Courage', image: 'https://images.unsplash.com/photo-1494790778202-cad84cf45f1d?w=300&h=300&fit=crop' },
    { name: 'Dark Alley Acoustic', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop' },
    { name: 'Walking Promises', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop' },
    { name: 'Drizzled Gomes', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&h=300&fit=crop' }
  ];

  const albums = [
    { title: 'Bloodshot', artist: 'Ana Cornish & Brian Hill', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop' },
    { title: 'Time Box', artist: 'Ana Cornish & Brian Hill', image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=300&fit=crop' },
    { title: 'Dark matters', artist: 'Ana Cornish & Brian Hill', image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&h=300&fit=crop' },
    { title: 'Eye to eye', artist: 'Ana Cornish & Brian Hill', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=300&h=300&fit=crop' },
    { title: 'Cloud nine', artist: 'Ana Cornish & Brian Hill', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
    { title: 'Cutscrab of lies', artist: 'Ana Cornish & Brian Hill', image: 'https://images.unsplash.com/photo-1494790778202-cad84cf45f1d?w=300&h=300&fit=crop' }
  ];

  const newReleases = [
    { title: 'Dark Alley Acoustic', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    { title: 'Dark Alley Acoustic', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop' },
    { title: 'Dark Alley Acoustic', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100&h=100&fit=crop' },
    { title: 'Dark Alley Acoustic', artist: 'Ana Cornish', duration: '5:10', image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=100&h=100&fit=crop' }
  ];

  const genres = [
    { name: 'Romantic', image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&h=300&fit=crop' },
    { name: 'Classical', image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=300&fit=crop' },
    { name: 'Hip Hop', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=300&fit=crop' },
    { name: 'Dancing', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop' },
    { name: 'EDM', image: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=300&fit=crop' },
    { name: 'Rock', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=400&h=300&fit=crop' },
    { name: 'View Song', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=300&fit=crop' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pb-24">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-4 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
             <img src={logoM} className="w-16 h-16 rounded-full object-cover" />
            </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Search Music Here..."
              className="bg-slate-800 px-4 py-2 rounded-lg w-64 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <button className="bg-cyan-500 p-2 rounded-lg hover:bg-cyan-600 transition">
              <Search size={20} />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-400">Trending Songs : Dream your moments, Until I Met You, Gro...</span>
          <button className="text-gray-400 hover:text-white transition">Languages</button>
          <button className="bg-cyan-500 px-6 py-2 rounded-full text-sm font-semibold hover:bg-cyan-600 transition">Register</button>
          <button className="bg-cyan-400 px-6 py-2 rounded-full text-sm font-semibold hover:bg-cyan-500 transition">Login</button>
        </div>
      </header>

      {/* Sidebar */}
      <div className="fixed left-5 top-20 w-16  flex flex-col items-center gap-4 py-4">
        <button className="text-cyan-500 hover:text-cyan-400 transition"><Home size={22} /></button>
        <button className=""><Search size={22} /></button>
        <button className=" "><Music2 size={22} /></button>
        <button className=" "><Heart size={22} /></button>
        <button className=" "><Download size={22} /></button>
        <button className=" "><Heart size={22} /></button>
        <button className=" "><Share2 size={22} /></button>
      </div>

      {/* Main Content */}
      <main className="ml-16 px-8 py-8">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl overflow-hidden mb-12">
          <div className="flex items-center">
            <img
              src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500&h=500&fit=crop"
              alt="Featured Artist"
              className="w-96 h-96 object-cover"
            />
            <div className="flex-1 px-12">
              <h1 className="text-5xl font-bold mb-2">This Month's</h1>
              <h2 className="text-5xl font-bold text-cyan-400 mb-6">Record Breaking Albums !</h2>
              <p className="text-gray-400 mb-2">
                Dream your moments, Until I Met You, Groove Some Courage, Dark Alley, One More Of A Stranger,
              </p>
              <p className="text-gray-400 mb-2">
                Endless...
              </p>
              <p className="text-gray-400 mb-8">
                Hapes, The Heartbreak Snaps, Walking Promises, Drizzled Gomes and many more...
              </p>
              <div className="flex gap-4">
                <button className="bg-cyan-500 px-8 py-3 rounded-full font-semibold hover:bg-cyan-600 transition">Listen Now</button>
                <button className="bg-cyan-400 px-8 py-3 rounded-full font-semibold hover:bg-cyan-500 transition">Add To Queue</button>
              </div>
            </div>
          </div>
        </div>

        {/* Recently Played */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-cyan-400">Recently Played</h3>
            <button className="text-cyan-400 hover:text-cyan-300 transition">View More</button>
          </div>
          <div className="flex gap-4 overflow-x-auto items-center">
            <button className="text-gray-400 hover:text-white transition flex-shrink-0"><ChevronLeft size={32} /></button>
            {recentlyPlayed.map((item, index) => (
              <div key={index} className="min-w-[160px] bg-slate-800/50 rounded-lg p-3 hover:bg-slate-700/50 transition cursor-pointer">
                <img src={item.image} alt={item.title} className="w-full h-40 object-cover rounded-lg mb-3" />
                <h4 className="font-semibold text-sm mb-1 truncate">{item.title}</h4>
                <p className="text-xs text-gray-400 truncate">{item.artist}</p>
              </div>
            ))}
            <button className="text-gray-400 hover:text-white transition flex-shrink-0"><ChevronRight size={32} /></button>
          </div>
        </div>

        {/* Weekly Top 15 */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-cyan-400 mb-6">Weekly Top 15</h3>
          <div className="grid grid-cols-2 gap-4">
            {weeklyTop.map((track, index) => (
              <div key={index} className="flex items-center gap-4 bg-slate-800/30 rounded-lg p-3 hover:bg-slate-700/50 transition cursor-pointer">
                <span className="text-2xl font-bold text-cyan-400 w-10">{track.rank}</span>
                <img src={track.image} alt={track.title} className="w-12 h-12 rounded object-cover" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm truncate">{track.title}</h4>
                  <p className="text-xs text-gray-400 truncate">{track.artist}</p>
                </div>
                <span className="text-sm text-gray-400">{track.duration}</span>
                <button className="text-gray-400 hover:text-white transition"><MoreHorizontal size={20} /></button>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Artists */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-cyan-400">Featured Artists</h3>
            <button className="text-cyan-400 hover:text-cyan-300 transition">View More</button>
          </div>
          <div className="flex gap-4 overflow-x-auto items-center">
            <button className="text-gray-400 hover:text-white transition flex-shrink-0"><ChevronLeft size={32} /></button>
            {featuredArtists.map((artist, index) => (
              <div key={index} className="min-w-[160px] text-center cursor-pointer hover:opacity-80 transition">
                <img src={artist.image} alt={artist.name} className="w-40 h-40 rounded-full object-cover mb-3 mx-auto" />
                <h4 className="font-semibold text-sm">{artist.name}</h4>
              </div>
            ))}
            <button className="text-gray-400 hover:text-white transition flex-shrink-0"><ChevronRight size={32} /></button>
          </div>
        </div>

        {/* Promotional Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 text-center mb-12">
          <h2 className="text-4xl font-bold mb-2">LISTEN TO UNLIMITED SONGS FOR FREE</h2>
          <p className="text-xl">Upgrade to Pro Version Now !</p>
        </div>

        {/* New Releases */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold">New Releases</h3>
            <button className="text-cyan-400 hover:text-cyan-300 transition">View More</button>
          </div>
          <div className="flex gap-4 overflow-x-auto">
            {newReleases.map((item, index) => (
              <div key={index} className="min-w-[120px] bg-slate-800/30 rounded-lg p-3 hover:bg-slate-700/50 transition cursor-pointer">
                <img src={item.image} alt={item.title} className="w-full h-24 object-cover rounded mb-2" />
                <p className="text-xs font-semibold truncate">{item.title} {item.duration}</p>
                <p className="text-xs text-gray-400 truncate">{item.artist}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Albums */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold">Featured Albums</h3>
            <button className="text-cyan-400 hover:text-cyan-300 transition">View More</button>
          </div>
          <div className="flex gap-4 overflow-x-auto items-center">
            <button className="text-gray-400 hover:text-white transition flex-shrink-0"><ChevronLeft size={32} /></button>
            {albums.map((album, index) => (
              <div key={index} className="min-w-[160px] bg-slate-800/50 rounded-lg overflow-hidden hover:bg-slate-700/50 transition cursor-pointer">
                <img src={album.image} alt={album.title} className="w-full h-40 object-cover" />
                <div className="p-3">
                  <h4 className="font-semibold text-sm mb-1 truncate">{album.title}</h4>
                  <p className="text-xs text-gray-400 truncate">{album.artist}</p>
                </div>
              </div>
            ))}
            <button className="text-gray-400 hover:text-white transition flex-shrink-0"><ChevronRight size={32} /></button>
          </div>
        </div>

        {/* Top Genres */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold">Top Genres</h3>
            <button className="text-cyan-400 hover:text-cyan-300 transition">View More</button>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {genres.map((genre, index) => (
              <div key={index} className="relative rounded-lg overflow-hidden h-48 group cursor-pointer">
                <img src={genre.image} alt={genre.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                  <h4 className="font-bold text-lg">{genre.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-slate-900/50 rounded-3xl p-12 mt-12">
          <div className="flex justify-center mb-8">
            <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center text-2xl font-bold">
              M
            </div>
          </div>
          <h3 className="text-center text-2xl font-bold mb-8">The Mirrorclass</h3>
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Mirrorclass Music Station</h4>
              <p className="text-sm text-gray-400">Listen your favorite music with our enhanced service whether from any kind of device whether mobile or desktop. Mirrorclass Music with its robust and minimal organization cilimates Nobodys use.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Download Our App</h4>
              <p className="text-sm text-gray-400 mb-4">Get Unlock with our App, easy to Listen to your favourite songs till just work.</p>
              <div className="space-y-2">
                <button className="w-full bg-slate-800 px-4 py-2 rounded text-sm flex items-center gap-2 hover:bg-slate-700 transition">
                  <span className="text-left">Get it on<br/><strong>Google Play</strong></span>
                </button>
                <button className="w-full bg-slate-800 px-4 py-2 rounded text-sm flex items-center gap-2 hover:bg-slate-700 transition">
                  <span className="text-left">Download on the<br/><strong>App Store</strong></span>
                </button>
                <button className="w-full bg-slate-800 px-4 py-2 rounded text-sm flex items-center gap-2 hover:bg-slate-700 transition">
                  <span className="text-left">Explore it on<br/><strong>Windows Store</strong></span>
                </button>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Subscribe</h4>
              <p className="text-sm text-gray-400 mb-4">Subscribe to our newsletters and get latest updates and offers.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="flex-1 bg-slate-800 px-4 py-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                <button className="bg-cyan-500 px-6 py-2 rounded font-semibold text-sm hover:bg-cyan-600 transition">Sign Up</button>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact Us</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Call Us :<br/>(+1) 900-555-0136, (+1) 9025-3450</p>
                <p>E-mail Us :<br/>hello@themirrorclass.com</p>
                <p>Work for us :<br/>356 Broadway Drive, London</p>
              </div>
            </div>
          </div>
          <div className="text-center text-sm text-gray-400">
            <p>Follow Us :</p>
          </div>
        </footer>
      </main>

      {/* Music Player */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 px-8 py-4 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=60&h=60&fit=crop"
              alt="Current track"
              className="w-14 h-14 rounded"
            />
            <div>
              <h4 className="font-semibold">{currentTrack.title}</h4>
              <p className="text-sm text-gray-400">{currentTrack.artist}</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 flex-1 max-w-2xl">
            <div className="flex items-center gap-6">
              <button className="hover:text-cyan-400 transition"><SkipBack size={20} /></button>
              <button className="bg-cyan-500 rounded-full p-3 hover:bg-cyan-600 transition">
                <Play size={20} fill="currentColor" />
              </button>
              <button className="hover:text-cyan-400 transition"><SkipForward size={20} /></button>
            </div>
            <div className="w-full flex items-center gap-2">
              <span className="text-xs text-gray-400">2:21</span>
              <div className="flex-1 bg-slate-700 h-1 rounded-full cursor-pointer hover:h-1.5 transition-all">
                <div className="bg-cyan-500 h-1 rounded-full w-1/3 hover:h-1.5 transition-all"></div>
              </div>
              <span className="text-xs text-gray-400">{currentTrack.time}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="hover:text-red-500 transition"><Heart size={20} /></button>
            <button className="hover:text-cyan-400 transition"><Share2 size={20} /></button>
            <button className="hover:text-cyan-400 transition"><Download size={20} /></button>
            <button className="hover:text-cyan-400 transition"><Volume2 size={20} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicStreamingHomepage;
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StartSection from './components/StartSection';
import DailyAlbum from './components/DailyAlbum';
import AnniversaryAlbum from './components/AnniversaryAlbum';
import BetrothalAlbum from './components/BetrothalAlbum';
import CocktailsBarAlbum from './components/CocktailsBarAlbum';
import FineDiningAlbum from './components/FineDiningAlbum';
import WalkingStreetAlbum from './components/WalkingStreetAlbum';
import BirthdayCharismaAlbum from './components/BirthdayCharismaAlbum';
import SummerConceptAlbum from './components/SummerConceptAlbum';
import PoolPartyAlbum from './components/PoolPartyAlbum';
import AoDaiAlbum from './components/AoDaiAlbum';
import KyYeuAlbum from './components/KyYeuAlbum';
import MuaHaAlbum from './components/MuaHaAlbum';

export default function App() {
  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <Navbar />
      <main className="relative">
        <Hero />
        <div className="bg-black relative z-10">
          <StartSection />
          <DailyAlbum />
          <AnniversaryAlbum />
          <BetrothalAlbum />
          <CocktailsBarAlbum />
          <FineDiningAlbum />
          <WalkingStreetAlbum />
          <BirthdayCharismaAlbum />
          <SummerConceptAlbum />
          <PoolPartyAlbum />
          <AoDaiAlbum />
          <KyYeuAlbum />
          <MuaHaAlbum />
        </div>
      </main>
    </div>
  );
}

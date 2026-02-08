import IntroScreen from './sections/IntroScreen';
import Era1 from './sections/Era1';
import Era2 from './sections/Era2';

export default function Home() {
  return (
    <main className="relative">
      {/* Intro Screen (1997 style) */}
      <IntroScreen />

      {/* Era 1: 1997-2000 */}
      <Era1 />

      {/* Era 2: 2003-2007 */}
      <Era2 />

      {/* More eras will be added here */}
    </main>
  );
}

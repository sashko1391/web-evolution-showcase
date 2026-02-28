import IntroScreen from './sections/IntroScreen';
import Era1 from './sections/Era1';
import Era2 from './sections/Era2';
import Era3 from './sections/Era3';
import Era4 from './sections/Era4';
import DisconnectFlash from '@/components/transitions/DisconnectFlash';
import PinchZoom from '@/components/transitions/PinchZoom';
import PortalMatrix from '@/components/transitions/PortalMatrix';

export default function Home() {
  return (
    <main className="relative">
      {/* Intro Screen (1997 style) */}
      <IntroScreen />

      {/* Era 1: 1997-2000 */}
      <Era1 />

      {/* Transition: CRT Disconnect → Flash */}
      <DisconnectFlash />

      {/* Era 2: 2003-2007 */}
      <Era2 />

      {/* Transition: Pinch Zoom → iPhone */}
      <PinchZoom />

      {/* Era 3: 2010-2015 */}
      <Era3 />

      {/* Transition: Matrix → Portal */}
      <PortalMatrix />

      {/* Era 4: 2020-2024 */}
      <Era4 />
    </main>
  );
}

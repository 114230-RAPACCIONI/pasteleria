import Closing from '@/components/Closing';
import Stage from '@/components/Stage';
import StickyOrder from '@/components/StickyOrder';
import { closing, families } from '@/data/products';

export default function App() {
  return (
    <>
      <a className="skip" href={`#${closing.id}`}>
        Ir a pedir
      </a>
      <main>
        <Stage families={families} closing={closing} />
        <Closing data={closing} families={families} />
      </main>
      <StickyOrder hideWhenVisibleId={closing.id} />
    </>
  );
}

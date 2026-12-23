import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'window-seat';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="window-seat">
    <h1 className="sr-only">Window seat</h1>
    <Room />
  </main>,
);

import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'window-seat';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="window-seat">
    <h1 className="sr-only">Window seat: A train ride with no destination. You choose the weather.</h1>
    <nav className="room-nav" aria-label="About this page"><a href="https://github.com/priyanshu-mishra">By Priyanshu Mishra</a><a href="https://github.com/priyanshu-mishra/window-seat">Code</a></nav>
    <Room />
  </main>,
);

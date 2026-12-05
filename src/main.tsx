import { render } from 'preact';
import { App } from './app';
import './styles/deck.css';
import './styles/deck-render.css';
import './styles/app.css';

render(<App />, document.getElementById('app')!);

import { Component } from 'react';
import { flushSync } from 'react-dom';

import './App.scss';
import pokemon_list from "./data/species.json";
import Header from "./components/Header";
import Pokedex from "./components/Pokedex";
import Pokecard from "./components/Pokecard";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      show_card: false,
      card_id: false,
      last_card_id: false,
      search_request: false
    };

    this.last_hash = false;
    this.loaded = false;
    this.mouse_position = { x: 0.5, y: 0.5 };
    this.device_orientation = null;
    this.orientation_base = null;
    this.light_position = { x: 50, y: 50 };

    this.lastCalledTime = Date.now();
    this.fps = [];

    window.addEventListener('mousemove', this.handleMouseMove.bind(this));
    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', this.handleOrientation.bind(this), true);
      // the neutral pose differs per screen orientation: calibrate again after rotating
      window.addEventListener('orientationchange', () => this.orientation_base = null);
    }
    this.setLightSource();
  }

  setLightSource() {
    /*
    if(!this.lastCalledTime) {
      this.lastCalledTime = Date.now();
      this.fps = [];
      return;
   }
   let delta = (Date.now() - this.lastCalledTime)/1000;
   this.lastCalledTime = Date.now();
   this.fps.push(1/delta);
   if (this.fps.length > 120) this.fps.shift();
   console.log("FPS: " + Math.round(Math.min(...this.fps)));
   */

    //this.handleOrientation({ gamma: Math.random() * 100, beta: Math.random() * 100 });
    //console.log(this.device_orientation);

    const variation = 20;
    // both sources are normalized to 0 … 1
    const source = this.device_orientation ?? this.mouse_position;

    ['x', 'y'].forEach(d => {
      let new_position = (50 - (variation * 0.5)) + (source[d] * variation);

      if (Math.abs(this.light_position[d] - new_position) > 0.25) {
        this.light_position[d] = this.light_position[d] + ((new_position - this.light_position[d]) * 0.1);
        const containers = document.getElementsByClassName('shiny-animated');
        for (let container of containers) {
          container.style.setProperty(`--pos${d}`, `${this.light_position[d]}%`);
        }

        const pokecard = document.getElementById('pokecard');
        if (pokecard) pokecard.style.setProperty(`--r${d}`, `${(this.light_position[d] - 50) * 0.1}deg`);
      }
    });

    requestAnimationFrame(this.setLightSource.bind(this));
  }

  handleMouseMove(event) {
    this.mouse_position.x = event.clientX / window.innerWidth;
    this.mouse_position.y = event.clientY / window.innerHeight;
  }

  handleOrientation(event) {
    const { beta, gamma } = event;
    if (beta === null || gamma === null || isNaN(beta) || isNaN(gamma)) return;

    const max_angle = 30;   // tilt from the neutral pose that reaches the edge
    const adapt = 0.01;     // how fast the neutral pose follows the way the device is held
    const clamp = (num, min, max) => Math.min(Math.max(num, min), max);

    // map device axes to screen axes: beta and gamma swap in landscape
    const angle = window.screen.orientation?.angle ?? window.orientation ?? 0;
    const tilt = {
      0:   { x: gamma,  y: beta },
      90:  { x: beta,   y: -gamma },
      180: { x: -gamma, y: -beta },
      270: { x: -beta,  y: gamma },
    }[(angle + 360) % 360] ?? { x: gamma, y: beta };

    // beta rests around 30–60° while holding a phone, not at 0°: measure tilt relative to a
    // slowly following neutral pose, otherwise the vertical axis sticks at its limit
    const base = this.orientation_base;
    if (!base || Math.abs(tilt.x - base.x) > 90 || Math.abs(tilt.y - base.y) > 90) {
      this.orientation_base = { ...tilt };
    } else {
      ['x', 'y'].forEach(d => base[d] += (tilt[d] - base[d]) * adapt);
    }

    this.device_orientation = {};
    ['x', 'y'].forEach(d => {
      const delta = clamp(tilt[d] - this.orientation_base[d], -max_angle, max_angle);
      this.device_orientation[d] = (delta + max_angle) / (max_angle * 2);
    });
  }

  async componentDidMount() {
    this.navigateHash(); // navigate to folder or page if hash is set

    if (!this.loaded) {
      window.addEventListener('hashchange', this.navigateHash.bind(this), false);
    }
    this.loaded = true;
  }

  navigateHash() {
    if (window.location.hash === this.last_hash) return; // do not fire twice
    this.last_hash = window.location.hash;

    let requested_slug = window.location.hash.substring(1);
    let requested_id = this.getIdBySlug(requested_slug);

    const previous_id = this.state.card_id;
    const update = () => this.setState({
      show_card: true,
      card_id: requested_id,
      last_card_id: previous_id
    });

    // animate only opening and closing a card, not switching between cards
    if (!previous_id === !requested_id || !document.startViewTransition) return update();

    // the mini card shares its transition name with #pokecard, so the browser morphs one into the other
    const setItemTransitionName = (name) => {
      const item = document.querySelector(`.pokemon_list_item[data-id="${requested_id || previous_id}"]`);
      if (item) item.style.viewTransitionName = name;
    };

    if (requested_id) setItemTransitionName('pokecard');

    const transition = document.startViewTransition(() => {
      flushSync(update);
      // the name must be unique: hand it over to whichever element is visible now
      setItemTransitionName(requested_id ? '' : 'pokecard');
    });
    transition.finished.finally(() => setItemTransitionName(''));
  }

  componentDidUpdate(prev_props, prev_state) {
    // hand the focus back to the mini card of the closed pokemon (also scrolls it into view)
    if (prev_state.card_id && !this.state.card_id) {
      document.querySelector(`.pokemon_list_item[data-id="${prev_state.card_id}"]`)?.focus();
    }
  }

  reset() {
    window.history.replaceState(null, null, ' '); // reset hash in url

    this.setState((state, props) => {
      return { 
        show_card: false
      };
    });

    this.navigateHash();
  }

  getIdBySlug(slug) {
    let species = pokemon_list.filter(pokemon => pokemon.slug === slug);

    return species.length ? species[0].id : false;
  }

  showSearch(request) {
    this.setState((state, props) => {
      return { 
        search_request: request
      };
    });
  }

  showStarred(request) {
    this.setState((state, props) => {
      return { 
        show_starred: request
      };
    });
  }

  render() {
    let { show_card, card_id, last_card_id, search_request, show_starred } = this.state;

    return (
      <div className="app" key={this.props.id}>

        <Header set_search={this.showSearch.bind(this)} set_starred={this.showStarred.bind(this)} inert={!!card_id} />
        {card_id ? <Pokecard key="pokecard" id={card_id} last_id={last_card_id} display={show_card} close={this.reset.bind(this)} /> : ''}
        <Pokedex search_request={search_request} show_starred={show_starred} inert={!!card_id} />
      </div>
    );
  }
}

export default App;
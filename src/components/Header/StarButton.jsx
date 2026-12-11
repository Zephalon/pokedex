import { Component } from 'react';
import Icon from '../../svg/star.svg?react';
import buttonProps from '../../classes/buttonProps';

class StarButton extends Component {
  constructor(props) {
    super(props);
    this.state = {
        active: false,
    };
  }

  toggleStarred() {
    this.setState((state, props) => {
      return {
        active: !state.active
      };
    }, () => {this.props.set_starred(this.state.active)});
  }

  render() {
    let { active } = this.state;

    return (
        <div className={'star option ' + (active ? 'active' : 'inactive')} {...buttonProps(this.toggleStarred.bind(this), 'Nur Favoriten anzeigen', { 'aria-pressed': active })}>
            <Icon />
        </div>
    );
  }
}

export default StarButton;
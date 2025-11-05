import React, { PureComponent } from "react";

export class HomeCard extends PureComponent {
  render() {
    return (
      <div className="homecard">
        <div className="welcome">Welcome To</div>
        <div className="row-title">
          <div className="home-title1">Peng Koi</div>
          <div className="home-title2">Sek Original</div>
        </div>
        <div className="tagline">🔥Let’s burn it from the heart🔥</div>
      </div>
    );
  }
}

export default HomeCard;

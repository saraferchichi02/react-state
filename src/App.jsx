import React from 'react';
import './App.css'; // Assuming standard Create React App structure

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: 'John Doe',
        bio: 'A passionate web developer from Tunis building innovative React applications.',
        imgSrc: 'https://as2.ftcdn.net/jpg/03/26/98/51/1000_F_326985142_1aaKcEjMQW6ULp6oI9MYuv8lN9f8sFmj.webp',
        profession: 'Frontend Developer'
      },
      show: false,
      mountedTime: 0
    };
    this.intervalId = null;
  }

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState(prevState => ({
        mountedTime: prevState.mountedTime + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  toggleShow = () => {
    this.setState(prevState => ({
      show: !prevState.show
    }));
  };

  render() {
    const { person, show, mountedTime } = this.state;
    return (
      <div className="App">
        <header className="App-header">
          <h1>Person Profile App</h1>
          <p>Time since mounted: {mountedTime} seconds [web:13][web:16][web:22]</p>
          <button onClick={this.toggleShow}>
            {show ? 'Hide Profile' : 'Show Profile'}
          </button>
          {show && (
            <div className="profile">
              <img src={person.imgSrc} alt={person.fullName} style={{ width: '200px', borderRadius: '50%' }} />
              <h2>{person.fullName} [web:15]</h2>
              <p>{person.bio}</p>
              <h3>{person.profession}</h3>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;

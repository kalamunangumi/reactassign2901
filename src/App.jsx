import './App.css'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeDisplay from './pages/Home';

const navbarLinks = {
  Home:  <a href='home.html'>Home</a>,
  About: <a href='about.html'>About</a>,
  Contact: <a href='contact.html'>Contact</a>,
};

const footerLinks = {
  FooterMessage: "@copyright"
}

const learners = [
  {
  ID: 1,
  Name: "William",
  Course: "Marketing",
  },
  {
  ID: 2,
  Name: "Mugambi",
  Course: "Software development",
  },
  {
  ID: 3,
  Name: "Njati",
  Course: "Eating",
  },
  {
  ID: 4,
  Name: "Mutunga",
  Course: "Sleeping",
  }
]

function App() {

  return (
    <>
    <div>
      <Navbar Home={navbarLinks.Home} About={navbarLinks.About} Contact={navbarLinks.Contact}/>
      <HomeDisplay learners = {learners}/>
      <Footer Message={footerLinks.FooterMessage} />
    </div>
    </>

  )
}

export default App
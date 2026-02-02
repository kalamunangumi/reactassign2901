import './App.css'
import HomeDisplay from './pages/Home';
import Navbar from './components/Navbar'
import Footer from './components/Footer';

const navbarLinks = {
  Home:  <a href='home.html'>Home</a>,
  About: <a href='about.html'>About</a>,
  Contact: <a href='contact.html'>Contact</a>,
};

const footerMessage = {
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
      <HomeDisplay learners = {learners} footerMessage={footerMessage.FooterMessage} navbarLinks = {navbarLinks}/>
    </div>
    </>

  )
}

export default App
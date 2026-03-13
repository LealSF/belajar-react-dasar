import parser from 'html-react-parser' 
import Tutors from '../componets/Tutors'
import Patners from '../componets/Patners'
import Navbar from "../componets/Navbar"
import Contact from '../componets/Contact'
import Footer from '../componets/Footer'
import { homeSection } from "../data/HomeSection"
import { courseSection } from '../data/CourseSection'
import { tutorsSection, tutorsList } from '../data/TutorsSection'
import { patnersSection, patnersList } from '../data/PatnersSection'
import { contactSection } from '../data/ContactSection'

import '../styles/Home.css'

function Home() {
  return (
    <>
        <Navbar />
        <div className="wrapper">
            {/* Home */}
            <section id="home">
                <img src={homeSection.image} />
                <div className="kolom">
                    { parser(homeSection.content) }
                </div>
            </section>
            {/* Online Course */}
            <section id="courses">
                <div className="kolom">
                    { parser(courseSection.content) }
                </div>
                <img src={ parser(courseSection.image) }/>
            </section>
            {/* Tutor */}
            <section id="tutors">
                <div className="tengah">
                    <div className="kolom">
                        { parser(tutorsSection.content) }
                    </div>
                </div>
                <Tutors tutorsList= {tutorsList}/>
            </section>
            {/* Patner */}
            <section id="partners">
                <div className="tengah">
                    <div className="kolom">
                        { parser(patnersSection.content) }
                    </div>
                </div>
                <Patners patnersList= {patnersList}/>
            </section>
        </div>
        {/* Contact */}
        <Contact contactSection= {contactSection}/>
        <Footer />
    </>
  )
}

export default Home


import '../styles/Contact.css'
import parser from 'html-react-parser'

function Contact({contactSection}) {
  return (
    <div id="contact">
        <div className="wrapper">
            <div className="footer">
                {
                    contactSection.map((item, index) => {
                        return (
                            <div className="footer-section" key={index}>
                                {parser(item.content )}
                            </div>
                        )
                        
                    })
                }
            </div>
        </div>
    </div>
  )
}

export default Contact

import '../styles/Tutors.css'

function Tutors({ tutorsList }) {
  return (
    <>
        <div className="tutor-list">
            {
                tutorsList.map((item, index) => {
                    return (
                        <div className="kartu-tutor" key={index}>
                            <img src={item.image}/>
                            <p>{item.name}</p>
                        </div>
                    )
                })
            }
        </div>
    </>
  )
}

export default Tutors

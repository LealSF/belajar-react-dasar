import '../styles/Patners.css'

function Patners({patnersList}) {
  return (
    <>
        <div className="partner-list">
            {
                patnersList.map((item, index) => {
                    return (
                        <div className="kartu-partner" key={index}>
                            <img src={item.image}/>
                        </div>
                    )
                })
            }
        </div>
    </>
  )
}

export default Patners

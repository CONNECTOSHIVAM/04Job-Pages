import React from 'react'
import { Bookmark, ArrowRight } from 'lucide-react'

const Card = (props) => {
    return (
        <div className="card">
            <div className="top">
                <div className="thead">
                    <p>{props.rates}</p>
                    <Bookmark size={18} />
                </div>
                <div className="tmid">
                    <h2>{props.role}</h2>
                </div>
                <div className="tlow">
                    <ArrowRight size={19} />
                </div>
            </div>
            <div className="footer">
                <img src={props.logo} alt="" />
                <p>{props.title}</p>
                <button>View</button>
            </div>
        </div>
    )
}

export default Card

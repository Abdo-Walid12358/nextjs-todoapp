import "./card.css";

export function Card({children, bgColor}){
    return (
        <div style={{background: bgColor}} className="card">
            {children}
        </div>
    )
}
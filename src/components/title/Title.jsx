import './Title.css'

function Title({ text, greenText }) {
    return (
        <h1 className="title">{text} <span className="title title_green">{greenText}</span></h1>
    );
}
export default Title;
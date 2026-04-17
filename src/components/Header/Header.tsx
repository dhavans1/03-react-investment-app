import invCalcLogo from "../../assets/investment-calculator-logo.png";

export default function Header() {
    return (
        <section id="header">
            <img
                src={invCalcLogo}
                width="170"
                height="179"
                alt="Investment Calculator image"
            />
            <h1>Investment Calculator</h1>
        </section>
    );
}
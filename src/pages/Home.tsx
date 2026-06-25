
import Navbar from '../components/Navbar';

export default function Home() {
    return (
        <>
            <Navbar />
            <section className="hero">
                <h1>Medi-Care Pharmacy</h1>

                <p>
                    Your trusted source for genuine medicines, prescriptions, and health care in Lagos.
                </p>

                <div className="hero-buttons">
                    <a href="tel:+234XXXXXXXXXX" className="btn primary">
                        Call Now
                    </a>

                    <a href="https://wa.me/234XXXXXXXXXX" className="btn secondary">
                        WhatsApp
                    </a>
                </div>
            </section>
        </>
    )
}
import { Link } from "react-router-dom";

const Hero = () => {
    return (
        <section className="bg-white py-5 border-bottom">
            <div className="container py-5">
                <div className="row align-items-center">
                    <div className="col-lg-6 text-center text-lg-start">
                        <h1 className="display-4 fw-bold text-primary mb-3">
                            Smart Healthcare <br /> Management
                        </h1>
                        <p className="lead text-muted mb-4">
                            A streamlined solution for managing patients, real-time appointments,
                            and digital prescriptions with clinical precision.
                        </p>
                        <div className="d-grid gap-2 d-md-flex justify-content-md-start">
                            <Link to="/register" className="btn btn-primary btn-lg px-4 me-md-2">
                                Get Started
                            </Link>
                            <Link to="/login" className="btn btn-outline-secondary btn-lg px-4">
                                Login
                            </Link>
                        </div>
                    </div>
                    <div className="col-lg-6 d-none d-lg-block text-center">
                        {/* Aap yahan koi medical illustration image dal sakte hain */}
                        <img
                            src="https://img.freepik.com/free-vector/doctors-concept-illustration_114360-1515.jpg"
                            alt="Medical Illustration"
                            className="img-fluid rounded"
                            style={{ maxHeight: '400px' }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
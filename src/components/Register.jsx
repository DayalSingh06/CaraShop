import "../styles/Register.css"; // Don't forget to create this file

export default function Register() {
    return (
        <div className="register-page">
            <div className="register-box">
                <h2 className="register-heading text-center mb-4">Register</h2>
                <form>
                    <div className="mb-3">
                        <label>Full Name</label>
                        <input type="text" className="form-control" placeholder="Dayal Singh" />
                    </div>
                    <div className="mb-3">
                        <label>Email</label>
                        <input type="email" className="form-control" placeholder="dayal@gmail.com" />
                    </div>
                    <div className="mb-3">
                        <label>Mobile Number</label>
                        <input type="tel" className="form-control" placeholder="8949707953" />
                    </div>
                    <div className="mb-3">
                        <label>Password</label>
                        <input type="password" className="form-control" placeholder="******" />
                    </div>
                    <button type="submit" className="btn btn-success w-100">Register</button>
                </form>
            </div>
        </div>
    );
}

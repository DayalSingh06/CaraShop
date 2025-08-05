import "../styles/Login.css";

export default function Login() {
    return (
        <div className="login-page">
            <div className="login-box">
                <h2 className="login-heading text-center mb-4">Login</h2>
                <form>
                    <div className="mb-3">
                        <label>Email</label>
                        <input type="email" className="form-control" placeholder="@gmail.com" />
                    </div>
                    <div className="mb-3">
                        <label>Password</label>
                        <input type="password" className="form-control" placeholder="******" />
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Login</button>
                </form>
            </div>
        </div>
    );
}

import { Link } from "react-router";
import { Heart } from "lucide-react";
import Container from "../common/Container";
import { navMenu, helpMenu } from "../../data/navigation";
import logo from "../../assets/logo.svg";
import { useEffect, useState } from "react";
const Footer = () => {
  // Newsletter Form Validation
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Form Validation Functionality

  const handleForm = (e) => {
    e.preventDefault();

    // Clear Message
    setError("");
    setSuccess("");

    // Empty Email Validation
    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    const emailInput = e.currentTarget.elements.email;

    // Invalid email validation
    if (emailInput.validity.typeMismatch) {
      setError("Enter the valid email address");
      return;
    }

    // Success Email
    setSuccess("Email validated successfully!");

    // Reset State
    setEmail("");
  };

  // Add for the message gone in 2 sec
  useEffect(() => {
    if (!error && !success) return;

    const timer = setTimeout(() => {
      setError("");
      setSuccess("");
    }, 2000);
    return () => clearTimeout(timer);
  }, [error, success]);

  return (
    <footer className="border-t border-border bg-white">
      <Container>
        <div className="grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 lg:grid-cols-12 lg:py-14">
          <div className="lg:col-span-4">
            <Link className="flex items-center gap-2" to="/">
              <img src={logo} alt="Footer Logo" />
              <h2 className="text-3xl font-bold">Furniro</h2>
            </Link>

            <address className="mt-6 max-w-72 text-base not-italic text-muted lg:mt-14">
              400 University Drive Suite 200 Coral Gables, FL 33134 USA
            </address>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-6 font-medium text-muted lg:mb-14">Links</h3>

            <ul className="flex flex-col gap-5 lg:gap-10">
              {navMenu.map((nav) => {
                return (
                  <Link
                    className="font-medium transition-colors hover:text-primary"
                    to={nav.link}
                    key={nav.name}
                  >
                    {nav.name}
                  </Link>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-6 font-medium text-muted lg:mb-14">Help</h3>

            <ul className="flex flex-col gap-5 lg:gap-10">
              {helpMenu.map((nav) => {
                return (
                  <Link
                    className="font-medium transition-colors hover:text-primary"
                    to={nav.link}
                    key={nav.name}
                  >
                    {nav.name}
                  </Link>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="mb-6 font-medium text-muted lg:mb-14">Newsletter</h3>

            <form
              className="flex items-end gap-3"
              onSubmit={handleForm}
              noValidate
            >
              <input
                type="email"
                name="email"
                aria-label="Email address"
                placeholder="Enter Your Email Address"
                className="min-w-0 flex-1 border-b border-dark py-2 text-sm text-dark placeholder:text-muted focus:border-primary focus:outline-none"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <button
                type="submit"
                className="border-b border-dark py-2 text-sm font-medium text-dark uppercase transition-colors hover:border-primary hover:text-primary"
              >
                Subscribe
              </button>
            </form>
            <div className="message-box mt-2 flex flex-col gap-2">
              {error && <p className="text-sale">{error}</p>}
              {success && <p className="text-success">{success}</p>}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

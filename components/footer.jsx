export function Footer() {
    return (
        <footer className="bg-warm-brown text-stone">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="py-12 sm:py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* Company Info */}
                    <div>
                        <h4 className="text-secondary mb-4">Mudgal Heritage Conservation Pvt. Ltd.</h4>
                        <p className="text-sm text-stone-dark leading-relaxed">
                            Dedicated to preserving India&apos;s rich architectural heritage through expert restoration,
                            conservation, and structural repair of historic monuments, forts, and cultural landmarks.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-secondary mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#vision" className="nav-link text-stone-dark hover:text-secondary transition-colors">Vision &amp; Mission</a></li>
                            <li><a href="#services" className="nav-link text-stone-dark hover:text-secondary transition-colors">Core Services</a></li>
                            <li><a href="#projects" className="nav-link text-stone-dark hover:text-secondary transition-colors">Past Projects</a></li>
                            <li><a href="#experience" className="nav-link text-stone-dark hover:text-secondary transition-colors">Experience</a></li>
                            <li><a href="#contact" className="nav-link text-stone-dark hover:text-secondary transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Contact Summary */}
                    <div>
                        <h4 className="text-secondary mb-4">Get In Touch</h4>
                        <div className="space-y-3 text-sm text-stone-dark">
                            <p>123 Heritage Lane, Old City</p>
                            <p>Hyderabad, Telangana 500002</p>
                            <p>Phone: +91 98765 43210</p>
                            <p>Email: info@mudgalheritage.com</p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="py-6 border-t border-warm-brown-light text-center">
                    <p className="text-xs text-stone-dark">
                        &copy; {new Date().getFullYear()} Mudgal Heritage Conservation Pvt. Ltd. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

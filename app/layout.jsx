import '../styles/globals.css';
import { Footer } from '../components/footer';
import { Header } from '../components/header';

export const metadata = {
    title: {
        template: '%s | Mudgal Heritage Conservation',
        default: 'Mudgal Heritage Conservation Pvt Ltd'
    },
    description:
        'Specialized in restoring, conserving, and structural repair of heritage sites, forts, and historic monuments across India.'
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased text-warm-brown bg-cream">
                <Header />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}

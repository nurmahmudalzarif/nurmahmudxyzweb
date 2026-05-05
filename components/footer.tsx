import Link from "next/link";
import { Code2, Github, Linkedin, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa"; // react-icons library used for WhatsApp icon

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Code2 className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Nur Mahmud Al Zarif</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Building the future of decentralization through innovative smart contract development.
            </p>
          </div>
          
          <div>
            <h3 className="font-medium text-sm mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-sm mb-4">Technologies</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-muted-foreground">Solidity</li>
              <li className="text-muted-foreground">Rust</li>
              <li className="text-muted-foreground">Next.js</li>
              <li className="text-muted-foreground">React</li>
              <li className="text-muted-foreground">Web3.js / Ethers.js</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-sm mb-4">Connect</h3>
            <div className="flex space-x-4">
              <Link href="https://github.com/nurmahmudalzarif/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link href="https://www.linkedin.com/in/nurmahmud" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link href="https://wa.me/8801401497707?text=Hello%2C%20I%20am%20interested%20in%20your%20smart%20contract%20development%20services." target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <FaWhatsapp className="h-5 w-5" />
                <span className="sr-only">WhatsApp</span>
              </Link>
              <Link href="mailto:nurmahmudalzarif@gmail.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Link>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Nur Mahmud Al Zarif. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
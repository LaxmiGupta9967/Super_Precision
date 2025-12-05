
import React from 'react';

const Footer: React.FC = () => {
  const handleFooterNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-steel-blue text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <img 
              src="https://i.postimg.cc/PxWvw7T2/Whats-App-Image-2025-12-04-at-10-23-57-AM-removebg-preview.png" 
              alt="Super Precision" 
              className="h-17 w-auto mb-4 " 
            />
            <p className="text-silver-gray">Engineering the Future, One Micron at a Time.</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" onClick={(e) => handleFooterNavClick(e, '#about')} className="text-silver-gray hover:text-white transition-colors cursor-pointer">About Us</a></li>
              <li><a href="#industries" onClick={(e) => handleFooterNavClick(e, '#industries')} className="text-silver-gray hover:text-white transition-colors cursor-pointer">Industries</a></li>
              <li><a href="#capabilities" onClick={(e) => handleFooterNavClick(e, '#capabilities')} className="text-silver-gray hover:text-white transition-colors cursor-pointer">Capabilities</a></li>
              <li><a href="#sustainability" onClick={(e) => handleFooterNavClick(e, '#sustainability')} className="text-silver-gray hover:text-white transition-colors cursor-pointer">Sustainability</a></li>
              <li><a href="#contact" onClick={(e) => handleFooterNavClick(e, '#contact')} className="text-silver-gray hover:text-white transition-colors cursor-pointer">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Industries</h4>
            <ul className="space-y-2">
              <li><a href="#automobile" onClick={(e) => handleFooterNavClick(e, '#automobile')} className="text-silver-gray hover:text-white transition-colors cursor-pointer">Automobile</a></li>
              <li><a href="#electronics" onClick={(e) => handleFooterNavClick(e, '#electronics')} className="text-silver-gray hover:text-white transition-colors cursor-pointer">Electronics</a></li>
              <li><a href="#aerospace" onClick={(e) => handleFooterNavClick(e, '#aerospace')} className="text-silver-gray hover:text-white transition-colors cursor-pointer">Aerospace</a></li>
              <li><a href="#medical" onClick={(e) => handleFooterNavClick(e, '#medical')} className="text-silver-gray hover:text-white transition-colors cursor-pointer">Medical</a></li>
            </ul>
          </div>
           <div>
            <h4 className="font-bold text-lg mb-4">Our Certifications</h4>
            <div className="flex space-x-4">
               <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center" title="ISO 9001">
                  <span className="font-bold text-xs">ISO</span>
               </div>
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center" title="AS9100">
                  <span className="font-bold text-xs">AS</span>
               </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-600 pt-8 text-center text-silver-gray">
          <p>&copy; {new Date().getFullYear()} Super Precision. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

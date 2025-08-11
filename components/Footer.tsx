import { contactInfo } from '@/data/pricing';

const Footer = () => {
  return (
    <footer className="bg-poison-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="flex flex-col items-center mb-6">
            <img 
              src="/Poison Hands Boxing Academy Logo 2.png" 
              alt="Poison Hands Boxing Academy Logo" 
              className="h-16 w-auto mb-3 brightness-0 invert"
            />
            <div className="font-bebas text-2xl font-bold tracking-tight">
              <span className="text-white">POISON</span>
              <span className="text-poison-red ml-2">HANDS</span>
            </div>
          </div>
          
          <div className="mb-6">
            <a 
              href={`tel:${contactInfo.phone}`}
              className="font-bebas text-2xl text-poison-gold hover:text-white transition-colors"
            >
              {contactInfo.phone}
            </a>
          </div>

          <div className="mb-8">
            <p className="text-gray-400">
              © {new Date().getFullYear()} {contactInfo.businessName}. Florida.
            </p>
          </div>

          {/* Payment Icons */}
          <div className="flex justify-center items-center gap-6 text-gray-500">
            <span className="text-sm">Payment Methods:</span>
            <div className="flex gap-4">
              <div className="bg-gray-700 px-3 py-1 rounded text-xs">Cash App</div>
              <div className="bg-gray-700 px-3 py-1 rounded text-xs opacity-50">Visa (Soon)</div>
              <div className="bg-gray-700 px-3 py-1 rounded text-xs opacity-50">Mastercard (Soon)</div>
              <div className="bg-gray-700 px-3 py-1 rounded text-xs opacity-50">Debit (Soon)</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import { useState } from 'react';
import { ChevronRight, Loader2, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const endpoint = import.meta.env.VITE_MAILERLITE_ENDPOINT || 'https://assets.mailerlite.com/jsonp/2137941/forms/180250623883609713/subscribe';
    
    if (!endpoint) {
      setStatus('error');
      setErrorMessage('Mailing list is not configured yet.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      // MailerLite embedded forms usually accept a standard form POST.
      // We use no-cors because MailerLite's endpoint doesn't return CORS headers for this route,
      // but it still processes the subscription.
      const formData = new FormData();
      formData.append('fields[email]', email);
      formData.append('ml-submit', '1');
      formData.append('anticsrf', 'true');

      await fetch(endpoint, {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
      });

      // Since no-cors hides the response status, we assume success if the fetch doesn't throw a network error.
      setStatus('success');
      setEmail('');
    } catch (error) {
      console.error('Subscription error:', error);
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again.');
    }
  };
  return (
    <footer className="relative bg-[#0a0a0a] pt-24 pb-12 overflow-hidden">
      {/* Red brush stroke effect at the bottom */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-brand-red/20 to-transparent pointer-events-none"></div>
      <div 
        className="absolute bottom-0 left-0 w-full h-32 opacity-30 pointer-events-none"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100%25\' height=\'100%25\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.5\'/%3E%3C/svg%3E")',
          mixBlendMode: 'overlay'
        }}
      ></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Mailing List */}
        <div className="text-center mb-24 max-w-2xl mx-auto">
          <h3 className="text-2xl font-serif mb-8">Join our Mailing List</h3>
          
          {status === 'success' ? (
            <div className="mb-6 py-4 flex flex-col items-center justify-center text-brand-red animate-in fade-in duration-500">
              <CheckCircle2 size={32} className="mb-2" />
              <p className="text-lg">Thank you for subscribing!</p>
            </div>
          ) : (
            <form className="relative mb-6" onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Subscribe"
                className="w-full bg-transparent border-b border-white/30 py-4 px-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-brand-red transition-colors disabled:opacity-50"
                required
                disabled={status === 'loading'}
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors disabled:opacity-50"
              >
                {status === 'loading' ? <Loader2 size={24} className="animate-spin" /> : <ChevronRight size={24} />}
              </button>
            </form>
          )}
          
          {status === 'error' && (
            <p className="text-red-500 text-sm mb-4">{errorMessage}</p>
          )}

          <p className="text-[10px] text-gray-500 leading-relaxed">
            By signing up, you agree to the <a href="#" className="underline hover:text-gray-300">Terms of Use</a>, and that LaLaLand may send you marketing emails and understand that we may use your information in accordance with our <a href="#" className="underline hover:text-gray-300">Privacy Policy</a>.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-sm text-gray-400 mb-16">
          <div>
            <h4 className="text-white uppercase tracking-widest mb-4 text-xs">Hours of Operation</h4>
            <div className="space-y-2">
              <p className="text-white">Restaurant</p>
              <p>Closed Mondays</p>
              <p>Tuesday, Wednesday, Thursday & Sunday 5PM-10PM</p>
              <p>Friday - Saturday 5PM-11PM</p>
              <p className="mt-4">Endless Sunday Brunch: Every Sunday 10:30am-2:30pm</p>
            </div>
          </div>

          <div>
            <h4 className="text-white uppercase tracking-widest mb-4 text-xs">Location</h4>
            <div className="space-y-2">
              <p>4830 N Broadway</p>
              <p>Chicago, IL 60654</p>
              <a href="#" className="text-brand-red hover:underline block mt-2">Get Directions</a>
              <div className="mt-4 space-y-1">
                <p>Nightclub: <a href="tel:2248880387" className="hover:text-white">224.888.0387</a></p>
                <p>Restaurant: <a href="tel:2248880388" className="hover:text-white">224.888.0388</a></p>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-4">
            <a href="#" className="border border-white/30 text-center py-3 hover:bg-white hover:text-black transition-colors text-white uppercase tracking-widest text-xs">
              Careers
            </a>
            <a href="#" className="border border-white/30 text-center py-3 hover:bg-white hover:text-black transition-colors text-white uppercase tracking-widest text-xs">
              Press Inquiries
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-gray-600 border-t border-white/10 pt-8">
          <p>© {new Date().getFullYear()} LaLaLand Hospitality. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

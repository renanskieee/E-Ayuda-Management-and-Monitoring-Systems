import { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, ChevronDown } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import imgEAyudaLogo from "figma:asset/5987c27ae3de3d633f255947c8a95e527c755fee.png";

interface LoginPageProps {
  onLogin: (officeLevel: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [officeLevel, setOfficeLevel] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const officeLevels = [
    'Barangay Staff ( Registration & Validation )',
    'LGU-MSWDO Staff (Management and Approval)',
    'MSWDO (Disbursement & Monitoring)'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password || !officeLevel) {
      toast.error('Missing information', {
        description: 'Please fill in all required fields',
      });
      return;
    }

    // Simulate login
    toast.success('Login successful!', {
      description: `Welcome to ${officeLevel}`,
    });

    setTimeout(() => {
      onLogin(officeLevel);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Blue Section */}
      <div className="w-[924px] bg-[#1e3c72] flex flex-col items-center justify-between py-16 px-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-white text-[48px] leading-[65px] mb-8" style={{ fontFamily: 'Poppins' }}>
            E-Ayuda Management<br />
            <span className="ml-32">System</span>
          </h1>
          <p className="text-white text-[24px] leading-[65px] text-center max-w-[782px]" style={{ fontFamily: 'Poppins' }}>
            San Pascual LGU | Ensuring Fair, Transparent, and<br />
            Efficient Social Assistance Disbursement.
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-[343px] h-[327px] rounded-full overflow-hidden border border-black"
        >
          <img 
            src={imgEAyudaLogo} 
            alt="E-Ayuda Logo" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-white text-[15px] leading-[65px] text-center max-w-[778px]"
          style={{ fontFamily: 'Poppins' }}
        >
          Access is restricted to authorized Barangay, MSWDO, and Provincial staff members only.
        </motion.p>
      </div>

      {/* Right Side - White Section */}
      <div className="flex-1 bg-white flex items-center justify-center px-16">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-[708px]"
        >
          <h2 className="text-[#1e3c72] text-[35px] leading-[65px] mb-2" style={{ fontFamily: 'Poppins' }}>
            Secure System Access
          </h2>
          <p className="text-[#374151] text-[22px] leading-[65px] mb-8" style={{ fontFamily: 'Poppins' }}>
            Please log in using your official credentials.
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Username Field */}
            <div>
              <label className="block text-[#374151] text-[20px] leading-[65px] mb-2" style={{ fontFamily: 'Poppins' }}>
                Username / Employee ID
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g., MSWDO.Juan.DelaCruz"
                className="w-full h-[50px] px-4 border border-[#d1d5db] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-[16px]"
                style={{ fontFamily: 'Open Sans' }}
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-[#374151] text-[20px] leading-[65px] mb-2" style={{ fontFamily: 'Poppins' }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your confidential password"
                  className="w-full h-[50px] px-4 pr-12 border border-[#d1d5db] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-[16px]"
                  style={{ fontFamily: 'Open Sans' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280]"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Office Level Dropdown */}
            <div>
              <label className="block text-[#374151] text-[20px] leading-[65px] mb-2" style={{ fontFamily: 'Poppins' }}>
                Your Office Level
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="w-full h-[50px] px-4 pr-12 border border-[#d1d5db] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-[16px] text-left bg-white"
                  style={{ fontFamily: 'Open Sans' }}
                >
                  {officeLevel || 'Select your office access'}
                </button>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black pointer-events-none" />
                
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute z-10 w-full mt-1 bg-white border border-[#d1d5db] rounded-lg shadow-lg overflow-hidden"
                  >
                    {officeLevels.map((level, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => {
                          setOfficeLevel(level);
                          setShowDropdown(false);
                        }}
                        className="w-full px-4 py-3 text-left text-[16px] hover:bg-gray-50 transition-colors border-b border-[#d1d5db] last:border-b-0"
                        style={{ fontFamily: 'Open Sans' }}
                      >
                        {level}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              className="w-full h-[60px] bg-[#1e3c72] text-white rounded-lg text-[18px] hover:bg-[#152d5a] transition-colors"
              style={{ fontFamily: 'Open Sans' }}
            >
              Proceed to Dashboard
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
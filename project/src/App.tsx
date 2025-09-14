import React, { useState, useEffect } from 'react';
import { Car, Phone, User, Clock, Gift, Users, Bell, Calendar, ArrowRight, Star, Share2, MapPin, Camera } from 'lucide-react';

interface User {
  id: string;
  phone: string;
  name: string;
  loyaltyPoints: number;
  referralCode: string;
}

interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  services: Service[];
}

interface Service {
  id: string;
  type: string;
  status: 'pending' | 'in-queue' | 'washing' | 'coating' | 'quality-check' | 'ready' | 'completed';
  date: string;
  price: number;
  photos?: string[];
}

interface Appointment {
  id: string;
  vehicleId: string;
  serviceType: string;
  date: string;
  time: string;
  status: string;
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'login' | 'otp' | 'dashboard' | 'book' | 'track' | 'garage' | 'loyalty' | 'refer' | 'admin'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [currentService, setCurrentService] = useState<Service | null>(null);

  // Mock data for demo
  useEffect(() => {
    if (user) {
      setVehicles([
        {
          id: '1',
          make: 'BMW',
          model: 'X5',
          year: 2022,
          licensePlate: 'ABC-123',
          services: [
            {
              id: '1',
              type: 'Ceramic Coating Premium',
              status: 'coating',
              date: '2025-01-15',
              price: 2500,
              photos: []
            }
          ]
        }
      ]);
      setCurrentService({
        id: '1',
        type: 'Ceramic Coating Premium',
        status: 'coating',
        date: '2025-01-15',
        price: 2500
      });
    }
  }, [user]);

  const handleLogin = () => {
    if (phoneNumber.length >= 10) {
      setCurrentView('otp');
    }
  };

  const handleOTPVerification = () => {
    if (otpCode.length === 6) {
      setUser({
        id: '1',
        phone: phoneNumber,
        name: 'John Doe',
        loyaltyPoints: 1250,
        referralCode: 'MYDRV2025'
      });
      setCurrentView('dashboard');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500';
      case 'in-queue': return 'bg-orange-500';
      case 'washing': return 'bg-blue-500';
      case 'coating': return 'bg-purple-500';
      case 'quality-check': return 'bg-indigo-500';
      case 'ready': return 'bg-green-500';
      case 'completed': return 'bg-gray-500';
      default: return 'bg-gray-400';
    }
  };

  const getProgressPercentage = (status: string) => {
    switch (status) {
      case 'pending': return 10;
      case 'in-queue': return 25;
      case 'washing': return 40;
      case 'coating': return 70;
      case 'quality-check': return 85;
      case 'ready': return 95;
      case 'completed': return 100;
      default: return 0;
    }
  };

  if (currentView === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Car className="h-12 w-12 text-cyan-400 mr-2" />
              <h1 className="text-4xl font-bold text-white">myDRV</h1>
            </div>
            <p className="text-gray-400">Premium Ceramic Coating Studio</p>
          </div>
          
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <h2 className="text-2xl font-semibold text-white mb-6 text-center">Welcome Back</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className="w-full pl-10 pr-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
                />
              </div>
            </div>
            
            <button
              onClick={handleLogin}
              disabled={phoneNumber.length < 10}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              Send OTP
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'otp') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Car className="h-12 w-12 text-cyan-400 mr-2" />
              <h1 className="text-4xl font-bold text-white">myDRV</h1>
            </div>
          </div>
          
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <h2 className="text-2xl font-semibold text-white mb-2 text-center">Verify OTP</h2>
            <p className="text-gray-400 text-center mb-6">Enter the 6-digit code sent to {phoneNumber}</p>
            
            <div className="mb-6">
              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="000000"
                maxLength={6}
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white text-center text-2xl tracking-widest placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              />
            </div>
            
            <button
              onClick={handleOTPVerification}
              disabled={otpCode.length !== 6}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Verify & Continue
            </button>
            
            <button
              onClick={() => setCurrentView('login')}
              className="w-full mt-4 text-gray-400 hover:text-white transition-colors"
            >
              ← Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'dashboard') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        {/* Header */}
        <div className="bg-black/50 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
          <div className="px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Car className="h-8 w-8 text-cyan-400 mr-2" />
                <span className="text-2xl font-bold text-white">myDRV</span>
              </div>
              <div className="flex items-center space-x-4">
                <Bell className="h-6 w-6 text-gray-400" />
                <div className="flex items-center space-x-2">
                  <User className="h-6 w-6 text-gray-400" />
                  <span className="text-white text-sm">{user?.name}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Welcome back, {user?.name}</h2>
            <p className="text-gray-400">Your vehicle deserves the best protection</p>
          </div>

          {/* Current Service Status */}
          {currentService && (
            <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Current Service</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(currentService.status)}`}>
                  {currentService.status.replace('-', ' ').toUpperCase()}
                </span>
              </div>
              <p className="text-gray-300 mb-4">{currentService.type}</p>
              <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${getProgressPercentage(currentService.status)}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-400">{getProgressPercentage(currentService.status)}% Complete</p>
            </div>
          )}

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button 
              onClick={() => setCurrentView('book')}
              className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-200 group"
            >
              <Calendar className="h-8 w-8 text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-white font-semibold mb-1">Book</h3>
              <p className="text-gray-400 text-sm">New Appointment</p>
            </button>

            <button 
              onClick={() => setCurrentView('track')}
              className="bg-gradient-to-br from-purple-500/20 to-pink-600/20 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/30 hover:border-purple-400/50 transition-all duration-200 group"
            >
              <Clock className="h-8 w-8 text-purple-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-white font-semibold mb-1">Track</h3>
              <p className="text-gray-400 text-sm">Service Status</p>
            </button>

            <button 
              onClick={() => setCurrentView('garage')}
              className="bg-gradient-to-br from-green-500/20 to-emerald-600/20 backdrop-blur-sm rounded-2xl p-6 border border-green-500/30 hover:border-green-400/50 transition-all duration-200 group"
            >
              <Car className="h-8 w-8 text-green-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-white font-semibold mb-1">My Garage</h3>
              <p className="text-gray-400 text-sm">Vehicle History</p>
            </button>

            <button 
              onClick={() => setCurrentView('loyalty')}
              className="bg-gradient-to-br from-yellow-500/20 to-orange-600/20 backdrop-blur-sm rounded-2xl p-6 border border-yellow-500/30 hover:border-yellow-400/50 transition-all duration-200 group"
            >
              <Gift className="h-8 w-8 text-yellow-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-white font-semibold mb-1">Rewards</h3>
              <p className="text-gray-400 text-sm">{user?.loyaltyPoints} Points</p>
            </button>
          </div>

          {/* Refer & Earn Card */}
          <button 
            onClick={() => setCurrentView('refer')}
            className="w-full bg-gradient-to-r from-indigo-500/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-6 border border-indigo-500/30 hover:border-indigo-400/50 transition-all duration-200 mb-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-indigo-400 mr-4" />
                <div className="text-left">
                  <h3 className="text-white font-semibold mb-1">Refer & Earn</h3>
                  <p className="text-gray-400 text-sm">Share and get rewards</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-gray-400" />
            </div>
          </button>

          {/* Admin Access */}
          <button 
            onClick={() => setCurrentView('admin')}
            className="w-full bg-gradient-to-r from-red-500/20 to-pink-600/20 backdrop-blur-sm rounded-2xl p-4 border border-red-500/30 hover:border-red-400/50 transition-all duration-200"
          >
            <div className="flex items-center justify-center">
              <User className="h-6 w-6 text-red-400 mr-2" />
              <span className="text-white font-medium">Admin Panel</span>
            </div>
          </button>
        </div>
      </div>
    );
  }

  if (currentView === 'book') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="bg-black/50 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
          <div className="px-4 py-4">
            <div className="flex items-center">
              <button onClick={() => setCurrentView('dashboard')} className="mr-4">
                <ArrowRight className="h-6 w-6 text-gray-400 rotate-180" />
              </button>
              <h1 className="text-xl font-bold text-white">Book Appointment</h1>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          <div className="space-y-6">
            {/* Service Selection */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Select Service</h3>
              <div className="space-y-3">
                {[
                  { name: 'Ceramic Coating Premium', price: '$2,500', duration: '6-8 hours' },
                  { name: 'Ceramic Coating Standard', price: '$1,800', duration: '4-6 hours' },
                  { name: 'Paint Protection Film', price: '$3,200', duration: '8-10 hours' },
                  { name: 'Interior Detailing', price: '$300', duration: '2-3 hours' }
                ].map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl border border-gray-600 hover:border-cyan-500/50 transition-all cursor-pointer">
                    <div>
                      <h4 className="text-white font-medium">{service.name}</h4>
                      <p className="text-gray-400 text-sm">{service.duration}</p>
                    </div>
                    <span className="text-cyan-400 font-semibold">{service.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Date & Time Selection */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Select Date & Time</h3>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {['Jan 16', 'Jan 17', 'Jan 18', 'Jan 19', 'Jan 20', 'Jan 21'].map((date, index) => (
                  <button key={index} className="p-3 bg-gray-700/30 rounded-xl border border-gray-600 text-white hover:border-cyan-500/50 transition-all">
                    {date}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM'].map((time, index) => (
                  <button key={index} className="p-3 bg-gray-700/30 rounded-xl border border-gray-600 text-white hover:border-cyan-500/50 transition-all">
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Vehicle Selection */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">Select Vehicle</h3>
              {vehicles.map((vehicle) => (
                <div key={vehicle.id} className="flex items-center p-4 bg-gray-700/30 rounded-xl border border-gray-600 hover:border-cyan-500/50 transition-all cursor-pointer">
                  <Car className="h-8 w-8 text-cyan-400 mr-4" />
                  <div>
                    <h4 className="text-white font-medium">{vehicle.year} {vehicle.make} {vehicle.model}</h4>
                    <p className="text-gray-400 text-sm">{vehicle.licensePlate}</p>
                  </div>
                </div>
              ))}
              <button className="w-full mt-3 p-4 border-2 border-dashed border-gray-600 rounded-xl text-gray-400 hover:border-cyan-500/50 hover:text-cyan-400 transition-all">
                + Add New Vehicle
              </button>
            </div>

            <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-200">
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'track') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="bg-black/50 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
          <div className="px-4 py-4">
            <div className="flex items-center">
              <button onClick={() => setCurrentView('dashboard')} className="mr-4">
                <ArrowRight className="h-6 w-6 text-gray-400 rotate-180" />
              </button>
              <h1 className="text-xl font-bold text-white">Track Service</h1>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          {currentService && (
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-white">{currentService.type}</h3>
                  <p className="text-gray-400">BMW X5 - ABC-123</p>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-medium text-white ${getStatusColor(currentService.status)}`}>
                  {currentService.status.replace('-', ' ').toUpperCase()}
                </span>
              </div>

              {/* Progress Timeline */}
              <div className="space-y-4">
                {[
                  { step: 'pending', label: 'Service Booked', time: '09:00 AM' },
                  { step: 'in-queue', label: 'In Queue', time: '09:15 AM' },
                  { step: 'washing', label: 'Pre-wash & Prep', time: '09:30 AM' },
                  { step: 'coating', label: 'Ceramic Coating', time: '11:00 AM' },
                  { step: 'quality-check', label: 'Quality Check', time: 'Pending' },
                  { step: 'ready', label: 'Ready for Pickup', time: 'Pending' }
                ].map((item, index) => {
                  const isActive = item.step === currentService.status;
                  const isCompleted = getProgressPercentage(item.step) <= getProgressPercentage(currentService.status);
                  
                  return (
                    <div key={index} className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        isActive ? 'bg-cyan-400 border-cyan-400' : 
                        isCompleted ? 'bg-green-500 border-green-500' : 
                        'border-gray-600 bg-transparent'
                      }`}></div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className={`font-medium ${isActive ? 'text-cyan-400' : isCompleted ? 'text-green-400' : 'text-gray-400'}`}>
                            {item.label}
                          </p>
                          <span className="text-sm text-gray-500">{item.time}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Estimated completion:</span>
                  <span className="text-white font-medium">3:00 PM</span>
                </div>
              </div>
            </div>
          )}

          {/* Live Updates */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Live Updates</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                <div>
                  <p className="text-white">Ceramic coating application in progress</p>
                  <p className="text-gray-400 text-sm">11:30 AM - Layer 1 of 3 applied</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-white">Pre-wash completed</p>
                  <p className="text-gray-400 text-sm">10:45 AM - Vehicle ready for coating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'garage') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="bg-black/50 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
          <div className="px-4 py-4">
            <div className="flex items-center">
              <button onClick={() => setCurrentView('dashboard')} className="mr-4">
                <ArrowRight className="h-6 w-6 text-gray-400 rotate-180" />
              </button>
              <h1 className="text-xl font-bold text-white">My Garage</h1>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Car className="h-8 w-8 text-cyan-400 mr-3" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{vehicle.year} {vehicle.make} {vehicle.model}</h3>
                    <p className="text-gray-400">{vehicle.licensePlate}</p>
                  </div>
                </div>
                <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
                  <Camera className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-3">
                <h4 className="text-white font-medium">Service History</h4>
                {vehicle.services.map((service) => (
                  <div key={service.id} className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl">
                    <div>
                      <p className="text-white font-medium">{service.type}</p>
                      <p className="text-gray-400 text-sm">{service.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-cyan-400 font-semibold">${service.price}</p>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(service.status)}`}>
                        {service.status.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Total Services:</span>
                  <span className="text-white">{vehicle.services.length}</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-1">
                  <span className="text-gray-400">Total Spent:</span>
                  <span className="text-cyan-400 font-semibold">
                    ${vehicle.services.reduce((sum, service) => sum + service.price, 0)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          <button className="w-full p-6 border-2 border-dashed border-gray-600 rounded-2xl text-gray-400 hover:border-cyan-500/50 hover:text-cyan-400 transition-all">
            <Car className="h-8 w-8 mx-auto mb-2" />
            <p>Add New Vehicle</p>
          </button>
        </div>
      </div>
    );
  }

  if (currentView === 'loyalty') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="bg-black/50 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
          <div className="px-4 py-4">
            <div className="flex items-center">
              <button onClick={() => setCurrentView('dashboard')} className="mr-4">
                <ArrowRight className="h-6 w-6 text-gray-400 rotate-180" />
              </button>
              <h1 className="text-xl font-bold text-white">Loyalty Rewards</h1>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          {/* Points Balance */}
          <div className="bg-gradient-to-r from-yellow-500/20 to-orange-600/20 backdrop-blur-sm rounded-2xl p-6 border border-yellow-500/30 mb-6">
            <div className="text-center">
              <Gift className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-white mb-2">{user?.loyaltyPoints}</h2>
              <p className="text-yellow-300">Available Points</p>
            </div>
          </div>

          {/* Redeem Options */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">Redeem Points</h3>
            <div className="space-y-3">
              {[
                { reward: '$25 Service Discount', points: 500, available: true },
                { reward: '$50 Service Discount', points: 1000, available: true },
                { reward: 'Free Interior Detail', points: 1500, available: false },
                { reward: '$100 Service Discount', points: 2000, available: false }
              ].map((item, index) => (
                <div key={index} className={`flex items-center justify-between p-4 rounded-xl border ${
                  item.available ? 'bg-gray-700/30 border-gray-600 hover:border-yellow-500/50' : 'bg-gray-800/30 border-gray-700 opacity-50'
                } transition-all`}>
                  <div>
                    <h4 className="text-white font-medium">{item.reward}</h4>
                    <p className="text-gray-400 text-sm">{item.points} points required</p>
                  </div>
                  <button 
                    disabled={!item.available}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      item.available ? 'bg-yellow-500 text-black hover:bg-yellow-400' : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {item.available ? 'Redeem' : 'Locked'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Points History */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Points History</h3>
            <div className="space-y-3">
              {[
                { action: 'Service completed', points: '+250', date: 'Jan 15, 2025' },
                { action: 'Referral bonus', points: '+500', date: 'Jan 10, 2025' },
                { action: 'Redeemed discount', points: '-500', date: 'Dec 20, 2024' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-white">{item.action}</p>
                    <p className="text-gray-400 text-sm">{item.date}</p>
                  </div>
                  <span className={`font-semibold ${item.points.includes('+') ? 'text-green-400' : 'text-red-400'}`}>
                    {item.points}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'refer') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="bg-black/50 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
          <div className="px-4 py-4">
            <div className="flex items-center">
              <button onClick={() => setCurrentView('dashboard')} className="mr-4">
                <ArrowRight className="h-6 w-6 text-gray-400 rotate-180" />
              </button>
              <h1 className="text-xl font-bold text-white">Refer & Earn</h1>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          {/* Referral Code */}
          <div className="bg-gradient-to-r from-indigo-500/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-6 border border-indigo-500/30 mb-6">
            <div className="text-center">
              <Users className="h-12 w-12 text-indigo-400 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-white mb-2">Your Referral Code</h2>
              <div className="bg-black/30 rounded-xl p-4 mb-4">
                <span className="text-2xl font-bold text-indigo-400 tracking-wider">{user?.referralCode}</span>
              </div>
              <p className="text-gray-300 text-sm">Share this code and earn 500 points for each successful referral!</p>
            </div>
          </div>

          {/* Share Options */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">Share Your Code</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center p-4 bg-green-600/20 border border-green-600/30 rounded-xl hover:border-green-500/50 transition-all">
                <Share2 className="h-6 w-6 text-green-400 mr-2" />
                <span className="text-white font-medium">WhatsApp</span>
              </button>
              <button className="flex items-center justify-center p-4 bg-blue-600/20 border border-blue-600/30 rounded-xl hover:border-blue-500/50 transition-all">
                <Share2 className="h-6 w-6 text-blue-400 mr-2" />
                <span className="text-white font-medium">SMS</span>
              </button>
            </div>
          </div>

          {/* Referral Stats */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">Your Referrals</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-indigo-400">3</p>
                <p className="text-gray-400 text-sm">Total Referrals</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-400">1,500</p>
                <p className="text-gray-400 text-sm">Points Earned</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-yellow-400">$150</p>
                <p className="text-gray-400 text-sm">Value Earned</p>
              </div>
            </div>
          </div>

          {/* Recent Referrals */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Referrals</h3>
            <div className="space-y-3">
              {[
                { name: 'John D.', status: 'Service completed', points: '+500', date: 'Jan 10' },
                { name: 'Sarah M.', status: 'First visit', points: '+500', date: 'Jan 8' },
                { name: 'Mike R.', status: 'Booked appointment', points: 'Pending', date: 'Jan 5' }
              ].map((referral, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl">
                  <div>
                    <p className="text-white font-medium">{referral.name}</p>
                    <p className="text-gray-400 text-sm">{referral.status}</p>
                  </div>
                  <div className="text-right">
                    <span className={`font-semibold ${referral.points === 'Pending' ? 'text-yellow-400' : 'text-green-400'}`}>
                      {referral.points}
                    </span>
                    <p className="text-gray-400 text-sm">{referral.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'admin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="bg-black/50 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
          <div className="px-4 py-4">
            <div className="flex items-center">
              <button onClick={() => setCurrentView('dashboard')} className="mr-4">
                <ArrowRight className="h-6 w-6 text-gray-400 rotate-180" />
              </button>
              <h1 className="text-xl font-bold text-white">Admin Panel</h1>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          {/* Service Management */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">Active Services</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl">
                <div>
                  <p className="text-white font-medium">BMW X5 - Ceramic Coating</p>
                  <p className="text-gray-400 text-sm">John Doe - ABC-123</p>
                </div>
                <select 
                  value={currentService?.status || 'pending'}
                  onChange={(e) => setCurrentService(prev => prev ? {...prev, status: e.target.value as any} : null)}
                  className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-cyan-400"
                >
                  <option value="pending">Pending</option>
                  <option value="in-queue">In Queue</option>
                  <option value="washing">Washing</option>
                  <option value="coating">Coating</option>
                  <option value="quality-check">Quality Check</option>
                  <option value="ready">Ready</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Today's Stats */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">Today's Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-cyan-400">8</p>
                <p className="text-gray-400 text-sm">Total Bookings</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-400">3</p>
                <p className="text-gray-400 text-sm">Completed</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-400">2</p>
                <p className="text-gray-400 text-sm">In Progress</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-400">$8,500</p>
                <p className="text-gray-400 text-sm">Revenue</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 bg-blue-600/20 border border-blue-600/30 rounded-xl hover:border-blue-500/50 transition-all">
                <Calendar className="h-6 w-6 text-blue-400 mx-auto mb-2" />
                <span className="text-white text-sm">View Schedule</span>
              </button>
              <button className="p-4 bg-green-600/20 border border-green-600/30 rounded-xl hover:border-green-500/50 transition-all">
                <Users className="h-6 w-6 text-green-400 mx-auto mb-2" />
                <span className="text-white text-sm">Customer List</span>
              </button>
              <button className="p-4 bg-purple-600/20 border border-purple-600/30 rounded-xl hover:border-purple-500/50 transition-all">
                <Star className="h-6 w-6 text-purple-400 mx-auto mb-2" />
                <span className="text-white text-sm">Reviews</span>
              </button>
              <button className="p-4 bg-yellow-600/20 border border-yellow-600/30 rounded-xl hover:border-yellow-500/50 transition-all">
                <Bell className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
                <span className="text-white text-sm">Send Alerts</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default App;
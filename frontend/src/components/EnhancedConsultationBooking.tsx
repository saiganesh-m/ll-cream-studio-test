import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, Mail, Phone, MessageSquare, CheckCircle, ArrowRight, ArrowLeft, X } from 'lucide-react';
import { LoadingButton } from './LoadingComponents';
import toast from 'react-hot-toast';

interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
  preferredDate: string;
  preferredTime: string;
  consultationType: 'virtual' | 'in-person';
}

interface EnhancedConsultationBookingProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

const EnhancedConsultationBooking: React.FC<EnhancedConsultationBookingProps> = ({
  isOpen,
  onClose,
  className = ''
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    timeline: '',
    message: '',
    preferredDate: '',
    preferredTime: '',
    consultationType: 'virtual'
  });

  const totalSteps = 4;

  const projectTypes = [
    { value: 'living-room', label: 'Living Room', icon: '🛋️' },
    { value: 'kitchen', label: 'Kitchen', icon: '🍳' },
    { value: 'bedroom', label: 'Bedroom', icon: '🛏️' },
    { value: 'bathroom', label: 'Bathroom', icon: '🛁' },
    { value: 'office', label: 'Office', icon: '💼' },
    { value: 'whole-home', label: 'Whole Home', icon: '🏠' }
  ];

  const budgetRanges = [
    { value: '5k-15k', label: '$5K - $15K' },
    { value: '15k-30k', label: '$15K - $30K' },
    { value: '30k-50k', label: '$30K - $50K' },
    { value: '50k+', label: '$50K+' }
  ];

  const timelineOptions = [
    { value: '1-2-months', label: '1-2 months' },
    { value: '3-4-months', label: '3-4 months' },
    { value: '6-months', label: '6+ months' },
    { value: 'flexible', label: 'Flexible' }
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', 
    '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      setIsSuccess(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        budget: '',
        timeline: '',
        message: '',
        preferredDate: '',
        preferredTime: '',
        consultationType: 'virtual'
      });
    }
  }, [isOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const updateFormData = (field: keyof BookingFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setIsSuccess(true);
      toast.success('Consultation booked successfully!');
      
      // Auto close after success
      setTimeout(() => {
        onClose();
      }, 3000);
    } catch (error) {
      toast.error('Failed to book consultation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.name && formData.email && formData.phone;
      case 2:
        return formData.projectType && formData.budget && formData.timeline;
      case 3:
        return formData.preferredDate && formData.preferredTime;
      case 4:
        return true;
      default:
        return false;
    }
  };

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className={`bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden ${className}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative p-6 bg-gradient-to-r from-black to-gray-800 text-white">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X size={20} />
            </button>
            
            <div className="pr-12">
              <h2 className="text-2xl font-serif mb-2">Book Your Consultation</h2>
              <p className="text-white/80">Let's discuss your dream interior design project</p>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-white/60">Step {currentStep} of {totalSteps}</span>
                <span className="text-sm text-white/60">{Math.round((currentStep / totalSteps) * 100)}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                  transition={{ duration: 0.3 }}
                  className="h-full bg-white rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Step 1: Personal Information */}
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <div className="text-center mb-8">
                        <User size={48} className="mx-auto mb-4 text-gray-400" />
                        <h3 className="text-xl font-medium mb-2">Personal Information</h3>
                        <p className="text-gray-600">Tell us a bit about yourself</p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => updateFormData('name', e.target.value)}
                            className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20"
                            placeholder="Enter your full name"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => updateFormData('email', e.target.value)}
                            className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20"
                            placeholder="Enter your email"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => updateFormData('phone', e.target.value)}
                            className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20"
                            placeholder="Enter your phone number"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Project Details */}
                  {currentStep === 2 && (
                    <div className="space-y-6">
                      <div className="text-center mb-8">
                        <MessageSquare size={48} className="mx-auto mb-4 text-gray-400" />
                        <h3 className="text-xl font-medium mb-2">Project Details</h3>
                        <p className="text-gray-600">Help us understand your project</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Project Type *
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {projectTypes.map((type) => (
                            <motion.button
                              key={type.value}
                              onClick={() => updateFormData('projectType', type.value)}
                              className={`p-4 border rounded-lg text-left transition-all duration-200 ${
                                formData.projectType === type.value
                                  ? 'border-black bg-black text-white'
                                  : 'border-gray-200 hover:border-gray-400'
                              }`}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              <div className="text-2xl mb-2">{type.icon}</div>
                              <div className="font-medium">{type.label}</div>
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Budget Range *
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {budgetRanges.map((budget) => (
                            <motion.button
                              key={budget.value}
                              onClick={() => updateFormData('budget', budget.value)}
                              className={`p-3 border rounded-lg transition-all duration-200 ${
                                formData.budget === budget.value
                                  ? 'border-black bg-black text-white'
                                  : 'border-gray-200 hover:border-gray-400'
                              }`}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              {budget.label}
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Timeline *
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {timelineOptions.map((timeline) => (
                            <motion.button
                              key={timeline.value}
                              onClick={() => updateFormData('timeline', timeline.value)}
                              className={`p-3 border rounded-lg transition-all duration-200 ${
                                formData.timeline === timeline.value
                                  ? 'border-black bg-black text-white'
                                  : 'border-gray-200 hover:border-gray-400'
                              }`}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              {timeline.label}
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Schedule */}
                  {currentStep === 3 && (
                    <div className="space-y-6">
                      <div className="text-center mb-8">
                        <Calendar size={48} className="mx-auto mb-4 text-gray-400" />
                        <h3 className="text-xl font-medium mb-2">Schedule Consultation</h3>
                        <p className="text-gray-600">Choose your preferred date and time</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Consultation Type
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          <motion.button
                            onClick={() => updateFormData('consultationType', 'virtual')}
                            className={`p-4 border rounded-lg transition-all duration-200 ${
                              formData.consultationType === 'virtual'
                                ? 'border-black bg-black text-white'
                                : 'border-gray-200 hover:border-gray-400'
                            }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <div className="text-2xl mb-2">💻</div>
                            <div className="font-medium">Virtual</div>
                            <div className="text-sm opacity-70">Video call</div>
                          </motion.button>
                          <motion.button
                            onClick={() => updateFormData('consultationType', 'in-person')}
                            className={`p-4 border rounded-lg transition-all duration-200 ${
                              formData.consultationType === 'in-person'
                                ? 'border-black bg-black text-white'
                                : 'border-gray-200 hover:border-gray-400'
                            }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <div className="text-2xl mb-2">🏢</div>
                            <div className="font-medium">In-Person</div>
                            <div className="text-sm opacity-70">At our studio</div>
                          </motion.button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          value={formData.preferredDate}
                          onChange={(e) => updateFormData('preferredDate', e.target.value)}
                          min={getMinDate()}
                          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Preferred Time *
                        </label>
                        <div className="grid grid-cols-4 gap-2">
                          {timeSlots.map((time) => (
                            <motion.button
                              key={time}
                              onClick={() => updateFormData('preferredTime', time)}
                              className={`p-2 text-sm border rounded-lg transition-all duration-200 ${
                                formData.preferredTime === time
                                  ? 'border-black bg-black text-white'
                                  : 'border-gray-200 hover:border-gray-400'
                              }`}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              {time}
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Additional Information */}
                  {currentStep === 4 && (
                    <div className="space-y-6">
                      <div className="text-center mb-8">
                        <CheckCircle size={48} className="mx-auto mb-4 text-gray-400" />
                        <h3 className="text-xl font-medium mb-2">Additional Information</h3>
                        <p className="text-gray-600">Tell us more about your vision</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Project Description
                        </label>
                        <textarea
                          value={formData.message}
                          onChange={(e) => updateFormData('message', e.target.value)}
                          rows={4}
                          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20"
                          placeholder="Tell us about your vision, style preferences, specific requirements, or any questions you have..."
                        />
                      </div>

                      {/* Summary */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-medium mb-3">Consultation Summary</h4>
                        <div className="space-y-2 text-sm">
                          <div><strong>Name:</strong> {formData.name}</div>
                          <div><strong>Email:</strong> {formData.email}</div>
                          <div><strong>Project:</strong> {projectTypes.find(p => p.value === formData.projectType)?.label}</div>
                          <div><strong>Budget:</strong> {budgetRanges.find(b => b.value === formData.budget)?.label}</div>
                          <div><strong>Date:</strong> {formData.preferredDate} at {formData.preferredTime}</div>
                          <div><strong>Type:</strong> {formData.consultationType === 'virtual' ? 'Virtual' : 'In-Person'}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle size={40} className="text-green-600" />
                  </motion.div>
                  <h3 className="text-2xl font-medium mb-4">Consultation Booked!</h3>
                  <p className="text-gray-600 mb-6">
                    We've received your consultation request. You'll receive a confirmation email shortly with all the details.
                  </p>
                  <p className="text-sm text-gray-500">
                    This window will close automatically in a few seconds.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          {!isSuccess && (
            <div className="p-6 bg-gray-50 border-t border-gray-100">
              <div className="flex justify-between">
                <motion.button
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-200 ${
                    currentStep === 1
                      ? 'text-gray-400 cursor-not-allowed'
                      : 'text-gray-600 hover:text-black hover:bg-gray-100'
                  }`}
                  whileHover={currentStep > 1 ? { scale: 1.02 } : {}}
                  whileTap={currentStep > 1 ? { scale: 0.98 } : {}}
                >
                  <ArrowLeft size={16} />
                  <span>Previous</span>
                </motion.button>

                {currentStep < totalSteps ? (
                  <LoadingButton
                    isLoading={false}
                    onClick={nextStep}
                    disabled={!isStepValid(currentStep)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-200 ${
                      isStepValid(currentStep)
                        ? 'bg-black text-white hover:bg-gray-800'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <span>Next</span>
                    <ArrowRight size={16} />
                  </LoadingButton>
                ) : (
                  <LoadingButton
                    isLoading={isSubmitting}
                    onClick={handleSubmit}
                    className="flex items-center space-x-2 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors duration-200"
                  >
                    <span>Book Consultation</span>
                    <CheckCircle size={16} />
                  </LoadingButton>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EnhancedConsultationBooking;
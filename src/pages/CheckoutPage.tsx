import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CheckoutPage = () => {
    const [step, setStep] = useState(1);
    const [showSuccess, setShowSuccess] = useState(false);
    const navigate = useNavigate();
  
    return (
      <div className="p-10 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-6">
            {step === 1 && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
                  <Input placeholder="Full Name" className="mb-4" />
                  <Input placeholder="Address" className="mb-4" />
                  <Input placeholder="City" className="mb-4" />
                  <Button onClick={() => setStep(2)}>Continue to Payment</Button>
                </CardContent>
              </Card>
            )}
            {step === 2 && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold mb-4">Payment</h2>
                  <Input placeholder="Card Number" className="mb-4" />
                  <div className="flex gap-4">
                    <Input placeholder="MM/YY" />
                    <Input placeholder="CVV" />
                  </div>
                  <Button onClick={() => setShowSuccess(true)}>Place Order</Button>
                </CardContent>
              </Card>
            )}
          </div>
          <div>
            <Card>
                <CardContent className="p-6">
                    <h2 className="font-bold mb-4">Order Summary</h2>
                    <p>Total: $100.00</p>
                </CardContent>
            </Card>
          </div>
        </div>

        <AnimatePresence>
            {showSuccess && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-sm w-full"
                    >
                        <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold mb-2">Order Successful!</h2>
                        <p className="text-gray-600 mb-6">Thank you for your purchase.</p>
                        <Button onClick={() => navigate('/')}>Back to Home</Button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
      </div>
    );
};

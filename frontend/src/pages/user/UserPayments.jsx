import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreditCardIcon, PlusIcon, Trash2Icon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function UserPayments() {
  const { toast } = useToast();

  const [paymentMethods, setPaymentMethods] = useState([
    { id: '1', type: 'Visa', last4: '4242', expiry: '12/25' },
    { id: '2', type: 'Mastercard', last4: '5555', expiry: '08/26' },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);

  const [newCard, setNewCard] = useState({
    number: '',
    expiry: '',
    cvv: '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleAddCard = (e) => {
    e.preventDefault();

    const newMethod = {
      id: Date.now().toString(),
      type: 'Visa',
      last4: newCard.number.slice(-4),
      expiry: newCard.expiry,
    };

    setPaymentMethods([...paymentMethods, newMethod]);
    setNewCard({ number: '', expiry: '', cvv: '' });
    setShowAddForm(false);

    toast({
      title: 'Card added',
      description: 'Payment method added successfully',
    });
  };

  const handleRemoveCard = (id) => {
    setPaymentMethods(paymentMethods.filter((m) => m.id !== id));

    toast({
      title: 'Card removed',
      description: 'Payment method removed successfully',
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Payment Methods
          </h1>
          <p className="text-muted-foreground">
            Manage your payment options
          </p>
        </div>

        {!showAddForm && (
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <PlusIcon className="w-5 h-5 mr-2" strokeWidth={1.5} />
            Add Card
          </Button>
        )}
      </div>

      {showAddForm && (
        <Card className="bg-background text-foreground">
          <CardHeader>
            <CardTitle className="text-foreground">Add New Card</CardTitle>
            <CardDescription className="text-muted-foreground">
              Enter your card details
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleAddCard} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cardNumber" className="text-foreground">
                  Card Number
                </Label>
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={newCard.number}
                  onChange={(e) =>
                    setNewCard({ ...newCard, number: e.target.value })
                  }
                  className="bg-background text-foreground border-border"
                  maxLength={16}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry" className="text-foreground">
                    Expiry Date
                  </Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    value={newCard.expiry}
                    onChange={(e) =>
                      setNewCard({ ...newCard, expiry: e.target.value })
                    }
                    className="bg-background text-foreground border-border"
                    maxLength={5}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cvv" className="text-foreground">
                    CVV
                  </Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    type="password"
                    value={newCard.cvv}
                    onChange={(e) =>
                      setNewCard({ ...newCard, cvv: e.target.value })
                    }
                    className="bg-background text-foreground border-border"
                    maxLength={3}
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 bg-transparent text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Add Card
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {paymentMethods.map((method) => (
          <Card key={method.id} className="bg-background text-foreground">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <CreditCardIcon
                    className="w-6 h-6 text-secondary-foreground"
                    strokeWidth={1.5}
                  />
                </div>

                <div>
                  <p className="font-medium text-foreground">
                    {method.type} •••• {method.last4}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Expires {method.expiry}
                  </p>
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="bg-transparent text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => handleRemoveCard(method.id)}
              >
                <Trash2Icon className="w-5 h-5" strokeWidth={1.5} />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}


// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { CreditCardIcon, PlusIcon, Trash2Icon } from 'lucide-react';
// import { useToast } from '@/hooks/use-toast';

// interface PaymentMethod {
//   id: string;
//   type: string;
//   last4: string;
//   expiry: string;
// }

// export default function UserPayments() {
//   const { toast } = useToast();
//   const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
//     { id: '1', type: 'Visa', last4: '4242', expiry: '12/25' },
//     { id: '2', type: 'Mastercard', last4: '5555', expiry: '08/26' },
//   ]);
//   const [showAddForm, setShowAddForm] = useState(false);
//   const [newCard, setNewCard] = useState({
//     number: '',
//     expiry: '',
//     cvv: '',
//   });

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const handleAddCard = (e: React.FormEvent) => {
//     e.preventDefault();
    
//     const newMethod: PaymentMethod = {
//       id: Date.now().toString(),
//       type: 'Visa',
//       last4: newCard.number.slice(-4),
//       expiry: newCard.expiry,
//     };
    
//     setPaymentMethods([...paymentMethods, newMethod]);
//     setNewCard({ number: '', expiry: '', cvv: '' });
//     setShowAddForm(false);
    
//     toast({
//       title: 'Card added',
//       description: 'Payment method added successfully',
//     });
//   };

//   const handleRemoveCard = (id: string) => {
//     setPaymentMethods(paymentMethods.filter((m) => m.id !== id));
//     toast({
//       title: 'Card removed',
//       description: 'Payment method removed successfully',
//     });
//   };

//   return (
//     <div className="max-w-2xl mx-auto space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
//             Payment Methods
//           </h1>
//           <p className="text-muted-foreground">
//             Manage your payment options
//           </p>
//         </div>
//         {!showAddForm && (
//           <Button
//             onClick={() => setShowAddForm(true)}
//             className="bg-primary text-primary-foreground hover:bg-primary/90"
//           >
//             <PlusIcon className="w-5 h-5 mr-2" strokeWidth={1.5} />
//             Add Card
//           </Button>
//         )}
//       </div>

//       {showAddForm && (
//         <Card className="bg-background text-foreground">
//           <CardHeader>
//             <CardTitle className="text-foreground">Add New Card</CardTitle>
//             <CardDescription className="text-muted-foreground">
//               Enter your card details
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleAddCard} className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="cardNumber" className="text-foreground">Card Number</Label>
//                 <Input
//                   id="cardNumber"
//                   placeholder="1234 5678 9012 3456"
//                   value={newCard.number}
//                   onChange={(e) => setNewCard({ ...newCard, number: e.target.value })}
//                   className="bg-background text-foreground border-border"
//                   maxLength={16}
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="expiry" className="text-foreground">Expiry Date</Label>
//                   <Input
//                     id="expiry"
//                     placeholder="MM/YY"
//                     value={newCard.expiry}
//                     onChange={(e) => setNewCard({ ...newCard, expiry: e.target.value })}
//                     className="bg-background text-foreground border-border"
//                     maxLength={5}
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="cvv" className="text-foreground">CVV</Label>
//                   <Input
//                     id="cvv"
//                     placeholder="123"
//                     type="password"
//                     value={newCard.cvv}
//                     onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value })}
//                     className="bg-background text-foreground border-border"
//                     maxLength={3}
//                   />
//                 </div>
//               </div>

//               <div className="flex gap-4">
//                 <Button
//                   type="button"
//                   variant="outline"
//                   className="flex-1 bg-transparent text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
//                   onClick={() => setShowAddForm(false)}
//                 >
//                   Cancel
//                 </Button>
//                 <Button
//                   type="submit"
//                   className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
//                 >
//                   Add Card
//                 </Button>
//               </div>
//             </form>
//           </CardContent>
//         </Card>
//       )}

//       <div className="space-y-4">
//         {paymentMethods.map((method) => (
//           <Card key={method.id} className="bg-background text-foreground">
//             <CardContent className="flex items-center justify-between p-6">
//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
//                   <CreditCardIcon className="w-6 h-6 text-secondary-foreground" strokeWidth={1.5} />
//                 </div>
//                 <div>
//                   <p className="font-medium text-foreground">
//                     {method.type} •••• {method.last4}
//                   </p>
//                   <p className="text-sm text-muted-foreground">
//                     Expires {method.expiry}
//                   </p>
//                 </div>
//               </div>
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="bg-transparent text-destructive hover:bg-destructive/10 hover:text-destructive"
//                 onClick={() => handleRemoveCard(method.id)}
//               >
//                 <Trash2Icon className="w-5 h-5" strokeWidth={1.5} />
//               </Button>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }

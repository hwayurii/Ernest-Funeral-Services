import { PageHeader } from "@/components/layout/PageHeader";
import { useSubmitPreplanning } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { CreatePreplanningInputServicePreference } from "@workspace/api-client-react/src/generated/api.schemas";
import { Loader2, CheckCircle2, QrCode } from "lucide-react";
import { useState } from "react";

type PreplanningForm = {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  servicePreference: CreatePreplanningInputServicePreference;
  additionalWishes?: string;
  hasExistingPolicy: boolean;
};

export default function PrePlanning() {
  const { mutate, isPending } = useSubmitPreplanning();
  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<PreplanningForm>({
    defaultValues: {
      hasExistingPolicy: false,
      servicePreference: "undecided"
    }
  });

  const onSubmit = (data: PreplanningForm) => {
    mutate({ data }, {
      onSuccess: () => {
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "There was a problem submitting your form. Please try again.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <main className="flex-1 bg-background pb-24">
      <PageHeader 
        title="Plan Ahead" 
        description="Take the burden off your family by making your wishes known today."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="mb-8 bg-secondary/40 border border-border rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <QrCode className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="font-serif text-2xl text-primary mb-2">Pre-planning made simple</h2>
              <p className="text-muted-foreground text-sm">Complete this form and our team will reach out with package options, payment guidance, and the GCash QR code if needed.</p>
            </div>
          </div>
        </div>
        {isSuccess ? (
          <div className="bg-white p-12 text-center rounded-xl border border-border shadow-sm">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="font-serif text-3xl text-primary mb-4">Thank You</h2>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto">
              We have received your pre-planning information. A member of our family care team will review your details and reach out to you shortly to finalize your file.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-border shadow-sm p-6 sm:p-10">
            <div className="mb-8">
              <h2 className="font-serif text-2xl text-primary mb-2">Pre-Arrangement Form</h2>
              <p className="text-muted-foreground text-sm">Please provide as much information as you're comfortable sharing. All information is kept strictly confidential.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Section 1 */}
              <div>
                <h3 className="text-sm font-bold text-accent uppercase tracking-wider mb-4 border-b pb-2">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-1">First Name *</label>
                    <input {...register("firstName", { required: true })} className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-accent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Last Name *</label>
                    <input {...register("lastName", { required: true })} className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-accent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Date of Birth *</label>
                    <input type="date" {...register("dateOfBirth", { required: true })} className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-accent outline-none" />
                  </div>
                </div>
              </div>

              {/* Section 2 */}
              <div>
                <h3 className="text-sm font-bold text-accent uppercase tracking-wider mb-4 border-b pb-2">Contact Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-sm font-medium mb-1">Email Address *</label>
                    <input type="email" {...register("email", { required: true })} className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-accent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone Number *</label>
                    <input type="tel" {...register("phone", { required: true })} className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-accent outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Street Address *</label>
                  <input {...register("address", { required: true })} className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-accent outline-none mb-5" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium mb-1">City *</label>
                    <input {...register("city", { required: true })} className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-accent outline-none" />
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium mb-1">State *</label>
                    <input {...register("state", { required: true })} className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-accent outline-none" />
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium mb-1">Zip Code *</label>
                    <input {...register("zipCode", { required: true })} className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-accent outline-none" />
                  </div>
                </div>
              </div>

              {/* Section 3 */}
              <div>
                <h3 className="text-sm font-bold text-accent uppercase tracking-wider mb-4 border-b pb-2">Service Preferences</h3>
                <div className="mb-5">
                  <label className="block text-sm font-medium mb-3">Primary Disposition *</label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {Object.values(CreatePreplanningInputServicePreference).map((pref) => (
                      <label key={pref} className="flex items-center p-3 border rounded-md cursor-pointer hover:bg-muted/50 transition-colors">
                        <input type="radio" value={pref} {...register("servicePreference")} className="text-accent focus:ring-accent h-4 w-4" />
                        <span className="ml-2 text-sm capitalize">{pref}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="mb-5 flex items-center p-4 bg-muted/30 rounded-md border border-border">
                  <input type="checkbox" id="policy" {...register("hasExistingPolicy")} className="h-5 w-5 text-accent focus:ring-accent rounded border-gray-300" />
                  <label htmlFor="policy" className="ml-3 text-sm text-foreground">
                    I already have a pre-funded funeral policy or life insurance assigned for this purpose.
                  </label>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Additional Wishes or Notes</label>
                  <textarea {...register("additionalWishes")} rows={4} className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-accent outline-none placeholder:text-muted-foreground/50" placeholder="E.g., specific music, flowers, reading, or clergy member..."></textarea>
                </div>
              </div>

              <div className="pt-6 border-t flex justify-end">
                <button 
                  type="submit" 
                  disabled={isPending}
                  className="px-8 py-3 bg-primary text-white text-lg font-medium rounded hover:bg-primary/90 transition-all shadow-md flex items-center disabled:opacity-70"
                >
                  {isPending && <Loader2 className="w-5 h-5 mr-2 animate-spin" />}
                  Submit Pre-Planning Form
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}

import { useEffect } from "react";
import { useLocation } from "wouter";
import { PageHeader } from "@/components/layout/PageHeader";
import { useSubmitInquiry } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { CreateInquiryInputInquiryType, CreateInquiryInputPreferredContact } from "@workspace/api-client-react/src/generated/api.schemas";
import { MapPin, Phone, Mail, Clock, Loader2, QrCode } from "lucide-react";
import gcashQr from "@assets/48bb0201-d31a-4723-98c4-91c93ffbd262_1776507240616.jpg";

type ContactForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  inquiryType: CreateInquiryInputInquiryType;
  message: string;
  preferredContact: CreateInquiryInputPreferredContact;
};

export default function Contact() {
  const searchParams = new URLSearchParams(window.location.search);
  const typeParam = searchParams.get("type");
  const inquiryOptions = [
    CreateInquiryInputInquiryType.general,
    CreateInquiryInputInquiryType.immediate_need,
  ];
  
  const { mutate, isPending } = useSubmitInquiry();
  const { toast } = useToast();
  const { register, handleSubmit, reset, setValue } = useForm<ContactForm>({
    defaultValues: {
      inquiryType: "general",
      preferredContact: "email"
    }
  });

  useEffect(() => {
    if (typeParam && Object.values(CreateInquiryInputInquiryType).includes(typeParam as any)) {
      setValue("inquiryType", typeParam as CreateInquiryInputInquiryType);
    }
  }, [typeParam, setValue]);

  const onSubmit = (data: ContactForm) => {
    mutate({ data }, {
      onSuccess: () => {
        toast({
          title: "Message Sent",
          description: "We have received your inquiry and will be in touch shortly.",
        });
        reset();
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to send message. Please call us directly.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <main className="flex-1 bg-background pb-24">
      <PageHeader 
        id="contact-top"
        title="Contact & Arrangements" 
        description="We are here to assist you 24 hours a day, 7 days a week."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Info Side */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-primary text-white p-8 rounded-xl shadow-elegant">
              <h3 className="font-serif text-2xl mb-6">Immediate Need?</h3>
                <p className="text-white/80 text-sm mb-6 leading-relaxed">
                If a death has occurred or is imminent, please send an inquiry right away and our directors will respond promptly.
              </p>
              <a href="mailto:ernestfuneralservices@yahoo.com" className="flex items-center justify-center w-full py-4 bg-accent hover:bg-accent/90 text-white rounded font-medium transition-colors text-lg">
                <Mail className="w-5 h-5 mr-2" /> ernestfuneralservices@yahoo.com
              </a>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-primary mb-6">Our Home</h3>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0 mr-4">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Address</strong>
                    <span className="text-muted-foreground text-sm">Bacoor, Imus &amp; Kawit, Cavite</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0 mr-4">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Email</strong>
                    <span className="text-muted-foreground text-sm">ernestfuneralservices@yahoo.com</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0 mr-4">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Contact Number</strong>
                    <span className="text-muted-foreground text-sm">+63 46 434 7689</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0 mr-4">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Facebook</strong>
                    <span className="text-muted-foreground text-sm">Ernest Funeral Services</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0 mr-4">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <strong className="block text-foreground mb-1">Office Hours</strong>
                    <span className="text-muted-foreground text-sm">Available 24/7 for arrangements and inquiries</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-10 rounded-xl border border-border shadow-sm">
              <h2 className="font-serif text-3xl text-primary mb-2">Send us a message</h2>
              <p className="text-muted-foreground mb-8">Fill out the form below and a member of our team will contact you. For payments, we accept cash, GCash, and guarantee letters issued by the LGU addressed to Ernest Funeral Services.</p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1">First Name *</label>
                    <input {...register("firstName", { required: true })} className="w-full p-3 border rounded-md focus:ring-2 focus:ring-accent outline-none bg-muted/20" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Last Name *</label>
                    <input {...register("lastName", { required: true })} className="w-full p-3 border rounded-md focus:ring-2 focus:ring-accent outline-none bg-muted/20" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1">Email *</label>
                    <input type="email" {...register("email", { required: true })} className="w-full p-3 border rounded-md focus:ring-2 focus:ring-accent outline-none bg-muted/20" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone</label>
                    <input type="tel" {...register("phone")} className="w-full p-3 border rounded-md focus:ring-2 focus:ring-accent outline-none bg-muted/20" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1">Nature of Inquiry *</label>
                    <select {...register("inquiryType")} className="w-full p-3 border rounded-md focus:ring-2 focus:ring-accent outline-none bg-muted/20 capitalize">
                      {inquiryOptions.map(type => (
                        <option key={type} value={type}>{type.replace('_', ' ')}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Preferred Contact Method *</label>
                    <div className="flex space-x-4 h-[50px] items-center">
                      <label className="flex items-center">
                        <input type="radio" value="email" {...register("preferredContact")} className="text-accent focus:ring-accent h-4 w-4" />
                        <span className="ml-2 text-sm">Email</span>
                      </label>
                      <label className="flex items-center">
                        <input type="radio" value="phone" {...register("preferredContact")} className="text-accent focus:ring-accent h-4 w-4" />
                        <span className="ml-2 text-sm">Phone</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Message *</label>
                  <textarea {...register("message", { required: true })} rows={5} className="w-full p-3 border rounded-md focus:ring-2 focus:ring-accent outline-none bg-muted/20"></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isPending}
                  className="w-full py-4 bg-primary text-white font-medium rounded hover:bg-primary/90 transition-colors disabled:opacity-70 flex justify-center items-center"
                >
                  {isPending ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : null}
                  Send Message
                </button>
              </form>
            </div>
          </div>
          <div className="lg:col-span-3 bg-secondary/40 border border-border rounded-xl p-6 mt-4">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-white border border-border shrink-0">
                <img src={gcashQr} alt="GCash QR code" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-primary mb-2">Guarantee letter support</h3>
                <p className="text-muted-foreground text-sm">We accept cash, GCash, and guarantee letters with these requirements:</p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground list-disc pl-5">
                  <li>Must be issued by the LGU</li>
                  <li>Addressed to Ernest Funeral Services</li>
                  <li>Must clearly state the name of the deceased</li>
                  <li>Must clearly state the approved financial assistance amount</li>
                  <li>Must clearly state the signature of the authorized official</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

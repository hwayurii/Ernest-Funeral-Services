import { useState } from "react";
import { Link } from "wouter";
import { useListObituaries, useCreateObituary } from "@workspace/api-client-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Loader2, Search, Plus, Calendar } from "lucide-react";
import { format } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

function safeFormatYear(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (!isNaN(d.getTime())) return format(d, "yyyy");
  const match = dateStr.match(/\b(1[89]\d{2}|20\d{2})\b/);
  return match ? match[1] : dateStr;
}

function safeFormatDate(dateStr: string, fmt: string): string {
  if (!dateStr) return dateStr;
  const d = new Date(dateStr);
  if (!isNaN(d.getTime())) return format(d, fmt);
  return dateStr;
}

export default function Obituaries() {
  const { data: obituaries, isLoading, refetch } = useListObituaries();
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredObits = obituaries?.filter(o => 
    o.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="flex-1 bg-background pb-24">
      <PageHeader 
        title="Obituaries & Tributes" 
        description="Honoring the memory of those we've lost."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input 
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-md border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <button className="flex items-center px-6 py-3 bg-primary text-white rounded hover:bg-primary/90 transition-colors">
                <Plus className="w-4 h-4 mr-2" />
                Submit an Obituary
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl text-primary">Submit an Obituary</DialogTitle>
              </DialogHeader>
              <CreateObituaryForm onSuccess={() => { setIsDialogOpen(false); refetch(); }} />
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-accent" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredObits?.map(obit => (
              <Link 
                key={obit.id} 
                href={`/obituaries/${obit.id}`}
                className="group block bg-white rounded-lg border border-border overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="aspect-[4/3] bg-muted relative overflow-hidden flex items-center justify-center">
                  {obit.photoUrl ? (
                    <img src={obit.photoUrl} alt={obit.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-border flex items-center justify-center text-primary text-2xl font-serif">
                      {obit.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-serif text-xl text-primary font-medium mb-1 truncate">{obit.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {safeFormatYear(obit.birthDate)} - {safeFormatYear(obit.deathDate)}
                  </p>
                  <div className="w-8 h-[1px] bg-accent mx-auto mb-4" />
                  <p className="text-xs text-foreground/80 flex items-center justify-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    Service: {safeFormatDate(obit.serviceDate, 'MMM d, yyyy')}
                  </p>
                </div>
              </Link>
            ))}
            
            {filteredObits?.length === 0 && (
              <div className="col-span-full text-center py-20 text-muted-foreground">
                No obituaries found matching your search.
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

function CreateObituaryForm({ onSuccess }: { onSuccess: () => void }) {
  const { mutate, isPending } = useCreateObituary();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // Convert Form Data to API Schema
    mutate({
      data: {
        name: formData.get('name') as string,
        birthDate: formData.get('birthDate') as string,
        deathDate: formData.get('deathDate') as string,
        biography: formData.get('biography') as string,
        serviceDate: formData.get('serviceDate') as string,
        serviceLocation: formData.get('serviceLocation') as string,
        photoUrl: formData.get('photoUrl') as string || null,
        submitterName: formData.get('submitterName') as string,
        submitterEmail: formData.get('submitterEmail') as string,
        submitterPhone: formData.get('submitterPhone') as string,
      }
    }, {
      onSuccess: () => {
        toast({
          title: "Obituary Submitted",
          description: "The obituary has been successfully created.",
        });
        onSuccess();
      },
      onError: (err: any) => {
        toast({
          title: "Submission Failed",
          description: err.message || "Please check your inputs and try again.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Deceased Name *</label>
          <input required name="name" type="text" className="w-full p-2 border rounded focus:ring-2 focus:ring-accent outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Photo URL</label>
          <input name="photoUrl" type="url" placeholder="https://..." className="w-full p-2 border rounded focus:ring-2 focus:ring-accent outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Date of Birth *</label>
          <input required name="birthDate" type="date" className="w-full p-2 border rounded focus:ring-2 focus:ring-accent outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Date of Passing *</label>
          <input required name="deathDate" type="date" className="w-full p-2 border rounded focus:ring-2 focus:ring-accent outline-none" />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-1">Biography *</label>
        <textarea required name="biography" rows={4} className="w-full p-2 border rounded focus:ring-2 focus:ring-accent outline-none"></textarea>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-muted/50 p-4 rounded-lg">
        <div>
          <label className="block text-sm font-medium mb-1">Service Date *</label>
          <input required name="serviceDate" type="datetime-local" className="w-full p-2 border rounded focus:ring-2 focus:ring-accent outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Service Location *</label>
          <input required name="serviceLocation" type="text" className="w-full p-2 border rounded focus:ring-2 focus:ring-accent outline-none" />
        </div>
      </div>

      <div className="border-t pt-4">
        <h4 className="text-sm font-bold text-primary mb-4 uppercase tracking-wider">Submitter Info (Not Public)</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Your Name *</label>
            <input required name="submitterName" type="text" className="w-full p-2 border rounded focus:ring-2 focus:ring-accent outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email *</label>
            <input required name="submitterEmail" type="email" className="w-full p-2 border rounded focus:ring-2 focus:ring-accent outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input name="submitterPhone" type="tel" className="w-full p-2 border rounded focus:ring-2 focus:ring-accent outline-none" />
          </div>
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isPending}
        className="w-full py-3 bg-primary text-white rounded font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
      >
        {isPending ? "Submitting..." : "Submit Obituary"}
      </button>
    </form>
  );
}

import { useParams, Link } from "wouter";
import { useGetObituary } from "@workspace/api-client-react";
import { Loader2, ArrowLeft, Calendar, MapPin, Heart } from "lucide-react";
import { format } from "date-fns";

function safeFormat(dateStr: string, fmt: string): string {
  if (!dateStr) return dateStr;
  const d = new Date(dateStr);
  if (!isNaN(d.getTime())) return format(d, fmt);
  return dateStr;
}

export default function ObituaryDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: obit, isLoading, error } = useGetObituary(Number(id));

  if (isLoading) return <div className="flex-1 flex items-center justify-center"><Loader2 className="w-10 h-10 animate-spin text-accent" /></div>;
  if (error || !obit) return <div className="flex-1 flex items-center justify-center text-destructive">Obituary not found.</div>;

  return (
    <main className="flex-1 bg-background pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/obituaries" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Obituaries
        </Link>

        <div className="bg-white border border-border shadow-sm rounded-xl overflow-hidden">
          <div className="p-8 md:p-12 border-b border-border text-center">
            {obit.photoUrl ? (
              <img 
                src={obit.photoUrl} 
                alt={obit.name} 
                className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-full mx-auto mb-8 border-4 border-muted shadow-md"
              />
            ) : (
              <div className="w-48 h-48 rounded-full bg-muted mx-auto mb-8 border-4 border-white shadow-md flex items-center justify-center">
                <Heart className="w-16 h-16 text-border" />
              </div>
            )}
            
            <h1 className="text-4xl md:text-5xl font-serif text-primary font-medium mb-3">{obit.name}</h1>
            <p className="text-lg text-muted-foreground italic mb-6">
              {safeFormat(obit.birthDate, 'MMMM d, yyyy')} — {safeFormat(obit.deathDate, 'MMMM d, yyyy')}
            </p>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </div>

          <div className="p-8 md:p-12">
            <h3 className="font-serif text-2xl text-primary mb-4">Biography</h3>
            <div className="prose prose-slate max-w-none text-foreground/80 leading-relaxed mb-12">
              {obit.biography.split('\n').map((paragraph, i) => (
                <p key={i} className="mb-4">{paragraph}</p>
              ))}
            </div>

            <div className="bg-muted/30 rounded-lg p-6 md:p-8 border border-border/50">
              <h3 className="font-serif text-xl text-primary mb-6 text-center">Service Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start">
                  <Calendar className="w-6 h-6 text-accent mr-4 shrink-0" />
                  <div>
                    <span className="block font-bold text-sm text-foreground uppercase tracking-wider mb-1">Date & Time</span>
                    <span className="text-muted-foreground">{safeFormat(obit.serviceDate, 'EEEE, MMMM d, yyyy @ h:mm a')}</span>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-accent mr-4 shrink-0" />
                  <div>
                    <span className="block font-bold text-sm text-foreground uppercase tracking-wider mb-1">Location</span>
                    <span className="text-muted-foreground">{obit.serviceLocation}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

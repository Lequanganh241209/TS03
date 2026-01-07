import Button from '@/components/ui/Button';

export default function CallToAction() {
  return (
    <section className="text-center py-16">
      <h2 className="text-2xl font-bold text-primary">Don't Miss Out!</h2>
      <p className="text-lg my-4 text-foreground">Tickets are selling out fast. Secure your spot today.</p>
      <Button className="bg-accent text-white hover:bg-secondary mt-4">Purchase Tickets</Button>
    </section>
  );
}
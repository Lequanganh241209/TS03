import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="text-center my-16">
      <h1 className="text-4xl font-bold text-primary">Taylor Swift Events</h1>
      <p className="text-lg my-4 text-foreground">Experience the magic of Taylor Swift live in concert.</p>
      <Button className="bg-secondary text-white hover:bg-primary mt-4">Buy Tickets Now</Button>
    </section>
  );
}
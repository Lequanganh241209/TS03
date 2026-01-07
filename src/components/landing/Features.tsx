import Card from '@/components/ui/Card';

export default function Features() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 my-16">
      <Card className="text-center text-foreground">
        <h2 className="text-xl font-semibold">Exclusive Access</h2>
        <p>Get the best seats before they run out.</p>
      </Card>
      <Card className="text-center text-foreground">
        <h2 className="text-xl font-semibold">Limited Edition Merchandise</h2>
        <p>Grab exclusive Taylor Swift merchandise.</p>
      </Card>
      <Card className="text-center text-foreground">
        <h2 className="text-xl font-semibold">Fan Community</h2>
        <p>Join a supportive and passionate community of fans.</p>
      </Card>
    </section>
  );
}
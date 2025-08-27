import Chart from "./components/Chart.jsx";

export default function Home() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4">
      <div className="bg-primary-foreground rounded-xl p-4 lg:col-span-2">
        <Chart />
      </div>
      <div className="bg-primary-foreground rounded-xl p-4">hi</div>
      <div className="bg-primary-foreground rounded-xl p-4">hi</div>
      <div className="bg-primary-foreground rounded-xl p-4">hi</div>
      <div className="bg-primary-foreground rounded-xl p-4">hi</div>
      <div className="bg-primary-foreground rounded-xl p-4">hi</div>
      <div className="bg-primary-foreground rounded-xl p-4">hi</div>
    </section>
  );
}

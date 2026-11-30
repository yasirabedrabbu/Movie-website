import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeriesCard from "@/components/SeriesCard";
import { listSeries } from "@/lib/series";

export const instant = false;

export default async function SeriesPage() {
  const { series } = await listSeries();
  return (
    <>
      <Header />
      <main id="main" className="container series-page">
        <div className="section-heading">
          <h1 className="browse-title">Series</h1>
          <span className="card-meta">{series.length} shows</span>
        </div>
        <div className="series-grid">
          {series.map((show) => <SeriesCard key={show.id} show={show} />)}
        </div>
      </main>
      <Footer />
    </>
  );
}

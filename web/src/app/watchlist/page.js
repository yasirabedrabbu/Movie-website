import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WatchlistContent from "@/components/WatchlistContent";

export default function WatchlistPage() {
  return (
    <>
      <Header />
      <main id="main" className="container watchlist-page">
        <WatchlistContent />
      </main>
      <Footer />
    </>
  );
}

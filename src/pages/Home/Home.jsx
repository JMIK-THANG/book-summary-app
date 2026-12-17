import { HeroSection } from "../../components/Home/HeroSection";
import { FeaturedBookSection } from "../../components/Home/FeaturedBookSection";
import CategorySection from "../../components/Home/CategorySection";
import { LatestBooksSection } from "../../components/Home/LatestBooksSection";
import { PopularBooksSection } from "../../components/Home/PopularBooksSection";
import { useHome } from "../../hooks/useHome";
import "./Home.css";

const Home = ({ books = [], booksLoading, booksError, navigation }) => {
  const { latestBooks, mostViewedBooks } = useHome(books);
  return (
    <main className="home">
      <HeroSection navigation={navigation} />
      <FeaturedBookSection books={books} />
      <LatestBooksSection latestBooks={latestBooks} />
      <section className="home-reading-benefits" lang="cfm" aria-labelledby="home-reading-benefits-title">
        <div className="section-container">
          <header>
            <span className="home-reading-benefits-mark" aria-hidden="true">“</span>
            <h2 id="home-reading-benefits-title">Cabu summary siar ih hlawknak</h2>
          </header>
          <p className="home-reading-benefits-lead">
            Cabu summary siar dingah <em>minute malte</em> lawng na tul. Cu sungah cabu ih thu thupi bik pawl kha na theifiang thei ih, na nun thawn a peh awmi ruahdan thar na hmu thei.
          </p>
          <p>
            Na siarmi lak ihsin thu pakhat hril in na nitin nun ah hmang hnik aw. Na hnatuan ah siseh, mi dang thawn na pehtlaih awknak ah siseh, minute malte na pekmi cun na nitin nun ah <strong>hlawknak tampi</strong> a lo pe ding a si.
          </p>
        </div>
      </section>
      <CategorySection books={books} contentLoading={booksLoading} error={booksError} />
      <PopularBooksSection mostViewedBooks={mostViewedBooks} />
    </main>
  );
};

export default Home;

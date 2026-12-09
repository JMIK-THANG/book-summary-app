import { HeroSection } from "../../components/Home/HeroSection";
import CategorySection from "../../components/Home/CategorySection";
import { LatestBooksSection } from "../../components/Home/LatestBooksSection";
import { PopularBooksSection } from "../../components/Home/PopularBooksSection";
import { ShortReadsSection } from "../../components/Home/ShortReadsSection";
import { useHome } from "../../hooks/useHome";
import "./Home.css";

const Home = ({ books = [], booksLoading, navigation, shortReads, shortReadsLoading, shortReadsError }) => {
  const { latestBooks, mostViewedBooks } = useHome(books);
  return (
    <main className="home">
      <HeroSection navigation={navigation} />
      <LatestBooksSection latestBooks={latestBooks} />
      <PopularBooksSection mostViewedBooks={mostViewedBooks} />
      <ShortReadsSection shortReads={shortReads} isLoading={shortReadsLoading} error={shortReadsError} booksLoading={booksLoading} />
      <CategorySection contentLoading={booksLoading || shortReadsLoading} />
    </main>
  );
};

export default Home;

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
      <CategorySection books={books} contentLoading={booksLoading} error={booksError} />
      <PopularBooksSection mostViewedBooks={mostViewedBooks} />
    </main>
  );
};

export default Home;

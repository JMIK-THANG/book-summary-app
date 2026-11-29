import { HeroSection } from "../../components/Home/HeroSection";
import { FinalCTA } from "../../components/Home/FinalCTA";
import { LatestBooksSection } from "../../components/Home/LatestBooksSection";
import { PopularBooksSection } from "../../components/Home/PopularBooksSection";
import { useHome } from "../../hooks/useHome";
import "./Home.css";

const Home = ({ books = [], navigation }) => {
  const { latestBooks, mostViewedBooks } = useHome(books);
  return (
    <main className="home">
      <HeroSection navigation={navigation} />
      <LatestBooksSection latestBooks={latestBooks} />
      <PopularBooksSection mostViewedBooks={mostViewedBooks} />
      <FinalCTA />
    </main>
  );
};

export default Home;

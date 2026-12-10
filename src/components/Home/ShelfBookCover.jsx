import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import { getCoverColor } from "./coverColor";
import "./LatestBooksSection.css";

export function ShelfBookCover({ image }) {
  const [coverColor, setCoverColor] = useState(null);

  useEffect(() => {
    if (!image) return;
    let current = true;
    getCoverColor(image).then((color) => {
      if (current) setCoverColor(color);
    });
    return () => { current = false; };
  }, [image]);

  return (
    <div className="latest-book-volume" style={{ "--book-color": coverColor ?? undefined }} aria-hidden="true">
      <div className="latest-book-cover">
        {image ? <img src={image} alt="" loading="lazy" /> : <BookOpen size={38} />}
      </div>
    </div>
  );
}

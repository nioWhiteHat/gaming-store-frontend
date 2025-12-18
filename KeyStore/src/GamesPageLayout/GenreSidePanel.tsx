import { useEffect, useState } from "react";
import type { Filters } from "./GamesPageLayout";
import { API_BASE_URL } from "../utils/config";
interface PanelProps {
  genre: string;
  setGenre: (genre: string) => void
}
interface Genre {
  id: string; 
  name: string;
  slug?: string; 
}
interface GenreResponse {
  data: Genre[];
}
export default function GenreSidePanel({ setGenre, genre }: PanelProps) {
  
  const [genres,SetGenres] = useState<Genre[]>([])
  useEffect(() => {
    const url = `${API_BASE_URL}/getGenres`;
    console.log("Fetching:", url);
    fetch(url)
    
    .then((res) => res.json()) 
   
    .then((resData: GenreResponse) => {
      
      SetGenres(resData.data) 
      console.log(genres)
      console.log("genres")
    })
    .catch(err => console.error(err));

  }, []);

  return (
  <div className="GenreSidePanelConrainer">
    {genres.map((g)=>(
      <div className={genre===g.name?"genreField genreFieldActive":"genreField"} key={g.id} onClick={()=>setGenre(g.name)}>
        {g.name}
      </div>
      
    ))}
  </div>);
}

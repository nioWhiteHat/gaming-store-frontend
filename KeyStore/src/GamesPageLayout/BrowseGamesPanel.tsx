import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { UserContext, useUser } from "../contexts/UserContext";
import { API_BASE_URL } from "../utils/config";
import "./GamesPageLayout.css";
import type { Filters } from "./GamesPageLayout";

interface PanelProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

export default function BrowseGamesPanel({ filters, setFilters }: PanelProps) {
  interface GameData {
    Average_price: number;
    Region: string;
    Screenshots: any[] | null; // Likely an array of objects or strings when populated
    added: number;
    background_image: string;
    background_image_additional: string | null;
    description: string | null;
    genres: any[] | null; // Likely string[] or object[] when populated
    id: number | null; // IDs are usually numbers, but could be null here
    name: string;
    platform: string;
    platforms: any[] | null; // Likely an array of platform objects
    ratings: any[] | null; // Likely an array of rating objects
    realid: number;
    released: string | null;
    slug: string | null;
  }
  interface Metadata {
    lastPage: number;
    pageCount: number;
  }
  const [games, setGames] = useState<GameData[]>([]);
  const [metadata, setMetadata] = useState<Metadata>({
    lastPage: 9,
    pageCount: 2,
  });
  const [pageList, setPageList] = useState<number[]>([1, 2]);
  const [lastPage, setLastPage] = useState<number>(0);
  const genre = useRef<string>("");
  const platform = useRef<string>("PC");
  const priceMin = useRef<number>(0);
  const priceMax = useRef<number>(100);

  useEffect(() => {
    const url = `${API_BASE_URL}/viewGames/${filters.genre}/${filters.page}/${filters.priceMin}/${filters.priceMax}/${filters.platform}`;
    console.log("Fetching:", url);
    let TotalPages = 0;
    fetch(url)
      .then((res) => res.json())
      .then((response: any) => {
        setGames(response.data);
        setMetadata(response.metadata);
        TotalPages = response.metadata.pageCount;
      })
      .then(() => {
        if (
          platform.current != filters.platform ||
          genre.current != filters.genre ||
          priceMax.current != filters.priceMax ||
          priceMin.current != filters.priceMin
        ) {
          console.log("DEBUG : in the if statement ");
          if (TotalPages >= 5) {
            setPageList([1, 2, 3, 4, 5]);
            setLastPage(TotalPages);
            console.log(pageList);
          } else {
            let pagelist: number[] = [];
            for (let i = 1; i <= TotalPages; i++) {
              pagelist.push(i);
            }
            setPageList(pagelist);
            console.log(pageList);
            setLastPage(TotalPages);
          }
        }
        platform.current = filters.platform;
        genre.current = filters.genre;
        priceMax.current = filters.priceMax;
        priceMin.current = filters.priceMin;
      })
      .catch((err) => console.error(err));
  }, [filters]);

  const handleNext = () => {
    if (filters.page === lastPage - 0) {
      return;
    }
    console.log("gikfnmsrigk");
    let newList: number[] = [];
    pageList?.forEach((number) => {
      newList.push(number + 1);
    });
    setPageList(newList);

    setFilters({ ...filters, page: newList[newList.length - 1] });
  };
  const goBack = () => {
    if (filters.page === 1) {
      return;
    }
    if (filters.page === pageList[0]) {
      let newList: number[] = [];
      pageList.forEach((number) => {
        newList.push(number - 1);
      });
      setPageList(newList);
    }
    setFilters({ ...filters, page: filters.page - 1 });
  };
  const goForward = () => {
    console.log(
      "this is filter page ",
      filters.page,
      " this is last page ",
      lastPage
    );
    if (filters.page === lastPage - 0) {
      return;
    }
    if (filters.page === pageList[pageList.length - 1]) {
      let newList: number[] = [];
      pageList.forEach((number) => {
        newList.push(number + 1);
      });
      setPageList(newList);
    }
    setFilters({ ...filters, page: filters.page + 1 });
  };

  return (
    <div className="BrowseGamesContainer">
      <div className="BrowseGamesCardContainer">
        {games.map((game) => (
          <div className="BrowseGameCard" key={game.realid}>
            <div className="BrowseGameimage">
              <img
                className="BrowseGameimageImg"
                src={game.background_image}
                alt="bgImage"
              />
            </div>
            <div className="BrowseGameInfo">
              <h3 className="BrowseGameName">{game.name}</h3>
              <p>{game.Average_price}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="BrowseGameMetaData">
        <div className="BrowseGamesPage" onClick={goBack}>
          prev
        </div>
        {pageList?.map((number) => (
          <>
            <div
              key={number}
              onClick={() => setFilters({ ...filters, page: number })}
              className={
                filters.page === number
                  ? "BrowseGamesPage BrowseGamesPageActive"
                  : "BrowseGamesPage"
              }
            >
              {number}
            </div>
          </>
        ))}
        <div className="BrowseGamesPage" key="..." onClick={handleNext}>
          ...
        </div>
        <div
          key={lastPage}
          onClick={() => setFilters({ ...filters, page: lastPage })}
          className={
            filters.page === lastPage
              ? "BrowseGamesPage BrowseGamesPageActive"
              : "BrowseGamesPage"
          }
        >
          {lastPage}
        </div>
        <div className="BrowseGamesPage" onClick={goForward}>
          next
        </div>
      </div>
    </div>
  );
}

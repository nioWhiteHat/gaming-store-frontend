import { useState } from "react";

import BrowseGamesPanel from "./BrowseGamesPanel";
import GenreSidePanel from "./GenreSidePanel";
export interface Filters{
    genre: string;  
    page: number;
    priceMin:number;
    priceMax: number;
    platform: string;
    inputTxt:string;
}

export default function GamesPageLayout(){
    
    const[filters,SetFilters] = useState<Filters>(
        {   genre: "Shooter",  
            page: 1,
            priceMin: 0,
            priceMax: 100,
            platform: "PC",     
            inputTxt:"",
        })
    const setGenre = (genre: string) => {
    SetFilters((prev) => ({
        ...prev,      // 1. Copy all existing fields
        genre: genre,
        page: 1  // 2. Overwrite the genre field
    }));
}
    return(
        <div className="GamesPageLayoutContainer">
        <GenreSidePanel genre="Action" setGenre={setGenre}/>
        <BrowseGamesPanel filters={filters} setFilters={SetFilters} />
        </div>
        
    )

    

}
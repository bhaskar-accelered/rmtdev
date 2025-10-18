import { createContext, useState } from "react";
import { useDebounce } from "../lib/hooks";

type SearchTextContextProviderProps = {
  children: React.ReactNode;
};
type TSearchTextContext = {
  debouncedsearchText: string;
  handleChangeSearchText: (newSearchText: string) => void;
  searchText: string;
};

export const SearchTextContext = createContext<TSearchTextContext | null>(null);

export default function SearchTextContextProvider({
  children,
}: SearchTextContextProviderProps) {
  const [searchText, setSearchText] = useState("");
  const debouncedsearchText = useDebounce(searchText, 500);

  const handleChangeSearchText = (newSearchText: string) => {
    setSearchText(newSearchText);
  };
  return (
    <SearchTextContext.Provider
      value={{ searchText, debouncedsearchText, handleChangeSearchText }}
    >
      {children}
    </SearchTextContext.Provider>
  );
}
